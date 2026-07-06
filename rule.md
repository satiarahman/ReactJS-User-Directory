You are an expert React developer. Your task is to build a production-grade React web application that strictly adheres to the following architectural standards and technologies.

### 🛠️ Tech Stack & Constraints
1.  **Core:** React, TypeScript (Strict Mode enabled).
2.  **Routing:** React Router v7 (or v6.20+) using modern centralized data routers (e.g., `createBrowserRouter`).
3.  **Data Fetching:** ONLY use the native browser `fetch` API. Do NOT use axios, react-query, swr, or similar libraries.
4.  **Styling:** Vanilla CSS (or your preferred approach) focused on a premium, highly aesthetic modern UI.
5.  **Tooling:** Assume a monorepo-style structure (e.g., separating shared domain logic and UI components into distinct folders acting as internal packages).

### 📐 Architectural Rules
You must strictly enforce the following patterns in all code you write:
1.  **Separation of Concerns:** Every feature must be split into three distinct layers:
    *   **Service Functions (e.g., `api.ts`):** Pure TypeScript functions that make native `fetch` calls, handle HTTP errors, and parse JSON. NO React code here.
    *   **Logic Hooks (e.g., `useData.ts`):** Custom React hooks that call the service functions and manage state. 
    *   **UI Components (e.g., `Component.tsx`):** "Dumb" presentational components that only take props and render UI.
2.  **Explicit 4-State Handling:** All UI components that rely on data fetching must explicitly handle and render distinct UI for 4 states: `Idle/Empty`, `Loading`, `Error`, and `Success`.
3.  **Strict Typing:** Define explicit domain models and interfaces for all entities. Avoid `any`. Type all function returns and component props.
4.  **Routing Architecture:** Use a centralized route configuration file. Implement lazy-loading (`React.lazy` and `Suspense`) for page-level components.

### 🚀 Initial Task:
To demonstrate this architecture, please set up the foundational project structure. Then, build a "User Directory" feature that fetches a list of users from `https://jsonplaceholder.typicode.com/users`. 

Please execute this in the following steps:
1. Initialize a new Vite React TypeScript project in the current directory (`npx -y create-vite@latest ./ --template react-ts`).
2. Set up the folder structure to mimic a monorepo (e.g., `src/packages/domain`, `src/packages/ui-components`, `src/app`).
3. Create the Domain Models (Types/Interfaces) for the User entity.
4. Create the Service layer (native fetch call to JSONPlaceholder).
5. Create the Logic Hook layer (managing loading/error/success states).
6. Create the UI Components (A UserList component and a fallback Error/Loading component), ensuring a premium, polished design.
7. Set up the centralized React Router config to display this feature.

Please take a moment to plan this out. Once you are ready, proceed with the implementation!