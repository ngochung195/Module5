import { useState } from "react";
import { Formik } from "formik";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({});
  const [indexSelected, setIndexSelected] = useState(-1);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleValidate = () => {
    const errors = {};
    if (!form.title || !form.title.trim()) {
      errors.title = "Required";
    }
    if (!form.number || isNaN(Number(form.number))) {
      errors.number = "Required";
    }
    return errors;
  };

  const handleSelect = (book, index) => {
    setForm(book);
    setIndexSelected(index);
  };

  const handleDelete = (index) => {
    const newBooks = JSON.parse(JSON.stringify(books));
    newBooks.splice(index, 1);
    setBooks(newBooks);

    if (index === indexSelected) {
      setForm({});
      setIndexSelected(-1);
    } else if (index < indexSelected) {
      setIndexSelected(indexSelected - 1);
    }
  };

  const handleSubmit = () => {
    const newBooks = JSON.parse(JSON.stringify(books));
    if (indexSelected > -1) {
      newBooks.splice(indexSelected, 1, form);
    } else {
      newBooks.push(form);
    }
    setBooks(newBooks);
    setForm({});
    setIndexSelected(-1);
  };

  return (
    <div className="container">
      <h1>Library</h1>
      <Formik
        initialValues={form}
        enableReinitialize
        validate={handleValidate}
        onSubmit={handleSubmit}
      >
        {({ errors, handleSubmit: formikSubmit }) => (
          <form onSubmit={formikSubmit}>
            <div
              className={`custom-input ${
                errors.title ? "custom-input-error" : ""
              }`}
            >
              <label htmlFor="title">Tiêu đề</label>
              <input
                id="title"
                name="title"
                value={form.title || ""}
                onChange={handleChange}
              />
              {errors.title && <p className="error">{errors.title}</p>}
            </div>

            <div
              className={`custom-input ${
                errors.number ? "custom-input-error" : ""
              }`}
            >
              <label htmlFor="number">Số lượng</label>
              <input
                id="number"
                type="number"
                name="number"
                value={form.number || ""}
                onChange={handleChange}
              />
              {errors.number && <p className="error">{errors.number}</p>}
            </div>

            <button type="submit">Submit</button>
          </form>
        )}
      </Formik>

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Number</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book, index) => (
            <tr key={index}>
              <td>{book.title}</td>
              <td>{book.number}</td>
              <td>
                <div className="flex">
                  <button
                    type="button"
                    onClick={() => handleSelect(book, index)}
                  >
                    Edit
                  </button>
                  <button type="button" onClick={() => handleDelete(index)}>
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
