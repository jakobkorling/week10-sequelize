import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import axios from "axios";
import { z } from "zod";
import { bookFormSchema } from "./schemas";

type Author = {
  id: number;
  name: string;
};

type Book = {
  id: number;
  title: string;
  genre: string;
  authorId: number;
  publishedYear: number;
  author?: Author;
};

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [authors, setAuthors] = useState<Author[]>([]);

  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [publishedYear, setPublishedYear] = useState("");
  const [authorId, setAuthorId] = useState("");

  const [errors, setErrors] = useState<
    Record<string, string[] | undefined>
  >({});

  async function fetchBooks() {
    const response = await axios.get("http://localhost:3000/books");
    setBooks(response.data);
  }

  useEffect(() => {
    axios.get("http://localhost:3000/books").then((response) => {
      setBooks(response.data);
    });

    axios.get("http://localhost:3000/authors").then((response) => {
      setAuthors(response.data);
    });
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Validate form data with Zod
    const result = bookFormSchema.safeParse({
      title,
      genre,
      publishedYear,
      authorId,
    });

    // Display validation errors and stop submission
    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }

    // Clear previous validation errors
    setErrors({});

    // Send validated data to the API
    await axios.post("http://localhost:3000/books", result.data);

    await fetchBooks();

    setTitle("");
    setGenre("");
    setPublishedYear("");
    setAuthorId("");
  }

  async function handleDelete(id: number) {
  const confirmed = window.confirm("Are you sure?");

  if (!confirmed) {
    return;
  }

  await axios.delete(`http://localhost:3000/books/${id}`);

  setBooks((previousBooks) =>
    previousBooks.filter((book) => book.id !== id)
  );
}

  return (
    <div>
      <h1>Library</h1>

      <h2>Add a book</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />

          {/* Title validation error */}
          {errors.title && (
            <p style={{ color: "red" }}>{errors.title[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="genre">Genre</label>
          <input
            id="genre"
            type="text"
            value={genre}
            onChange={(event) => setGenre(event.target.value)}
          />

          {/* Genre validation error */}
          {errors.genre && (
            <p style={{ color: "red" }}>{errors.genre[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="publishedYear">Published year</label>
          <input
            id="publishedYear"
            type="number"
            value={publishedYear}
            onChange={(event) => setPublishedYear(event.target.value)}
          />

          {/* Published year validation error */}
          {errors.publishedYear && (
            <p style={{ color: "red" }}>{errors.publishedYear[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="author">Author</label>
          <select
            id="author"
            value={authorId}
            onChange={(event) => setAuthorId(event.target.value)}
          >
            <option value="">Choose an author</option>

            {authors.map((author) => (
              <option key={author.id} value={author.id}>
                {author.name}
              </option>
            ))}
          </select>

          {/* Author validation error */}
          {errors.authorId && (
            <p style={{ color: "red" }}>{errors.authorId[0]}</p>
          )}
        </div>

        <button type="submit">Add book</button>
      </form>

      <h2>Books</h2>

      <p>Total books: {books.length}</p>

      <ul>
        {books.map((book) => (
          <li key={book.id}>
            {book.title} by {book.author?.name} ({book.publishedYear})
            - {book.genre}

            <button onClick={() => handleDelete(book.id)}>
              Delete
            </button>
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