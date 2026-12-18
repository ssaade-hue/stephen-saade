# Stephen Saade — Portfolio

A responsive personal portfolio built with plain HTML, CSS, and vanilla JavaScript. There is no build step, framework, or package manager. Projects are read from `data/projects.json`.

## Preview locally

Because project data is loaded with `fetch`, open the site through a local web server rather than directly as a `file://` URL. From this folder, run:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a GitHub repository for the site, or use your existing repository.
2. Add these files to the repository's root and push them to GitHub.
3. On GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the branch you pushed (usually `main`) and the **/(root)** folder, then select **Save**.
6. Wait for the Pages deployment to finish. GitHub will show the published URL in the Pages settings.
7. For a project site, the pages and assets use relative paths and work under the repository name. Keep the site files at the repository root.

The included `.nojekyll` file disables Jekyll processing. No build command or GitHub Actions workflow is required.

## Pages

- `index.html` — introduction and selected projects
- `projects/index.html` — filterable project index
- `project.html?id=street-life` — one reusable project detail template
- `about.html`, `resume.html`, `contact.html` — profile and contact pages
- `404.html` — custom not-found page

The work entries summarize experience from Stephen's resume and include a University of Washington Granite Falls child care feasibility studio project. Its presentation is available from the home-page feature and project detail page; the public copy omits the slide containing personal contact details. Other project cover graphics are explicitly marked as illustrations, not original project deliverables. See [CUSTOMIZE.md](CUSTOMIZE.md) for exact editing instructions and how to replace them with real work samples.
