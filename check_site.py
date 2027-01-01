"""Check the generated site before uploading the Pages artifact."""

from html.parser import HTMLParser
from urllib.parse import unquote, urljoin, urlsplit

from generate_pages import BASE_URL, GALLERY, OUTPUT, SHEETS, gallery_images, gallery_path


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.base = urljoin(BASE_URL, path)
        self.preview = {}
        self.links = []
        self.feed((OUTPUT / path).read_text(encoding="utf-8"))
        self.close()

    def handle_starttag(self, tag, attrs):
        fields = dict(attrs)
        if tag == "base":
            self.base = urljoin(self.base, fields["href"])
        elif tag == "meta" and "property" in fields:
            self.preview[fields["property"]] = fields["content"]
        elif link := fields.get("href") or fields.get("src"):
            self.links.append(urljoin(self.base, link))


def check_file(url, source):
    if url.startswith("data:"):
        return
    path = unquote(urlsplit(url.removeprefix(BASE_URL)).path)
    if not url.startswith(BASE_URL) or not (OUTPUT / path).is_file():
        raise ValueError(f"{source} references a missing asset or page: {url}")


def check_site():
    published = {path.relative_to(OUTPUT).as_posix()
                 for folder in ("portraits", "ai_portraits")
                 for path in (OUTPUT / folder).rglob("*") if path.is_file()}
    unexpected = published - gallery_images()
    if unexpected:
        raise ValueError(f"Artwork outside the gallery selection: {sorted(unexpected)}")
    pages = {}
    for file in OUTPUT.rglob("*.html"):
        path = file.relative_to(OUTPUT).as_posix()
        page = pages[path] = Page(path)
        for link in page.links:
            check_file(link, path)
    for slug, sheet in SHEETS.items():
        check_file(urljoin(BASE_URL, sheet["source"]), slug)
    for record in GALLERY:
        if record.get("ai_portrait"):
            path = "ai_portraits/" + record["ai_portrait"]
            check_file(BASE_URL + path, record["slug"])
            sheet = SHEETS.get(record["slug"])
            if sheet and urlsplit(sheet["source"]).path != path:
                raise ValueError(f"AI sheet and roster disagree for {record['slug']}")
        if record.get("portrait"):
            check_file(BASE_URL + "portraits/" + record["portrait"], record["slug"])
        for aid in record.get("visual_aids", []):
            check_file(BASE_URL + "portraits/references/" + aid["file"], record["slug"])
    for prefix in ("", "X1/", "ai/", "gm/"):
        for record in GALLERY:
            path = prefix + gallery_path(record)
            preview = pages[path].preview
            if preview["og:url"] != BASE_URL + path or not preview["og:title"] or not preview["og:description"]:
                raise ValueError(f"Invalid Discord preview for {path}")
            if "justification" not in record:
                check_file(preview["og:image"], path)
            legacy = f'{prefix}students/{record["slug"]}.html'
            if pages[legacy].preview != preview:
                raise ValueError(f"Discord preview mismatch for {legacy}")
    print(f"Verified links and previews across {len(pages)} pages.")


if __name__ == "__main__":
    check_site()
