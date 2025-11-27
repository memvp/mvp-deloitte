import { useState } from "react";
import BookEntry from "./BookEntry";
import { initialBooks, createNewBook } from "../data/mockBooks";
import "./BookList.css";

/**
 * BookList - Component for list of books
 */
const BookList = () => {
  const [books, setBooks] = useState(initialBooks);

  // Add a new book to the list
  const handleAddBook = () => {
    const newBook = createNewBook(books);
    setBooks((prevBooks) => [newBook, ...prevBooks]);
  };

  return (
    <div className="book-list">
      <header className="book-list__header">
        <h1>My Book Collection</h1>
        <p className="book-list__subtitle">
          Explore my library books. You can toggle descriptions to find out more
          about each book.
        </p>
      </header>

      <div className="book-list__ctas">
        <button
          className="book-list__add-button"
          onClick={handleAddBook}
          aria-label="Add book"
        >
          <span className="book-list__add-icon" aria-hidden="true">
            +
          </span>
          Add Book
        </button>
        <span className="book-list__count" aria-live="polite">
          Total Books: {books.length}
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gap: "1rem",
        }}
        role="list"
        aria-label="Book collection"
      >
        {books.length === 0 ? (
          <div className="book-list__empty">
            <p>There are no books. Please add one to get started!</p>
          </div>
        ) : (
          books.map((book) => (
            <div role="listitem" key={book.id}>
              <BookEntry
                title={book.title}
                description={book.description}
                imageUrl={book.imageUrl}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default BookList;
