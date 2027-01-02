# Adding New TOEIC Listening Test Sets

This studio is **TOEIC Listening only** — Parts 1–4. There are no Reading sections, and every
test entry and label should describe it as Listening (Parts 1–4 only).

All TOEIC Listening tests are organized so new sets can be dropped straight into the repository:

```text
content/toeic/
  tests.json            # Registry of all test sets
  lc1/
    test.json           # Answer key, scripts, choices, explanations
    part3-choices.json  # Fill-in overlay for Part 3 English prompts/choices
    part4-choices.json  # Fill-in overlay for Part 4 English prompts/choices
    index.csv           # Optional original timestamp index
  lc2/
    test.json           # Future test set

public/toeic/
  lc1/
    00_Introduction.m4a
    99_End_of_test.m4a
    Full_Parts/
    Part1/
    Part2/
    Part3/
    Part4/
  lc2/
    ...                 # Future lossless .m4a clips
```

## Steps to Add a New Set
1. Extract the audio files (excluding `__MACOSX/` metadata) into `public/toeic/<id>/`.
2. Put the test JSON file at `content/toeic/<id>/test.json`.
3. Add an entry to `content/toeic/tests.json`:

```json
{
  "id": "lc2",
  "code": "SC1 // LC2",
  "title": "Listening Test 02",
  "subtitle": "100-question Listening set with sliced audio",
  "parts": [1, 2, 3, 4],
  "totalQuestions": 100,
  "audioPrefix": "/toeic/lc2",
  "dataFile": "lc2/test.json",
  "choicesFiles": ["lc2/part3-choices.json", "lc2/part4-choices.json"]
}
```

The new set will automatically appear on `/toeic` and get its own route at `/toeic/lc2`.

## Preparing Part 3 & Part 4 English Choices

TOEIC Part 3 and Part 4 audio only contains the spoken questions/passages — English answer choices
are not spoken. Each test can keep fill-in overlay files referenced by `choicesFiles` in
`tests.json` (for `lc1`: `content/toeic/lc1/part3-choices.json` and
`content/toeic/lc1/part4-choices.json`).

Open those files and fill in `questionEn` and the `choicesEn` values (`A`–`D`) for each question
number. Leave any entry empty until you have it — empty values are ignored. The helper fields
(`_ref_group`, `_ref_answer`, `questionTh`, `choicesTh`) are only there for reference; you do not
need to edit or remove them.

The app merges non-empty values from these files into `test.json` automatically at load time, so
the English question and choices will appear in the Part 3 / Part 4 question cards without
manually editing `test.json`.
