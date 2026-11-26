import { useEffect, useState } from "react";
import axios from "axios";

type Author = {
  id: number;
  name: string;
};

type Book = {
  id: number;
  title: string;
  authorId: number;
  publishedYear: number;
  author?: Author;
};

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [authors, setAuthors] = useState<Author[]>([]);

  async function fetchBooks() {
    const response = await axios.get("http://localhost:3000/books");
    setBooks(response.data);
  }

  async function fetchAuthors() {
    const response = await axios.get("http://localhost:3000/authors");
    setAuthors(response.data);
  }

  useEffect(() => {
    fetchBooks();
    fetchAuthors();
  }, []);

  return (
    <div>
      <h1>Library</h1>

      <h2>Books</h2>

      <p>Total books: {books.length}</p>

      <ul>
        {books.map((book) => (
          <li key={book.id}>
            {book.title} by {book.author?.name} ({book.publishedYear})
          </li>
        ))}
      </ul>

      <h2>Authors</h2>

      <p>Total authors: {authors.length}</p>

      <ul>
        {authors.map((author) => (
          <li key={author.id}>{author.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;