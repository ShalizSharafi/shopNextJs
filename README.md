# Step 1 — Project Setup

The foundation of the Rhode shop project was created as a **JavaScript monorepo**.

### Tech Stack

- **Next.js** — web application
- **React Native + Expo** — mobile application structure
- **pnpm Workspaces** — monorepo and dependency management
- **Turborepo** — monorepo task orchestration
- **ESLint** — code quality and linting
- **Prettier** — code formatting
- **Husky + lint-staged** — pre-commit code checks
- **GitHub Actions** — CI for automated linting and builds
- **Shared packages** — UI, schemas, database, configuration, and design tokens

### Project Structure

```text
apps/
├── web/
└── mobile/

packages/
├── config/
├── db/
├── schemas/
├── tokens/
└── ui/
```

The project is now ready for the next stage: **brand assets, images, and database setup**.
