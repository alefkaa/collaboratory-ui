# Collaboratory UI: Button

A small design-system sample: one component, built the way a production component library works. Design tokens, a typed component API, documentation and accessibility checks, kept in step with a matching Figma component.

Built as a practice sample in React, TypeScript, Tailwind CSS and Storybook.

**Live Storybook:** [alefkaa.github.io/collaboratory-ui](https://alefkaa.github.io/collaboratory-ui/)

## Stack

- **React + TypeScript**: typed component API
- **Tailwind CSS v4**: design tokens defined in `@theme`
- **Storybook**: living documentation, controls and stories for every state
- **axe-core** (Storybook accessibility addon): automated accessibility checks
- **Vitest + Playwright**: stories rendered and tested in a real browser
- **Vite**: development and build tooling

## Token architecture

Two tiers, defined in `src/index.css`:

| Tier | Purpose | Example |
|---|---|---|
| Primitive | Raw values. Never used directly in components. | `--navy-900: #00205C` |
| Semantic | Named by purpose. Become Tailwind utilities. | `--color-action-primary` → `bg-action-primary` |

Components only use semantic tokens. Changing a primitive updates every component that depends on it.

## Button API

| Prop | Values | Default | Figma property |
|---|---|---|---|
| `variant` | `primary` · `secondary` · `ghost` | `primary` | Variant |
| `size` | `sm` · `md` · `lg` | `md` | Size |
| `loading` | `true` · `false` | `false` | State = Loading |
| `disabled` | `true` · `false` | `false` | State = Disabled |

Each Figma variant property maps to a prop, never to a new component.

## Accessibility

Target: WCAG 2.2 AA.

- Native `<button>` element, `type="button"` by default
- Visible focus ring for keyboard users (`focus-visible`)
- Text contrast checked against the semantic tokens
- Loading state announced with `aria-busy`; the spinner is hidden from screen readers
- Hover styles applied only to enabled buttons
- Every story checked with axe-core in Storybook

## Figma

[Collaboratory UI: Button component](https://www.figma.com/design/75LSAjeDimcoi7dtwqreV7/Collaboratory-UI?node-id=0-1&t=dDJluDqLXuloqDut-1)

- **Variables** mirror the code tokens: `1. Primitives` → `2. Semantic`, each semantic variable showing its CSS custom property in Code syntax.
- **Dimension variables** follow Tailwind's spacing scale (`space/3` = `px-3` = 12px).
- **Variants:** Variant × Size × State (Default, Hover, Pressed, Focus, Disabled, Loading).
- **Text styles:** `Button/Small`, `Button/Medium`, `Button/Large` (Noto Sans Medium).

| Figma state | Code |
|---|---|
| Hover | `:hover` |
| Pressed | `:active` |
| Focus | `:focus-visible` |
| Disabled | `disabled` prop |
| Loading | `loading` prop |

## Run locally

```bash
npm install
npm run storybook
```

Storybook opens at `http://localhost:6006`.