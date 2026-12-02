# Repository Guidelines

## Project Structure & Module Organization

Keep application code in a clearly named source directory (for example, `src/`), automated tests in `tests/` or beside the code they cover, and static files in `public/` or `assets/`. Group modules by feature when the project grows. Do not commit generated output, dependency folders, or local environment files.

## Build, Test, and Development Commands

No package manifest, build configuration, or source files are present yet, so this repository currently defines no runnable commands. When adding a stack, document its install, local development, build, and test commands here and in the project README. Prefer reproducible commands that work from the repository root.

## Coding Style & Naming Conventions

Follow the formatter and linter configured for the chosen language; add their configuration with the application rather than relying on editor defaults. Use consistent indentation, descriptive names, and small modules with clear responsibilities. Name files consistently with their language and framework conventions (for example, `kebab-case` for web components or `snake_case` for Python modules).

## Testing Guidelines

There is no test framework or coverage threshold configured yet. Add tests with new behavior and bug fixes, keep test names tied to the behavior they verify, and document the command that runs the full suite. Tests should be deterministic and should not depend on private credentials or external services unless explicitly configured.

## Commit & Pull Request Guidelines

No Git history is available to establish a commit convention. Use short, imperative commit subjects (for example, `Add menu page`) and keep each commit focused. Pull requests should explain the change and its motivation, list relevant validation commands and results, link related issues when applicable, and include screenshots for visible UI changes.

## Security & Configuration

Keep secrets and machine-specific settings out of version control. Provide safe example configuration (such as `.env.example`) when needed, and validate required configuration at startup.
