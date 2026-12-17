# CHARIDS CLOUD
### Cloud Computing (Subject Code: 22IT102003)

A static website for the Cloud Computing course: five modules as PDFs you can read in the page, open in a tab or download, a tools reference, a projects page and a student profile.

## Modules

1. Cloud Computing and Virtualization
2. Cloud Models and Architecture
3. Cloud Services and Capacity Planning
4. Platform as a Service and Cloud Platforms
5. Amazon Web Services

Module 1 is the original PDF. Modules 2 to 5 were converted from the PowerPoint files to PDF.

## Editing content

Everything (name, subject code, student details, modules, tools, projects) lives in `assets/js/data.js`. Refresh the browser after editing.

- To replace a module, overwrite its file in `assets/modules/` (`module-1.pdf` ... `module-5.pdf`).
- Student photo: `assets/img/student-photo.jpg`.

## Run locally

Open the folder in VS Code and use Live Server, or run `python3 -m http.server` in this folder.

## Deploy

Works on Netlify, Vercel or GitHub Pages as-is. No build step.
