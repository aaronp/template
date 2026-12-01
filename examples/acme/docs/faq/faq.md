# Acme Help & FAQ

Answers to the questions people ask most. Search above, or filter by tag; anyone can add or improve an answer.

## What is this FAQ?
tags: overview

A small, wiki-style knowledge base. Every entry is a question with a **markdown** answer, and any number of tags.

Anyone viewing it can search, filter, add and edit entries, then export the whole thing as a single `.md` file.

## How do I find an answer quickly?
tags: search

Type in the search box. Every word you type must appear somewhere in the entry: its question, answer or tags.

- Question matches rank highest, then tags, then answer text
- Matching words are highlighted
- Entries that match open automatically

Clear the box to return to the normal order.

## How do tags work?
tags: tags

Tags group entries by topic. An entry can carry several, shown as pills under its question: click one to filter by it.

Use them for topics that turn up in many places, like `export` or `troubleshooting`.

## Can I filter by more than one tag?
tags: tags, search

Yes. Selecting several tags narrows the list to entries that carry **all** of them. Combine that with a search for very precise results.

The filter button in the search box shows every tag to pick from; *Clear filters* starts again.

## Which markdown can I use in answers?
tags: markdown, editing

Answers support the everyday subset:

- **Bold**, *italic* and `inline code`
- Links such as [CommonMark](https://commonmark.org)
- Bulleted and numbered lists
- Sub-headings with `###`, and quotes with `>`
- Fenced code blocks

```
### Example
A line with **bold** text.
```

Links must start with `https://` or `http://`. Anything else is rejected when you save.

## How do I add or edit an entry?
tags: editing, wiki

1. Press **New entry** in the header, or **Edit** under any open answer
2. Write the question, add comma-separated tags
3. Write the answer in markdown; the preview updates as you type
4. Press **Save entry**

If a search finds nothing, you can turn the search text straight into a new question.

## What do Classic, Lean and Aurora change?
tags: views, webgl

Only the presentation. The entries stay the same.

- **Classic**: a familiar help-centre layout with cards
- **Lean**: type and hairlines, nothing else
- **Aurora**: a live WebGL background that drifts and follows your pointer, under frosted panels

## Why is the Aurora background missing?
tags: webgl, troubleshooting

Aurora draws with WebGL. If the browser cannot provide it, a message appears at the top saying why. Nothing is hidden or swapped out quietly.

If your system is set to reduce motion, the background is drawn once and stays still.

## How do I keep my changes?
tags: export, wiki

Edits are kept in this browser. To keep them as a file:

1. Press **Save** or **Download** for the `.md`
2. Keep it with your docs, or commit it to a repo
3. Later, **Open** it again, or link to it with `?src=`

> Opening a file replaces every entry, so save first if you want a backup.

## What does the exported file look like?
tags: export, markdown

One plain markdown file. Each entry starts with a `##` question, then its tags, a blank line, and the answer:

```
# Help & FAQ

## How do I find an answer quickly?
tags: search

Type in the search box…
```

Inside answers, use `###` or smaller for headings so they are not mistaken for new questions.
