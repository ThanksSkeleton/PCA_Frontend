# Prime City Academy

Pushing to `main` builds and publishes the site with [GitHub Actions](.github/workflows/pages.yml).
The workflow can also be run manually from the Actions tab. GitHub Pages must use
**GitHub Actions** as its publishing source.

## Local preview

Run `python3 run_server.py` and open [the local gallery](http://127.0.0.1:8235/).
The server builds the site on startup. To rebuild and check changes while it runs,
use a second terminal.

```sh
python3 generate_pages.py
python3 check_site.py
```

Use Python 3.10 or newer. Both scripts use the standard library.

## Editing

- Edit character and playbook records in `students.json`.
- Store original portraits as hero-name PNGs under `portraits/students/` or
  `portraits/other/`. Set `portrait` relative to `portraits/`, for example
  `students/diving-belle.png`. The build preserves old image links using
  `portrait-aliases.json`.
- Store all visual references in `portraits/references/` and use just the
  filename in `visual_aids`. If a student has only references, omit `portrait`.
  The first reference supplies the selection thumbnail and Discord preview.
- The PCA_Art exporter updates `ai_portraits/` and `ai-sheets.json`. Set
  `ai_portrait` relative to `ai_portraits/`, for example `students/diving-belle.png`.
  Student sheets go in `students/`, non-student sheets in `other/`, and separate
  visual references in `references/`. The build keeps old AI image URLs working
  through `ai-portrait-aliases.json`.
- Edit layouts and Discord preview metadata in `generate_pages.py`.
  Shared browser behavior lives in `app.js` and `sheet-viewer.js`.
- Commit the sources and assets. Each build replaces the ignored `dist/`
  directory, which is the only directory published to Pages.

The root, `X1/`, `ai/`, and `gm/` galleries each have static pages under
`students/`, `npcs/`, and `banned/`. Older links under `students/` still serve
the full preview and open the canonical page in the browser. All published
pages, including the GM view, are public.
