# Structure and navigation

Checkpoints 1.3.1.a, 1.3.1.b, 1.3.1.e, 1.3.1.f, 2.4.1.a, 2.4.2.a, 2.4.4.a, 2.4.6.a, 3.1.1.a, and 3.1.2.a.

## Headings

- Text that introduces the content below it is a real heading, `h1` to `h6`.
- Large or bold text is not always a heading. A tab or button marked as a heading fails.
- Skipping a level, several `h1` elements, or no heading at all is not a failure by itself. It fails when the levels give a wrong picture of the page.
- Each heading describes its section. Repeated names such as "Info" and "Info" need review.

## Lists

Items shown as a list use `ul`, `ol`, or `dl`. A screen reader then says how many there are. Numbers typed in the text also pass.

## Tables

- Data in rows and columns uses `table`, with `th` for header cells. Bold `td` cells are not headers.
- Complex tables connect headers with `scope`, or with `headers` and `id`.
- `role="grid"` promises arrow keys. Without them, use a plain table.
- A layout table has no `th` or caption.

## Skip link and landmarks

Deque passes 2.4.1 with any one of a skip link, a heading at the start of the main content, or a `main` landmark. A skip link is still the best help for keyboard users. After someone activates it, the next Tab lands inside the main content.

## Page title

- It names the current view first, then the product: "Invoices – Billing | Example".
- It changes when the view or the step changes, also in a single-page app.

## Links

- The purpose is clear from the link text, or from its own sentence, paragraph, list item, or table cell.
- "Click here" passes if the sentence explains it. A better text is the name of the destination.
- Links with the same text and different destinations need different names or clear context.
- A link goes somewhere. A button does something.

## Language

- `html` has a valid `lang` that matches the text.
- A passage in another language has its own `lang`. Names, technical terms, and adopted words are exempt.

## Relationships shown only visually

Chat messages shown by side or color also name their author. Replies shown by indentation use nested lists or headings. Deleted or inserted text is identified in words.

## What the tool does

It finds missing names and markup, text styled as a heading, typed bullets, tables without headers, placeholder titles, vague or repeated links, and language mismatches in longer passages. Whether a heading, title, or link is descriptive needs a person.
