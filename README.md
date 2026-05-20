# Project Library

A simple JavaScript library app built for The Odin Project. This project allows users to add books using a form, view the library list, and remove books from the collection.

## Features

- Add a new book with title, author, number of pages, and read status
- Display the book list dynamically in the browser
- Remove books from the library
- Data is stored in memory using JavaScript arrays and updated on each interaction

## Files

- `index.html` - contains the form and the library display area
- `styles.css` - basic styling for the page layout and table
- `books.js` - handles form submission, book creation, display rendering, and removal logic

## Usage

1. Open `index.html` in a browser.
2. Fill out the form fields: title, author, pages, and read status.
3. Click **Add Book** to append the new book to the list.
4. Use the **Remove** button to delete a book from the library.

## Notes

- This project does not use a backend or persistent storage; books are stored only while the page is open.
- The library updates immediately after adding or removing books.

## Optional Improvements

- Add localStorage support to persist books across reloads
- Improve the book display layout with more polished styling
- Add validation or a confirmation step before removing a book
