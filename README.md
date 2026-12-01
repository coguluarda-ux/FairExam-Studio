# FairExam Studio

Browser-local assessment review prototype for teachers, with question checks, grayscale print-risk inspection, PDF/DOCX/image import, answer comparison, Turkish/English interfaces and light/dark themes.

## Run
Serve `dist/` via HTTP (`python -m http.server 8000 --directory dist`), then open `http://localhost:8000`.

## QA
Run `node qa.mjs`. The 10,000 generated test cases verify software behavior, not real-world educational accuracy. See `QA-REVIEW.md`.

## Responsible use
Teacher review is required. Anonymize student data. Optional local AI depends on browser support. Developed with AI assistance; third-party dependencies retain their respective licenses.
