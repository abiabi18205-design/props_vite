import React from "react";
import BookCard from "./BookCard";

function BookList({ books }) {
  return (
    <div className="flex flex-wrap gap-6 justify-center">
      {books.map((book, index) => (
        <BookCard
          key={index}
          title={book.title}
          author={book.author}
          description={book.description}
        />
      ))}
    </div>
  );
}

export default BookList;
