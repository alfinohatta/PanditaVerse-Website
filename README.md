# PanditaVerse Website

This is the official repository for the PanditaVerse website, a modern, responsive landing page built with Next.js and styled with Tailwind CSS.

## Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the Development Server](#running-the-development-server)
- [Building for Production](#building-for-production)

## Project Overview

The PanditaVerse website is a single-page application designed to showcase the company's services, including training, coaching, consulting, and publishing. It features a modern design with interactive 3D elements and a clean, user-friendly interface.

## Tech Stack

This project is built using a modern, component-based architecture:

-   **Framework**: [Next.js](https://nextjs.org/) (v15) with App Router
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **UI Library**: [React](https://reactjs.org/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
-   **3D Graphics**: [Three.js](https://threejs.org/)
-   **Animations**: [Framer Motion](https://www.framer.com/motion/)
-   **Form Handling**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)

## Project Structure

The codebase is organized into the following directories:

```
.
├── public/                 # Static assets (images, fonts, etc.)
├── src/
│   ├── app/                # Next.js App Router pages and layouts
│   │   ├── globals.css     # Global styles
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Main entry page
│   ├── components/         # Reusable React components
│   │   ├── 3d/             # Three.js components
│   │   ├── layout/         # Layout components (Header, Footer)
│   │   ├── sections/       # Page sections (Hero, About, etc.)
│   │   └── ui/             # shadcn/ui components
│   ├── hooks/              # Custom React hooks
│   └── lib/                # Utility functions
├── package.json            # Project dependencies and scripts
└── tailwind.config.ts      # Tailwind CSS configuration
```

## Getting Started

Follow these instructions to set up and run the project on your local machine.

### Prerequisites

-   [Node.js](https://nodejs.org/en/) (v18 or later recommended)
-   [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <project-directory>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```
    or
    ```bash
    yarn install
    ```

### Running the Development Server

To start the local development server, run the following command:

```bash
npm run dev
```

This will start the application on `http://localhost:9002` by default. You can now open this URL in your web browser to see the running application. The development server supports hot-reloading, so any changes you make to the code will be reflected instantly in the browser.

## Building for Production

To create a production-ready build of the application, run:

```bash
npm run build
```

This command generates an optimized version of your application in the `.next` directory, which can then be deployed to a hosting provider that supports Next.js.
