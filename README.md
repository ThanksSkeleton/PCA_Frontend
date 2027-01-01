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
- Edit original artwork in PCA_Art. Its `characters.json` maps character slugs
  to portraits and references. Its `students.json` maps approved AI sheets.
- Select gallery images in this project's `students.json`. Use paths relative to
  `portraits/` for `portrait` and `ai_portraits/` for `ai_portrait`, such as
  `students/diving-belle.png`. NPC images go in `other/`. In `visual_aids`, use
  the reference filename and public alt text. For a character without a portrait,
  the first reference supplies the selection thumbnail and Discord preview.
- For non-AI character select, set `headshot` to `headshots/<verified filename>`
  in students.json. Missing headshots display an SVG question mark.
- Edit layouts and Discord preview metadata in `generate_pages.py`.
  Shared browser behavior lives in `app.js` and `sheet-viewer.js`.
- Commit the sources and assets. Each build replaces the ignored `dist/`
  directory, which is the only directory published to Pages.

## Refreshing gallery artwork

With the two checkouts side by side and PCA_Art's Python environment set up,
run these commands from PCA_Frontend to refresh the local gallery.

```sh
../PCA_Art/.venv/bin/python -B ../PCA_Art/export_gallery.py .
python3 -B check_site.py
```

Keep the selected copies in `portraits/`, `ai_portraits/` and `ai-sheets.json`
in this repository so Pages can build independently. The build copies only
roster-selected images and the local placeholder. Keep unused and archived art
in PCA_Art. Review the changes before publishing.

The root, `ai/`, and `gm/` galleries each have static pages under
`students/`, `npcs/`, and `banned/`. Older links under `students/` still serve
the full preview and open the canonical page in the browser. All published
pages, including the GM view, are public.
