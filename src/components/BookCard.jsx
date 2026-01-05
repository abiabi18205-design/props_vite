import React from "react";

function BookCard({ title, author, description }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md w-64">
      <h2 className="text-lg font-bold mb-2">{title}</h2>
      <h3 className="text-gray-700 mb-2">Author: {author}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

export default BookCard;
