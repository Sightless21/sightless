# How to Add Books to the Sightless Bookshelf

All books are stored in **`content/books/books.json`**. Uploaded covers are saved in **`public/book-covers/`**.

## Option 1: Use the "+ Add Book" Button on `/bookshelf` (Local Dev)
1. Start the local server (`bun run dev` or `npm run dev`).
2. Visit `/bookshelf` and click **+ Add Book**.
3. Fill in the title, author, rank, status, notes, quote, and optionally **upload a cover image** (`PNG`, `JPG`, `WEBP`, or `GIF`, up to 5 MB).
4. Submit — the book is appended straight to `content/books/books.json` and the cover image is saved to `public/book-covers/`.

## Option 2: Edit `content/books/books.json` Directly
1. Drop your cover image into `public/book-covers/my-book.jpg` (optional).
2. Add an entry to `content/books/books.json`:

```json
{
  "id": "my-book",
  "title": "My Favorite Book",
  "author": "Author Name",
  "year": "2026",
  "category": "engineering",
  "status": "finished",
  "rank": "S",
  "progress": 100,
  "pages": 320,
  "coverUrl": "/book-covers/my-book.jpg",
  "spineBg": "#0038ff",
  "spineFg": "#ffffff",
  "spineWidth": 58,
  "spineHeight": 232,
  "quote": "A memorable quote from the book.",
  "notes": "Your personal takeaway."
}
```

## Valid Fields
- `category`: `engineering` | `design` | `fiction` | `mindset`
- `status`: `reading` | `finished` | `queue`
- `rank`: `S` | `A` | `B` | `C`
- `progress`: number from `0` to `100`
