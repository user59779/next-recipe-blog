# Tasty Journal — Recipe Blog

A responsive recipe blog built with **Next.js, React, TypeScript, and Tailwind CSS**.

Tasty Journal allows users to explore recipes, browse categories, search and filter recipes, and view detailed cooking instructions.

## Features

- **Homepage** — introduction and featured recipe content.
- **Recipe Catalog** — browse all available recipes.
- **Recipe Details** — individual pages with descriptions, ingredients, and cooking instructions.
- **Search** — find recipes by title, description, and ingredients.
- **Filtering** — filter recipes by category and difficulty.
- **Sorting** — sort recipes by cooking time and name.
- **Categories** — browse recipes grouped by category.
- **About Page** — information about the project.
- **Contact Page** — contact form with client-side and server-side validation.
- **Responsive Design** — layouts adapted for desktop, tablet, and mobile devices.
- **Loading States** — loading skeletons for selected routes.
- **Error Handling** — custom error and not-found pages.
- **SEO** — page metadata and dynamic metadata for recipe pages.

## Tech Stack

| Technology | Purpose |
| --- | --- |
| Next.js 16 | React framework and routing |
| React 19 | UI library |
| TypeScript | Static typing |
| Tailwind CSS 4 | Styling |
| ESLint | Code quality and linting |
| npm | Package management |

## Getting Started

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/) 20.9 or later
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/user59779/next-recipe-blog.git
```

### 2. Navigate to the project directory

```bash
cd next-recipe-blog
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open the application

Visit:

```text
http://localhost:3000
```

The development server supports hot reloading, so changes to the source code are reflected in the browser automatically.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs ESLint |

To test the production build locally:

```bash
npm run build
npm run start
```

Then open `http://localhost:3000`.

## Project Structure

```text
src/
├── app/
│   ├── (main)/
│   │   ├── about/
│   │   ├── categories/
│   │   │   └── [slug]/
│   │   ├── contact/
│   │   ├── recipes/
│   │   │   └── [slug]/
│   │   ├── error.tsx
│   │   ├── loading.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── actions/
│   │   └── contact.ts
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── global-error.tsx
├── components/
│   ├── contact/
│   ├── layout/
│   └── recipes/
├── data/
│   ├── categories.ts
│   └── recipes.ts
└── types/
    ├── category.ts
    └── recipe.ts
```

## Application Routes

| Route | Description |
| --- | --- |
| `/` | Homepage |
| `/recipes` | Recipe catalog with search, filters, and sorting |
| `/recipes/[slug]` | Individual recipe page |
| `/categories` | Recipe categories |
| `/categories/[slug]` | Recipes belonging to a category |
| `/about` | About page |
| `/contact` | Contact form |

## Implementation Notes

- Uses the Next.js App Router.
- Uses dynamic routes for recipes and categories.
- Uses URL search parameters to manage recipe search, filtering, and sorting.
- Uses `generateStaticParams` for predefined recipe pages.
- Uses Next.js metadata APIs for page metadata.
- Uses Server Actions and `useActionState` for contact form handling.
- Uses reusable React components and TypeScript types.

### Contact Form

The contact form currently demonstrates form handling and validation. It does not send real emails or persist submissions to a database.

## Deployment

The application can be deployed to [Vercel](https://vercel.com/), which provides hosting optimized for Next.js applications.

Connect the GitHub repository to Vercel to enable automatic deployments whenever changes are pushed to the production branch.

## License

This project was created for educational and portfolio purposes.
