# Sudharshan M - Developer Portfolio

A responsive developer portfolio for Sudharshan M, built with React and Vite. It presents skills, education, experience, projects, research, achievements, and contact information.

## Features

- Responsive desktop and mobile layouts
- Light and dark themes
- Smooth navigation scrolling
- Scroll reveal animations
- Filterable project gallery
- Dedicated project detail pages
- Downloadable PDF resume
- Web3Forms contact form
- SEO metadata and structured person/project data

## Tech Stack

- React 19
- Vite 6
- JavaScript
- CSS
- Web3Forms
- Firebase Hosting

## Project Structure

```text
public/
  project-previews/       Project screenshots
  resumes/                Resume DOCX copy
  profile.jpg             Profile image
  SudharshanM24_Resume.pdf
src/
  App.jsx                 Main portfolio page
  ProjectDetail.jsx       Project detail page
  data/
    projects.js           Project records
    techIcons.js          Skill icon data
  main.jsx                Application entry point
  styles.css              Site styles
index.html                Main page entry
project.html              Project detail entry
vite.config.js            Vite build configuration
```

## Local Development

Install dependencies:

```powershell
npm install
```

Start the development server:

```powershell
npm run dev
```

Open:

```text
http://localhost:5173/
```

To make the site accessible to devices on the same network:

```powershell
npm run dev -- --host 0.0.0.0
```

## Production Build

Create the optimized build:

```powershell
npm run build
```

Preview it locally:

```powershell
npm run preview
```

## Contact Form

The contact form uses Web3Forms. Submissions are processed by:

```text
https://api.web3forms.com/submit
```

The access key is configured in `src/App.jsx`. In the Web3Forms dashboard:

1. Confirm that the access key is active.
2. Add the portfolio domain to allowed origins if domain restrictions are enabled.
3. Set the destination email address.
4. Use the form once to send a real test submission.

## Deployment

The production site is configured for Firebase Hosting:

```text
https://sudharshan-2413.web.app/
```

Deploy an updated build with an initialized Firebase project:

```powershell
npm run build
firebase deploy --only hosting
```

## Resume

The navigation resume button downloads:

```text
public/SudharshanM24_Resume.pdf
```

No separate resume page is required.