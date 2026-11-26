# W04 Final Project Proposal: Web Application
**Course:** WDD 330 – Web Frontend Development II (BYU-Idaho)  
**Project Title:** PageTurn — Reading Tracker & Author Companion  
**Student:** Ulonna Godspower  
**Submission Format:** DOCX / PDF  
**Document Link:** [wdd330-final-project-proposal.docx](file:///c:/Users/HSEF%202026/Documents/GitHub/wdd330-sleepoutside/docs/wdd330-final-project-proposal.docx)  

---

## 1. Overview

### Project Purpose & Problem Statement
When reading multiple books for university courses or personal reading, it is easy to lose track of what page you are on, misplace your reading list, or forget recommendations from friends. Mainstream sites like Goodreads are packed with advertisements, sponsored content, and overwhelming social media feeds when all a reader really wants is a clean, simple personal bookshelf and a quick way to learn more about the authors they are reading.

**PageTurn** solves this problem by providing a fast, distraction-free reading companion web application. It allows readers to:
1. Search a massive catalog of millions of books from **Open Library**.
2. Save books to personal shelves directly in their browser using `localStorage` without needing to create an account or sign in.
3. Track their daily reading progress with a page counter and an animated progress bar.
4. Read concise author summaries and view author portraits pulled directly from the **Wikipedia REST API** on the same page.

### Motivation
After practicing modular JavaScript, component rendering, and `localStorage` state management on the *SleepOutside* e-commerce team project during weeks 1 through 4 of WDD 330, building PageTurn allows me to apply those exact skills to an independent application that I will personally use every day. It provides hands-on practice with asynchronous `fetch()` across two distinct third-party APIs, responsive mobile styling with modern CSS grid/flexbox, and client-side data persistence.

---

## 2. Target Audience

The target audience for **PageTurn** includes students, casual book lovers, and book club members who want a straightforward reading journal without social media clutter or login friction.

### How the Application Serves Them
* **No Account Required:** All shelves and reading notes are stored safely in the browser's `localStorage`. Users can open the site on their phone or laptop and start using it immediately.
* **Clear Visual Progress:** Instead of guessing how far along they are, readers see an exact percentage and a colored progress bar that fills up as they update their current page.
* **Author Context on One Screen:** Rather than opening separate browser tabs to search for who wrote a book, the app automatically pulls the author's biography and portrait photo from Wikipedia.
* **Private Notes & Quotes:** Readers have a private space on each book's page to write down reflections, chapter summaries, or memorable quotes with timestamps.

---

## 3. Major Functions

PageTurn includes nine (9) major functions that provide a complete, interactive user experience:

1. **Book Search:** Users can search for titles, author names, or keywords through the Open Library catalog.
2. **Search Results Grid:** Displays matching books in clean, responsive cards with book cover images, title, author name, and first publication year.
3. **Genre Filter Buttons:** Quick-filter buttons for popular subjects (Fiction, History, Science, Biography, Mystery) that load books by category with a single click.
4. **Book Details View:** An expanded modal/view showing full book metadata including description, median page count, publisher, and ISBN.
5. **Author Biography from Wikipedia:** Automatically queries the Wikipedia REST API using the author's name to fetch and display a biographical summary paragraph and portrait photo.
6. **Custom Reading Shelves:** Users can organize their books into three distinct shelves: *"Want to Read"*, *"Currently Reading"*, and *"Completed"*.
7. **Reading Progress Tracker:** Users can enter their current page number, and the app calculates the completion percentage and fills an animated progress bar.
8. **Personal Notes & Quotes:** Readers can write, edit, and delete dated personal notes or favorite quotes for any saved title in their library.
9. **Reading Stats Dashboard:** A quick-stats bar showing total books read, currently active books, and total pages completed across all shelves.

---

## 4. Wireframes

The wireframes below illustrate the layout and visual structure for the two primary views of the application across both desktop (wide screen) and mobile (phone screen) viewports.

### View 1: Search & Book Discovery (Desktop & Mobile)
This view represents the home discovery screen where users search the Open Library catalog, filter by genre chips, and add books to their personal shelves.

![View 1: Search & Book Discovery Wireframe](file:///c:/Users/HSEF%202026/Documents/GitHub/wdd330-sleepoutside/docs/wireframe-search.png)

*Figure 1: Wireframe for Book Search & Discovery View (Desktop & Mobile Layouts).*

---

### View 2: Bookshelf & Reading Tracker (Desktop & Mobile)
This view represents the personal library screen where users switch between shelf tabs (*Want to Read*, *Currently Reading*, *Completed*), update their page progress, read the Wikipedia author companion bio, and write notes.

![View 2: Bookshelf & Reading Tracker Wireframe](file:///c:/Users/HSEF%202026/Documents/GitHub/wdd330-sleepoutside/docs/wireframe-tracker.png)

*Figure 2: Wireframe for Bookshelf, Reading Tracker & Author Companion View (Desktop & Mobile Layouts).*

---

## 5. External Data Sources

In compliance with the project guidelines, PageTurn uses two (2) free external third-party REST APIs (neither of which is OpenWeatherMap) plus browser `localStorage`.

### 1. Primary API: Open Library Search API
* **Provider:** Internet Archive / Open Library (`openlibrary.org`)
* **Search Endpoint:** `https://openlibrary.org/search.json?q={search_query}&limit=20`
* **Cover Images Endpoint:** `https://covers.openlibrary.org/b/id/{cover_i}-M.jpg`
* **Authentication:** Completely free; no API key required; open CORS support.
* **Data Format:** JSON
* **Key Attributes Returned per Book:**
  1. `title` (string): Full title of the work.
  2. `author_name` (array of strings): Primary author(s).
  3. `first_publish_year` (number): Year first published.
  4. `number_of_pages_median` (number): Page count for progress calculations.
  5. `cover_i` (number): Cover image ID used to construct the image URL.
  6. `subject` (array of strings): Topic and genre tags.
  7. `isbn` (array of strings): ISBN numbers.
  8. `edition_count` (number): Number of published editions.
  9. `language` (array of strings): Publication languages.
* **Challenge:** Returns large, nested JSON datasets with 8–10+ attributes per book, providing a great opportunity to filter, validate, and cleanly render dynamic data using vanilla JavaScript.

### 2. Secondary API: Wikipedia REST API (Author Bios)
* **Provider:** Wikimedia Foundation (`en.wikipedia.org`)
* **Endpoint:** `https://en.wikipedia.org/api/rest_v1/page/summary/{author_name}`
* **Authentication:** Free, public REST endpoint; no API key required; CORS enabled.
* **Data Format:** JSON
* **Key Attributes Returned:**
  1. `title` (string): Standardized author name.
  2. `description` (string): Short descriptive subtitle (e.g., "American science fiction author").
  3. `extract` (string): 1–2 paragraph concise biographical summary.
  4. `thumbnail.source` (string): URL to author portrait image.
* **Purpose:** Provides immediate historical context and a face to the author right inside the book view.

### 3. Client-Side Storage: Browser localStorage
* **Storage Key:** `pageturn_library`
* **Data Stored:** An array of saved book objects containing `id`, `title`, `author`, `coverUrl`, `totalPages`, `currentPage`, `shelf` (`"want"` | `"reading"` | `"completed"`), and `notes` (`[{ date, text }]`).

---

## 6. Initial Module List

The project is built with clean HTML, CSS, and modular JavaScript files. Here is what each file does in simple English:

* **`index.html`:** The main home page where users can type in book searches, click genre buttons, and browse search results.
* **`tracker.html`:** The bookshelf page where users view their saved books, update their current page numbers, and see reading stats.
* **`book-detail.html`:** A details page that shows a book’s full summary, the author’s bio from Wikipedia, and personal notes.
* **`css/style.css`:** The main stylesheet that controls colors, card grids, buttons, progress bars, and mobile screen styling.
* **`js/main.js`:** Runs the search bar on the home page and lets users add books to their personal shelves.
* **`js/tracker.js`:** Runs the tracker page, updates the progress bars, and calculates total books and pages read.
* **`js/book-detail.js`:** Loads the selected book’s details, calls the author biography, and lets users save personal notes.
* **`js/BookService.mjs`:** A helper file that fetches book information from the Open Library API.
* **`js/AuthorService.mjs`:** A helper file that fetches author summaries and photos from the Wikipedia API.
* **`js/StorageService.mjs`:** A helper file that handles saving, updating, and removing books in the browser's `localStorage`.
* **`js/utils.mjs`:** A collection of small helper functions for selecting elements on the page, formatting text, and showing alerts.

---

## 7. Graphic Identity

### Color Palette
* **Navy Slate (`#1E293B`):** Main headings, navigation bar, and primary text. Dark and very easy to read.
* **Warm Amber (`#D97706`):** Accent color for search buttons, active shelf tabs, and the reading progress fill.
* **Forest Green (`#0D9488`):** Status badges for completed books, rating stars, and confirmation messages.
* **Soft Off-White (`#F8FAFC`):** Background color that is gentler on the eyes than plain white.
* **Light Gray (`#E2E8F0`):** Borders for book cards, dividers, and empty progress tracks.

### Typography
* **Headings & Titles:** `Merriweather` (serif) — gives book titles and section headers an elegant, literary feel like a real book.
* **Body Text & Controls:** `Inter` (sans-serif) — clean and readable at small sizes for descriptions, numbers, buttons, and inputs.

### Application Icon
A clean drawing of an open hardcover book with a gently turning page and a warm amber bookmark ribbon visible at the top. Created in SVG format so it stays crisp at all screen resolutions, from browser favicons to phone home screen icons.

---

## 8. Schedule (Weeks 5–7)

### Week 5: Project Setup & Book Search
* **Focus:** Get the basic website structure working and connect to the book database.
* **Deliverables:** Set up HTML files and `style.css`; build responsive book card grid; write `BookService.mjs` to fetch search results from Open Library; display book cards with cover images, title, author, and year.

### Week 6: Author Details & Bookshelf Storage
* **Focus:** Connect the second API and allow users to save books.
* **Deliverables:** Write `AuthorService.mjs` to fetch author bios and photos from Wikipedia; build the book details view; write `StorageService.mjs` to save and retrieve books from `localStorage`; allow users to assign books to "Want to Read", "Currently Reading", and "Completed".

### Week 7: Progress Bars, Notes, Polish & Launch
* **Focus:** Complete the reading tracker, make it mobile-friendly, and publish the site.
* **Deliverables:** Add page number input with live percentage and animated progress bar; build notes/quotes section; test on mobile screens to ensure responsive layout; deploy live site to GitHub Pages and record walkthrough video.

---

## 9. Project Planning (Trello Board)

**Trello Board Link:** [PageTurn Reading Tracker Board](https://trello.com/b/mKDOf24W)  
*(Live board link: `https://trello.com/b/mKDOf24W`)*

The tasks are organized on Trello across four simple, student-friendly lists:

* **Backlog / Ideas:**
  * Find or create an SVG book icon for the favicon.
  * Design a friendly placeholder image for books with no cover photo.
  * Add a button to clear all saved books if the user wants to start over.
* **Week 5 (Setup & Search):**
  * Set up project folder and Vite.
  * Create basic HTML pages (`index.html`, `tracker.html`, `book-detail.html`).
  * Write CSS styles for book cards and search bar.
  * Connect to Open Library API in `BookService.mjs`.
  * Show search results on the screen.
* **Week 6 (Author Info & Shelves):**
  * Connect to Wikipedia API for author bios in `AuthorService.mjs`.
  * Create the book details view.
  * Write `localStorage` helper functions in `StorageService.mjs`.
  * Add dropdown to pick a shelf for each book.
  * Show saved books on `tracker.html`.
* **Week 7 (Progress & Finishing Up):**
  * Add current page input and animated progress bar.
  * Add notes box for each book.
  * Show total books and pages read in the stats bar.
  * Test on phone screens.
  * Fix styling bugs and check color contrast.
  * Deploy site to GitHub Pages.

---

## 10. Anticipated Challenges

Here are four practical challenges I expect to encounter during development and how I plan to handle them in simple terms:

1. **Books with Missing Covers:** Some books on Open Library do not have a cover photo. I will add a default placeholder book illustration so cards always look uniform and clean rather than showing a broken image icon.
2. **Finding the Right Author on Wikipedia:** Wikipedia searches can sometimes fail if an author uses a middle initial or pen name. I will clean up the author’s name before searching and show a simple message like *"Author info not available"* if no match is found so the page never crashes.
3. **Saving Data Reliably:** Making sure that updating a current page number or typing a note updates `localStorage` properly without accidentally overwriting other saved books in the user’s library.
4. **Making It Look Good on Phones:** Book cards and progress bars can easily feel cramped on small phone screens. I will test on mobile sizes early and use flexible CSS grid and flexbox to keep buttons, text, and covers neatly aligned.
