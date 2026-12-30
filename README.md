# Owlev Builds

The portfolio of a software engineer who builds websites, mobile apps and custom software. Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4.

## Getting started

You need the Node.js version in [`.nvmrc`](.nvmrc).

```bash
nvm use
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Project structure

| Path                   | What it holds                                             |
| ---------------------- | --------------------------------------------------------- |
| `app/`                 | Routes, the root layout and global styles                 |
| `components/home/`     | Homepage sections                                         |
| `components/projects/` | Project list, cards and project page                      |
| `components/art/`      | Illustrations drawn in code                               |
| `components/ui/`       | Shared pieces such as buttons, badges, icons and the logo |
| `content/`             | The text and data shown on the site                       |
| `public/`              | Images and background artwork                             |

The routes are `/`, `/projects` and `/projects/[slug]`.

## Editing content

Most updates only need a change in `content/`:

- **`site.ts`**: name, tagline, email, GitHub link and photo.
- **`about.ts`**: introduction and work history.
- **`projects.ts`**: projects. Set `featured` on one project for the large homepage card, and `onHomepage` for the small ones. Each `slug` becomes the page URL.
- **`tools.ts`**: the tool cluster on the homepage.

### Tool cluster

`tools.ts` has three lists:

- `tools`: each tool's name, logo path and position, measured from the center of a 620 x 620 grid.
- `toolLinks`: the curves that join two tools.
- `dendrites`: the small decorative branches around a tool.

`toolLinks` and `dendrites` refer to tools by name, so the names must match an entry in `tools` exactly. A name that doesn't match throws `Unknown tool: <name>`. When you rename or remove a tool, update all three lists.

## Scripts

| Command                | What it does                                            |
| ---------------------- | ------------------------------------------------------- |
| `npm run dev`          | Start the development server                            |
| `npm run build`        | Create a production build                               |
| `npm run start`        | Serve the production build                              |
| `npm run lint`         | Check the code with ESLint                              |
| `npm run lint:fix`     | Fix the ESLint problems that can be fixed automatically |
| `npm run format`       | Format every file with Prettier                         |
| `npm run format:check` | Check formatting without changing files                 |
| `npm run knip`         | Find unused files, dependencies and exports             |
| `npm run quality`      | Run lint, format check, tests and Knip together         |

There are no tests yet, so `npm run test` only prints a message.

## Code quality

Husky runs these checks for you:

- **Before a commit**: ESLint and Prettier fix the staged files.
- **Commit message**: must follow [Conventional Commits](https://www.conventionalcommits.org), such as `feat: add project page`.
- **Before a push**: `npm run quality`.

GitHub Actions runs the same quality checks on every push and on pull requests to `main` and `release/**`.
