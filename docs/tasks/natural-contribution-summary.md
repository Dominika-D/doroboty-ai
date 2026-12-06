# Natural contribution summary and interview questions

## Intent

The simulated (deterministic, no model call) summary and two interview questions generated when a candidate submits a contribution card read poorly on real input: answers are cut mid-word with "…", candidate-typed labels are duplicated ("Kluczowa decyzja: Decyzja:"), dashes and list markers leak in, and the questions embed a truncated quote of the candidate's text.

## Acceptance criteria

- The summary never cuts a sentence or a word and never adds "…". It uses whole sentences, up to a length budget per field; a single very long sentence is shortened at a clause boundary (comma/semicolon) and closed with a full stop.
- Labels the candidate typed at the start of an answer ("Decyzja:", "Wynik:", "Moja część pracy (…):") are removed before summarising; each summary part has one label only.
- Line breaks, list markers and spaced dashes are normalised to plain prose.
- The two interview questions are complete, fluent Polish questions in an impersonal form (no truncated quotes, no gendered verb forms) and still refer to the candidate's own part and key decision.
- Prepared sample/E8 summaries and questions are unchanged.
- Unit tests cover truncation, label stripping and question shape; ./scripts/verify passes; FEATURES.md EMP-12 updated.
