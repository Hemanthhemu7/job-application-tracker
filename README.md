# Job Application Tracker

A responsive web application for managing and tracking job applications using **HTML5, CSS3, JavaScript, and Browser Local Storage**.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2563eb?style=for-the-badge)](https://hemanthhemu7.github.io/job-application-tracker/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#technology-stack)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#technology-stack)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#technology-stack)

## Features

- **Dashboard Statistics** — Total applications, Interviews, Selected, and Rejected counts
- **Add, Edit & Delete** — Inline form-based editing with Cancel Edit and status feedback (no browser prompt popups)
- **Search & Filtering** — Live search by company or job title combined with status filtering
- **Status Badges** — Color-coded indicators for Applied, Interview, Selected, and Rejected
- **Input & Date Validation** — Guards against empty fields, invalid dates, and malformed storage records
- **Local Storage Persistence** — Records remain saved across refreshes with safe error handling
- **Responsive Design** — Adapts cleanly to desktop, tablet, and mobile screens

## Technology Stack

| Technology | Purpose |
| :--- | :--- |
| HTML5 | Semantic page structure and form markup |
| CSS3 | Responsive layout, dashboard cards, and status badges |
| JavaScript | Application logic, CRUD operations, filtering, and validation |
| Local Storage API | Client-side data persistence |
| GitHub Pages | Live hosting |

## Project Structure

```text
job-application-tracker/
├── index.html
├── style.css
├── script.js
├── LICENSE
└── README.md
```

## Run Locally

```bash
git clone https://github.com/Hemanthhemu7/job-application-tracker.git
cd job-application-tracker
```

Open `index.html` in any modern web browser.

## Live Demo

https://hemanthhemu7.github.io/job-application-tracker/

## Limitations

- Data is stored locally in the browser and does not sync across devices.
- Clearing browser storage removes saved records.

## Author

**Hemanth M** — Final-year BCA Student, University of Mysore

- GitHub: [github.com/Hemanthhemu7](https://github.com/Hemanthhemu7)
- Portfolio: [hemanthhemu7.github.io](https://hemanthhemu7.github.io)

## License

This project is licensed under the [MIT License](LICENSE).
