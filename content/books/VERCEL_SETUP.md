# Bookshelf Hidden Manager & Vercel Setup

The **Bookshelf Manager** lives at the unlisted route:

```text
/bookshelf/manage
```

There is intentionally **no link or button** pointing to it from `/bookshelf`, the navigation bar, or the footer.

## Local Development (Out of the Box)
When `GITHUB_TOKEN` and `GITHUB_REPO` are not set, `/api/books` reads and writes directly to:
- `content/books/books.json`
- `public/book-covers/<book-id>.<ext>`

## Deploying to Vercel with Live Web Uploads
Because Vercel serverless functions have a read-only filesystem, configure these environment variables in your Vercel Project Settings so uploads commit straight to your GitHub repository (automatically triggering a clean redeploy):

```env
BOOKS_ADMIN_KEY=your-private-passkey
GITHUB_TOKEN=ghp_your_fine_grained_token_with_contents_write
GITHUB_REPO=your-username/your-repo
GITHUB_BRANCH=main
```

### Security Note
- Always set `BOOKS_ADMIN_KEY` in production.
- `/bookshelf/manage` sends it via the `x-books-admin-key` header and never embeds it in client source code.
