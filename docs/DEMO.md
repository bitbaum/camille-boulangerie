# Camille — OrangeCat Site Factory demo

**created_date:** 2026-08-20  
**last_modified_date:** 2026-12-28  
**last_modified_summary:** The imported copy of the reference website and its name are out of the repository; the addresses are invented ones.

---

## What this is

A **fictional** French bakery in Zurich, built end-to-end through the OrangeCat Site Factory pipeline:

| Step | Artifact |
|------|----------|
| 1. Import | The structure of one public bakery website served as the model. The imported copy was removed from the repository on 2026-12-28. |
| 2. Transform | Pseudonym **Camille Rousseau**, brand **Camille — pain du Quai** |
| 3. Build | Next.js marketing site, content SSOT in `src/config/site-content.ts` |
| 4. Host | `camille.orangecat.ch` on bitbaum |

**Not a real business.** All addresses and phone numbers are invented (Musterstrasse, +41 44 000 …); there is no email address, shop or form. Demo banner on every page.

---

## Pseudonymous character

**Camille Rousseau** — entirely fictional founder. Inspired by the *structure* of real Zurich artisan bakery websites (multi-location, catering, FAQ, product grid), not by any real person's identity.

---

## Commands

```bash
pnpm run dev          # local
pnpm run verify       # format check + typecheck + lint + tests
# Deploy: push to main — .github/workflows/deploy.yml deploys to bitbaum
# via loki's selfhost-deploy.yml. Manual fallback:
bash /home/g/dev/loki/scripts/hetzner/deploy.sh camille-boulangerie
```

---

## Infrastructure

| Field | Value |
|-------|--------|
| App key | `camille-boulangerie` |
| URL | https://camille.orangecat.ch |
| Box | bitbaum (`167.233.22.31`) |
| DB | none |
