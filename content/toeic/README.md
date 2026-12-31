# Adding New TOEIC Test Sets

All TOEIC tests are organized so new sets can be dropped straight into the repository:

```text
content/toeic/
  tests.json            # Registry of all test sets
  lc1/
    test.json           # Answer key, scripts, choices, explanations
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
  "dataFile": "lc2/test.json"
}
```

The new set will automatically appear on `/toeic` and get its own route at `/toeic/lc2`.
