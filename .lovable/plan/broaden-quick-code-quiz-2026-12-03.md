# Broaden Quick Code Quiz

## What will change
- Expand the existing flat question JSON with clear categories and questions beyond Vue, including other languages, technologies, and a few non-code subjects.
- Let people narrow the deck by category, topic, difficulty, and text search while keeping the practice and bookmarks routes simple.
- Preserve local bookmarks/progress and offline use; update the cached question data so installed copies receive the expanded deck.
- Cover every existing difficulty level, including the currently hidden `expert` level.

## Technical approach
- Keep one JSON file as the sole question source; add a category field without introducing a backend, database, or editing interface.
- Keep filtering in a small testable helper and maintain the existing React/Tailwind patterns.
- Add focused tests for the broader category coverage and filter behavior, then verify the app at desktop and mobile widths.