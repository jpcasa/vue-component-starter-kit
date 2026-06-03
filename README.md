# Vue Component Starter Kit

A Stripe-inspired Vue 3 component starter for polished SaaS and dashboard interfaces.

This is not a Stripe clone and does not use Stripe brand assets. It borrows the product design logic recruiters and teams recognize in strong SaaS UI work: crisp hierarchy, minimal surfaces, precise borders, strong CTA contrast, responsive grids, and subtle gradient accents.

## Stack

- Vue 3
- Vite
- TypeScript
- CSS variables
- Single-file components

## Components

- `UiButton`
- `UiInput`
- `UiSelect`
- `UiCard`
- `EmptyState`
- `MetricTile`
- `Toolbar`
- `ResponsiveGrid`

## Run locally

```bash
npm install
npm run dev
```

## Verify

```bash
npm run check
```

## Design Notes

The starter is optimized for SaaS screens where users scan and act repeatedly. Components keep radius, spacing, type hierarchy, and interaction states consistent without requiring a large design system.

The visual language uses:

- white and near-white dashboard surfaces
- navy text with muted secondary copy
- indigo primary actions
- restrained borders and layered shadows
- responsive grid behavior for dense product layouts
- visible focus states for keyboard users

## Use

Copy the components into a Vue project or keep this repo as a starting point for a dashboard shell. The CSS variables in `src/style.css` are the fastest way to adjust brand color, shadows, borders, and spacing.
