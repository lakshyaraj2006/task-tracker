# TaskTracker

A simple task management application built with Angular 21. It helps users manage daily tasks with features like adding, completing, and deleting tasks, with persistent storage using the browser’s local storage.

---

## Tech Stack

- Angular 21 (with SSR enabled via Angular CLI)
- Tailwind CSS
- Local Storage for persistence
- Angular Services for state management

---

## Features

- Add new tasks
- Mark tasks as complete or incomplete
- Delete tasks
- Persistent data storage (tasks remain after refresh)
- Clean and responsive UI

---

## Getting Started

### Install dependencies
```bash
npm install
```

### Start development server
```bash
ng serve
```

Then open:
http://localhost:4200/

The app will automatically reload when you make changes.

---

## Code Generation

Generate a new component:
```bash
ng generate component component-name
```

View all schematics:
```bash
ng generate --help
```

---

## Build

```bash
ng build
```

Build artifacts will be stored in the dist/ directory. The production build is optimized for performance.

---

## Testing

### Unit tests (Vitest)

```bash
ng test
```

### End-to-end tests

```bash
ng e2e
```

---

## Notes

This project was built to practice Angular fundamentals, service-based architecture, and state management using local storage.
