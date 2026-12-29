Self-Teaching Repo saves useful lessons in `MEMORY.md` after each run.
Every rule records what to do, why it matters, and where it was learned.
Open `dashboard/index.html` directly in a browser; it works from `file://`.
The dashboard shows learned rules and corrections recorded for each run.
Run checks with `node --test tests/memory.test.mjs`.
Preview rules added by a diff with `node scripts/extract-lessons.mjs change.diff MEMORY.md` (or pipe a diff to stdin).
