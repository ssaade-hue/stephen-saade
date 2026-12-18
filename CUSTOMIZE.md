# Customize this portfolio

## Add a project

1. Put the project's image files in `assets/images/` (SVG, JPG, or PNG are suitable). Give each image a descriptive, lowercase filename.
2. Open `data/projects.json` and add a new object to the array. Copy an existing object and replace its fields:
   - `id`: unique, lowercase URL-friendly value (used at `project.html?id=your-id`)
   - `title`, `category`, `date`, `role`, and `tools`
   - `summary`, `description`, and `learning`
   - `cover`: `src` and meaningful `alt` text for the card and project hero; optional `position` sets the image crop and `fit: "contain"` shows the full image without cropping
   - `gallery`: zero or more images with `src`, `alt`, and `caption`
   - `liveUrl`: optional URL for a hosted project demo; featured projects show a direct link on the home page.
   - `embed`: use `null` for none, or `{ "type": "pdf", "title": "…", "src": "assets/files/your-file.pdf" }` to embed a PDF, or `{ "type": "map", "title": "…", "src": "assets/maps/your-map.html" }` to embed a map page. PDF projects also get a direct link from their featured home-page card.
   - `featured`: set to `true` to show the project on the home page
3. Keep asset paths relative to the repository root, for example `assets/images/my-project.jpg`. Do not add a leading slash.

The project cards, category filters, and `project.html` detail page are generated from this file; no project-specific HTML is needed. Internship entries summarize work experience; the Granite Falls child care study is a team studio project with its presentation linked from the home page and project detail. Other cover art is labeled as illustrative rather than actual project output. Replace it and add gallery images when original, shareable work samples are ready. Confirm you have permission before publishing original maps or datasets that include facility locations or property-level details; use a generalized visual or an approved redacted version when needed. A map embed can be a locally hosted HTML map exported by your mapping tool. Keep referenced files together under `assets/`.

## Change the colors and fonts

Edit the custom properties at the top of `assets/css/style.css`:

- `--paper` and `--paper-deep`: page and image-area neutrals
- `--ink`: primary text and dark surfaces
- `--muted`: secondary text
- `--rust`: accent color
- `--display` and `--body`: display and body font stacks

The current display/body fonts, Instrument Serif and Manrope, are loaded from Google Fonts; system fallbacks are included. To avoid external font requests, remove the Google Fonts `<link>` elements from the HTML pages and choose local/system fonts in the CSS stacks.

## Replace the placeholder copy

Search the HTML and JSON files for square-bracketed text such as `[YOUR EMAIL]`, `[LINKEDIN URL]`, or `[REMOTE / LOCAL / COLLABORATIVE]`, then replace each with your information. About, resume, and contact copy lives in `about.html`, `resume.html`, and `contact.html`; the home introduction is in `index.html`. Project summaries are based on the attached resume. Update them if you want to emphasize a different project detail or add results and media.

For the resume download, replace `assets/files/resume-placeholder.pdf` with a shareable resume PDF and update the link in `resume.html`.

Update the page titles, meta descriptions, and Open Graph fields in each HTML page when you change the portfolio name or focus. Replace the bracketed email and social URLs in `contact.html` with actual destinations.
