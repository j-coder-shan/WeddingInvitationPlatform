<![CDATA[# Contributing to WedLanka 💍

Thank you for your interest in contributing to WedLanka! We welcome contributions from the community to help make Sri Lanka's premier digital wedding invitation platform even better.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [How to Contribute](#how-to-contribute)
- [Pull Request Process](#pull-request-process)
- [Code Style Guidelines](#code-style-guidelines)
- [Commit Convention](#commit-convention)
- [Reporting Bugs](#reporting-bugs)
- [Requesting Features](#requesting-features)

---

## Code of Conduct

By participating in this project, you agree to maintain a welcoming, inclusive, and respectful environment. Please be kind and constructive in all interactions.

---

## Getting Started

1. **Fork** the repository on GitHub
2. **Clone** your fork locally:
   ```bash
   git clone https://github.com/<your-username>/WeddingInvitationPlatform.git
   cd WeddingInvitationPlatform
   ```
3. **Add upstream** remote:
   ```bash
   git remote add upstream https://github.com/j-coder-shan/WeddingInvitationPlatform.git
   ```
4. **Install dependencies:**
   ```bash
   npm install
   ```
5. **Start the dev server:**
   ```bash
   npm run dev
   ```

---

## Development Setup

### Prerequisites
- Node.js ≥ 18.x
- npm ≥ 9.x
- A modern browser (Chrome, Firefox, Edge, Safari)

### Recommended VS Code Extensions
- ESLint
- Tailwind CSS IntelliSense
- TypeScript + JavaScript
- Prettier (optional)

---

## How to Contribute

### 🐛 Bug Fixes
1. Check existing [issues](https://github.com/j-coder-shan/WeddingInvitationPlatform/issues) for duplicates
2. Create a new issue if one doesn't exist
3. Fork, fix, and submit a PR referencing the issue

### ✨ New Features
1. Open a [feature request issue](https://github.com/j-coder-shan/WeddingInvitationPlatform/issues/new) first
2. Discuss the approach with maintainers
3. Once approved, implement and submit a PR

### 📝 Documentation
- Fix typos, improve explanations, or add examples
- No issue required for minor documentation updates

### 🎨 Design & UI
- Follow the existing WedLanka design system (see `src/app/globals.css`)
- Use the established color palette (gold, crimson, dark theme)
- Maintain the premium, luxurious aesthetic

### 🌐 Translations
- Help improve Sinhala (සිංහල) translations
- Ensure bilingual content is accurate and culturally appropriate

---

## Pull Request Process

1. **Create a feature branch** from `main`:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes** following our code style guidelines

3. **Test your changes** thoroughly:
   ```bash
   npm run lint        # Check for lint errors
   npm run build       # Verify production build succeeds
   ```

4. **Commit your changes** using our [commit convention](#commit-convention)

5. **Push to your fork:**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Open a Pull Request** against the `main` branch with:
   - A clear title and description
   - Screenshots/GIFs for UI changes
   - Reference to any related issues

7. **Wait for review** — maintainers will review and provide feedback

---

## Code Style Guidelines

### TypeScript / React
- Use **TypeScript** for all new files (`.tsx` / `.ts`)
- Use **functional components** with hooks
- Use **Next.js App Router** conventions
- Keep components focused and reusable
- Add proper type annotations — avoid `any`

### CSS / Styling
- Use the **WedLanka design system** CSS custom properties (e.g., `var(--gold)`, `var(--crimson)`)
- Prefer **Tailwind CSS** utility classes where appropriate
- For custom styles, use the established component classes (`.glass-card`, `.btn-gold`, etc.)
- Maintain **responsive design** — mobile-first approach
- Test on common screen sizes (mobile, tablet, desktop)

### File Naming
- React components: `PascalCase.tsx` (e.g., `TemplateCard.tsx`)
- Utilities/helpers: `camelCase.ts` (e.g., `formatDate.ts`)
- CSS modules: `ComponentName.module.css`
- Pages: Follow Next.js App Router conventions (`page.tsx`, `layout.tsx`)

---

## Commit Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

### Types
| Type | Description |
|------|-------------|
| `feat` | A new feature |
| `fix` | A bug fix |
| `docs` | Documentation only changes |
| `style` | Code style changes (formatting, no code change) |
| `refactor` | Code refactoring (no feature or bug fix) |
| `perf` | Performance improvement |
| `test` | Adding or fixing tests |
| `chore` | Build process, dependencies, or tooling changes |

### Examples
```
feat(templates): add new Kandyan Heritage template design
fix(dashboard): correct RSVP count display on overview page
docs(readme): update installation instructions
style(globals): organize CSS custom properties alphabetically
```

---

## Reporting Bugs

When reporting a bug, please include:

1. **Summary** — Brief description of the issue
2. **Steps to Reproduce** — Numbered list of steps to trigger the bug
3. **Expected Behavior** — What you expected to happen
4. **Actual Behavior** — What actually happened
5. **Screenshots** — If applicable, add screenshots
6. **Environment** — Browser, OS, screen size, Node.js version

---

## Requesting Features

When requesting a feature, please include:

1. **Problem** — What problem does this solve?
2. **Proposed Solution** — How should it work?
3. **Alternatives** — Any alternatives you've considered
4. **Context** — Why is this important? Who benefits?

---

## 🙏 Thank You!

Every contribution, no matter how small, helps make WedLanka better for Sri Lankan couples celebrating their love. Thank you for being part of this journey!

---

*Made with ❤️ in Sri Lanka 🇱🇰*
]]>
