# Docs Visibility Policy

PrivChain uses two documentation classes.

## 1) Public Pre-Release (`docs/`)

All markdown files in `docs/` must include:

- `visibility: public-pre-release`
- `release_stage: pre-release`

These files are eligible for public publication via the docs site.

## 2) Internal Offline (`internal-docs/`)

Internal files must include:

- `visibility: internal`
- `release_stage: private`

`internal-docs/` is not part of VitePress build output.

## Publication Rule

Never publish internal docs directly.
Internal docs must be redacted, audited, moved to `docs/`, and retagged before publication.
