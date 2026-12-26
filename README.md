# Leuri Alonso — Full-Stack Engineer Portfolio

[![CI](https://github.com/leuri17/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/leuri17/portfolio/actions/workflows/ci.yml)

Personal portfolio showcasing my work as a **Full-Stack Engineer**, including selected projects, technical skills and development practices.

The goal of this project is to demonstrate modern frontend development using a **production-ready stack** and professional tooling.

You can view the deployed portfolio here:  
[leurialonso.dev](https://leurialonso.dev)

---

## Preview

![Portfolio Preview](./public/preview.png)

---

## Tech Stack

### Frontend

- Next.js
- TypeScript
- Tailwind CSS

### Tooling

- pnpm
- ESLint
- Prettier
- Husky (Git hooks)

---

## Features

- Modern responsive UI
- Optimized performance using Next.js
- Clean and maintainable component architecture
- Automated code quality checks
- Production-ready development workflow

---

## Project covers

`pnpm covers` rebuilds the generated project covers: the social card a project gets when its screens cannot be shown, drawn from `src/data/projects.ts` and the colour tokens in `src/app/globals.css`. It needs `rsvg-convert`, `magick` and network access, because the three fonts are fetched from Google Fonts.

---

## Code Quality

This project includes several tools to ensure consistent and maintainable code.

### ESLint

Static code analysis for detecting potential issues and enforcing best practices.

### Prettier

Automatic code formatting to maintain a consistent code style across the project.

### Husky

Git hooks used to automatically run checks before commits and pushes.

Examples of automated checks include:

- linting
- formatting
- type checking
- build verification

---

## Git Workflow

This repository follows **GitHub flow**.

**main** → production-ready code  
**feat/\/\*** → features  
**fix/\/\*** → bug fixes  
**refactor/\/\*** → refactors  
**chore/\/\*** → chores  
**docs/\/\*** → documentation

Pull requests are used to integrate new features into the **main** branch.

---

## Author

**Leuri Alonso Saturria**

Full-Stack Engineer  
Based in Rotterdam 🇳🇱

GitHub  
https://github.com/leuri17

LinkedIn  
https://linkedin.com/in/leuri17
