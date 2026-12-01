# FairExam pre-release review — 2026-12-01

Status: Save-only; **do not deploy without owner request.**

## Fixed review findings

- Removed competition branding and external contest link from the user-facing interface; replaced with responsible-use guidance.
- Improved multiline/inline question extraction, compact answer entry, Unicode normalization and blank option detection.
- Duplicate question/answer IDs, invalid key/response options, unmatched IDs, missing keys and open responses now require review instead of being falsely marked correct or wrong.
- Results are invalidated when input changes. Pending semantic output is discarded if its source changes.
- Restricted large PDF canvas dimensions; added empty/unsupported document messaging and storage fallback.
- Added accessible labels, selected navigation state and corrected answer workflow stage.

## Reproducible automated verification

Run `node --check dist/app.mjs` and `node qa.mjs`.
10,000 seeded generated scenarios (1,000 per family), all passed. These cover parsing, known rule checks, choice comparisons, reasoning hints, blank/missing keys, invalid and open responses, duplicates/unmatched IDs, compact answers, color-risk heuristics, arbitrary input robustness. Additional static checks verify DOM ID references, local assets and absence of contest branding.

## Browser verification

- Turkish method page: responsible-use text present, contest heading/link absent.
- Turkish sample PDF: four questions, five expected findings; grayscale preview works.
- Student comparison: correct and incorrect choices, absent key, invalid key choice and extra question number. Unresolved rows excluded from the compared count.
- Edited student text hides obsolete results. English and dark-mode settings switch successfully.

## Residual risks and limits

- A green test suite is not proof of full correctness or scientific performance. Tests use generated inputs, not independently labeled real exams.
- Physical Android/Safari, complex multi-column PDFs, handwritten answers and scanned Turkish OCR still need device/data validation. OCR is currently English-trained; text correction remains available.
- Optional on-device language model depends on compatible browsers; no semantic accuracy or availability claim is made for all devices.
- Human teacher review is essential. Do not share identifiable real student documents with judges or public viewers. No automatic high-stakes decisions.
