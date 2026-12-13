# Wang Yaoyang | Academic Homepage

Personal academic homepage: <https://yking233.github.io/>

This website is based on the original academic homepage template and keeps its lightweight GitHub Pages workflow. Content is stored in Markdown and YAML files; no build step is required.

## Quick editing guide

- `contents/home.md` — biography, education, and research interests.
- `contents/projects.md` — research project cards and image paths.
- `contents/publications.md` — publications.
- `contents/awards.md` — awards.
- `contents/config.yml` — site title, hero text, and footer text.
- `static/assets/img/photo.png` — current profile-image placeholder.
- `static/assets/img/background.jpeg` — hero background image.
- `static/assets/img/projects/` — project image placeholders.
- `static/css/main.css` — custom visual theme.

For detailed instructions in Chinese, see [`编辑指南_中文.md`](./编辑指南_中文.md).

## Preview locally

Run a local server from the project root (the folder containing `index.html`):

```bash
python -m http.server 8000
```

Then open <http://localhost:8000/>. A local server is needed because the page fetches Markdown and YAML files.

## Publish

Commit the changes to the `main` branch in GitHub Desktop, then click **Push origin**. GitHub Pages will deploy the updated site automatically.

## Credits

The original project structure is based on the academic homepage template by Sen Li. The upstream template's MIT license is retained in `LICENSE`.
