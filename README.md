# SuiteWorksTestUI

A lightweight Angular UI project for managing departments, employees, and positions.

## Prerequisites

- Node.js 20.x or later
- npm 11.x or later
- Git (optional, for cloning the repository)

## Setup

1. Clone the repository (if needed):
   ```bash
   git clone https://github.com/<your-org>/SuiteWorksTestUI.git
   cd SuiteWorksTestUI
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

## Development

Start the local development server:

```bash
npm start
```

Then open `http://localhost:4200` in your browser.

## Build

To create a production build:

```bash
npm run build
```

## Testing

Run the test suite:

```bash
npm test
```

## Project structure

- `src/app/features/` – feature modules for departments, employees, and positions
- `src/app/models/` – TypeScript models
- `src/app/services/` – data services and business logic
- `src/app/` – application shell, routes, and root configuration
