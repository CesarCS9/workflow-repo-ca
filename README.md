# Workflow repo for the CA

This project is part of my Noroff assignment for the Workflow module. The goal is to take an existing venue website and improve its code quality by adding code checking tools and tests (unit tests and end-to-end tests).

## What I added

- **ESLint**: checks the JavaScript code for mistakes
- **Prettier**: formats the code so it looks the same everywhere
- **Husky + lint-staged**: before every commit, the JavaScript files are formatted and checked, and the HTML files are formatted
- **Vitest**: unit tests for small functions
- **Playwright**: end-to-end tests that open the site in a real browser

## How to run the project

1. Clone the repo and go into the folder:

   ```bash
   git clone https://github.com/CesarCS9/workflow-repo-ca.git
   cd workflow-repo-ca
   ```

2. Install the packages:

   ```bash
   npm install
   ```

3. Create a `.env` file (see the section below).

4. Start Tailwind, which builds the CSS file:

   ```bash
   npm run dev
   ```

5. Open the site with a local server, for example Live Server in VS Code.

## Environment variables

The login test needs a real user account. Make a file called `.env` in the main folder and copy the names from `.env.example`. Then add your own values:

- `TEST_EMAIL`: the email of a valid user (it must end with `@stud.noroff.no`)
- `TEST_PASSWORD`: the password of that user (at least 8 characters)

The `.env` file is in `.gitignore`, so it is not uploaded to GitHub.

## Scripts

- `npm run dev`: builds the CSS with Tailwind and keeps watching for changes
- `npm run lint`: checks the code with ESLint
- `npm run format`: formats all the files with Prettier
- `npm run test:unit`: runs the unit tests with Vitest
- `npm run test:e2e`: runs the end-to-end tests with Playwright

## Tests

### Unit tests

```bash
npm run test:unit
```

These tests are in `tests/unit/`. They test the functions `isActivePath` and `getUsername`.

### End-to-end tests

The first time, install the browser that Playwright uses:

```bash
npx playwright install chromium
```

Then run the tests:

```bash
npm run test:e2e
```

These tests are in `tests/e2e/`. They check:

- logging in with valid credentials
- seeing an error message with invalid credentials
- going from the home page to the first venue and checking the "Venue details" heading

Playwright starts its own local server, so you don't need to start one. You do need the `.env` file for the login test.

## AI log

I used Claude (Anthropic) as a learning tool during this assignment. It helped me to:

- understand better what each tool does (ESLint, Prettier, Husky, Vitest, Playwright)
- understand errors and find the way how to fix them
- review my test code and guidance

I ran every command myself and checked the results. I also read the files and code to understand what they do. The final decisions were mine, and AI was used only as a learning tool.
