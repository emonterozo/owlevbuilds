# Owlev Builds

**Portfolio of Eric Monterozo, a software engineer who builds websites, mobile apps and custom software.**

Status: Completed · Category: Website

![Owlev Builds homepage with the tagline Building Ideas Into Software](docs/images/cover.webp)

## Why Owlev Builds

The name is personal. When I was a kid, some of my playmates called me "tarsier", after the small animal with huge eyes. That led me to the owl, another big-eyed creature of the night. The "ev" comes from "eleven", for November, my birth month. Put them together and you get Owlev.

"Builds" is the simple part: I like turning ideas into software that people can use. But a list of repositories doesn't show the thinking behind a project: why I built it, what problem it solves or how far along it is.

So I created Owlev Builds to give my work a proper home. Each project has its own page with the problem, my solution, the main features and an honest status. It's also a record of my growth as an independent developer, and I'll keep adding to it as I build and learn.

## Features

- **Project pages:** Each project has an overview, features, technologies, screenshots and links.
- **Clear statuses:** Every project is marked as planned, in progress, completed or archived.
- **Category filter:** Browse websites, mobile apps or custom software.
- **Skills and tools:** Explore a connected cluster of the tools I use.
- **About and work history:** Read about my experience and how I approach software.
- **Responsive layout:** Separate layouts for phone, tablet and desktop.
- **Simple updates:** The main text and project data live in one folder, `content/`.

## Screenshots

![Skills and tools section, with a list of skills beside a cluster of connected tool logos](docs/images/skills.webp)

## Tech stack

| Technology                                            | Used for                         |
| ----------------------------------------------------- | -------------------------------- |
| [Next.js 16](https://nextjs.org/)                     | Framework, with the App Router   |
| [React 19](https://react.dev/)                        | User interface                   |
| [TypeScript](https://www.typescriptlang.org/)         | The whole codebase               |
| [Tailwind CSS 4](https://tailwindcss.com/)            | Styling and design tokens        |
| [GitHub Actions](https://github.com/features/actions) | Code quality checks and Renovate |

## Getting started

### Requirements

- The Node.js version in [`.nvmrc`](.nvmrc)
- npm

### Installation

```bash
git clone https://github.com/emonterozo/owlevbuilds.git
cd owlevbuilds
nvm use
npm install
```

### Run it

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Usage

Most updates only need a change in `content/`:

| File          | What it holds                               |
| ------------- | ------------------------------------------- |
| `site.ts`     | Name, tagline, email, GitHub link and photo |
| `about.ts`    | Introduction and work history               |
| `projects.ts` | Projects                                    |
| `tools.ts`    | The tool cluster on the homepage            |

### Add a project

1. Add an entry to `projects` in `content/projects.ts`. Its `slug` becomes the page URL.
2. Put its images in `public/projects/<slug>/`, then set `cover` and `screenshots`. Artwork is shown until you add them.
3. Set `featured` on one project for the large homepage card, and `onHomepage` for the small ones.

### Edit the tool cluster

`tools.ts` has three lists:

- **`tools`:** Each tool's name, logo path and position, measured from the center of a 620 x 620 grid.
- **`toolLinks`:** The curves that join two tools.
- **`dendrites`:** The small decorative branches around a tool.

`toolLinks` and `dendrites` refer to tools by name, so the names must match an entry in `tools` exactly. When you rename or remove a tool, update all three lists.

## Project structure

```text
app/                 Routes, the root layout and global styles
components/
├── art/             Illustrations drawn in code
├── home/            Homepage sections
├── projects/        Project list, cards and project page
└── ui/              Buttons, badges, icons and the logo
content/             Text and data shown on the site
public/              Images and background artwork
```

The routes are `/`, `/projects` and `/projects/[slug]`.

## Development

| Command                | What it does                                               |
| ---------------------- | ---------------------------------------------------------- |
| `npm run dev`          | Starts the development server.                             |
| `npm run build`        | Creates a production build.                                |
| `npm run start`        | Serves the production build.                               |
| `npm run lint`         | Checks the code with ESLint.                               |
| `npm run lint:fix`     | Fixes the ESLint problems that can be fixed automatically. |
| `npm run format`       | Formats every file with Prettier.                          |
| `npm run format:check` | Checks formatting without changing files.                  |
| `npm run knip`         | Finds unused files, dependencies and exports.              |
| `npm run quality`      | Runs lint, the formatting check, tests and Knip.           |

There are no tests yet, so `npm run test` only prints a message.

Husky lints and formats staged files before each commit, checks that commit messages follow [Conventional Commits](https://www.conventionalcommits.org/), and runs `npm run quality` before each push. GitHub Actions runs the same checks on every push and on pull requests to `main` and `release/**`.

## License

This repository has no open source license, so all rights are reserved.

---

Built by [Eric Monterozo](https://github.com/emonterozo) under **Owlev Builds**. Building Ideas Into Software.
