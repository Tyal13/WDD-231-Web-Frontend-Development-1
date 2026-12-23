# W10 Ponder: UX issues in badUx.html (Activity 1) and user testing (Activity 3)

## Activity 1: issues I see in the page

1. h1 is 80px, overwhelming and wraps badly.
2. Hot pink background with green heading and light grey text: jarring and poor contrast (#aaa on pink).
3. Comic Sans, small text, and a very long line length (the body is a fixed 1000px).
4. No whitespace: text touches the edge of the color change.
5. Not responsive: `width: 1000px` forces horizontal scrolling on a phone; no viewport meta tag.
6. The image is blurred and huge (100% width), slow to load, and pushes the content down.
7. The image has no `alt` text.
8. The list is very long, with no structure or pagination.
9. The form has no label and no explanation, so there is no clear call to action.
10. Accessibility basics are missing: no `lang` on `<html>`, no `<main>`, no landmarks, placeholder used instead of a label.

## Activity 2: what I changed in goodUx.html and goodUx.css

- Added `lang="en"`, the viewport meta tag and a meta description.
- Neutral light background with dark text (contrast well above 4.5:1), system sans-serif font, 1.125rem text.
- h1 sized with `clamp()`, and `max-width` of 65ch on the text so lines stay readable.
- Fluid layout: `max-width` and padding instead of a fixed pixel width.
- Used the cleaned-up image (`ux-good.jpg`) with real `alt` text, `max-width: 100%`, and `width`/`height` attributes to avoid layout shift.
- Wrapped the page content in `<header>` and `<main>`, with `<section>` headings.
- Turned the long list into a short, readable list with a "page 1 of 3" pagination nav (links do not need to work for this activity).
- Added a visible `<label>` to the form, a short explanation, and a clearer button.
- Visible focus styles for keyboard users.

Lighthouse score: fill in after running it in Chrome DevTools (Lighthouse tab) on goodUx.html.
Performance: ____  Accessibility: ____  Best Practices: ____  SEO: ____

## Activity 3: user testing on churchofjesuschrist.org (do these yourself and fill in)

For each task record: time taken, issues, navigation or search, observations, suggestions.

1. Find the time and location of a church service in Dijon, France.
   - time: ____  issues: ____  nav or search: ____  observations: ____  suggestions: ____
2. You were called as a Primary teacher. Find resources to plan a lesson for Sunday.
   - time: ____  issues: ____  nav or search: ____  observations: ____  suggestions: ____
3. Find what your role is in supporting your Primary children with their personal development goals.
   - time: ____  issues: ____  nav or search: ____  observations: ____  suggestions: ____
4. Find the church's stance on the environment.
   - time: ____  issues: ____  nav or search: ____  observations: ____  suggestions: ____
