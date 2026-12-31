# TaskFlow ✨

A clean, responsive task manager built with React and Vite. TaskFlow helps you organize work, personal goals, and study tasks in one focused workspace.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-blue)

## Features

- Create tasks with notes, categories, priority, and due dates.
- Mark tasks complete and remove tasks.
- Filter by all tasks, today, upcoming, completed, and category.
- Search task titles and notes.
- Live dashboard statistics and completion progress.
- Responsive dark interface for desktop and mobile.
- Automatically saves tasks in browser local storage.

## Tech stack

- React 18
- Vite
- Lucide React icons
- Plain CSS

## Getting started

Requires Node.js 18 or newer.

```bash
git clone https://github.com/naitiksinghnegi/TaskFlow.git
cd TaskFlow
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The production-ready files are generated in `dist/`.

## Data and privacy

Tasks are stored in the browser's local storage on the device and browser where you use the app. There is no backend or account sync in this version. Clearing browser site data may remove saved tasks.

## License

MIT — see [LICENSE](LICENSE).
