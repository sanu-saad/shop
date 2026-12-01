import React, { useState } from "react";
import axios from "axios";
import { Button, Form } from "react-bootstrap";
import "./App.css";

const App = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });
  const [submittedNames, setSubmittedNames] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const submittedName = formData.name.trim();

    if (!submittedName) {
      return;
    }

    setSubmittedNames((previousNames) => [...previousNames, submittedName]);
    setErrorMessage("");

    try {
      const res = await axios.post("http://localhost:5000/api/users", formData);

      console.log("Response", res.data);

      setFormData({
        name: "",
        email: "",
      });
    } catch (error) {
      console.log(error);
      setErrorMessage("Could not save your details. Please try again.");
    }
  };

  return (
    <main className="app-shell">
      <section className="contact-card">
        <div className="card-heading">
          <span className="eyebrow">STAY IN TOUCH</span>
          <h1>Let’s get to know you</h1>
          <p>Share your details and we’ll add you to the list.</p>
        </div>

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="name">
            <Form.Label>Your name</Form.Label>
            <Form.Control
              type="text"
              name="name"
              placeholder="e.g. Alex Morgan"
              value={formData.name}
              onChange={handleChange}
              autoComplete="name"
              required
            />
          </Form.Group>

          <Form.Group className="mb-4" controlId="email">
            <Form.Label>Email address</Form.Label>
            <Form.Control
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />
          </Form.Group>

          {errorMessage && (
            <p className="form-error" role="alert">
              {errorMessage}
            </p>
          )}

          <Button className="submit-button w-100" type="submit">
            Add me to the list <span aria-hidden="true">→</span>
          </Button>
        </Form>

        {submittedNames.length > 0 && (
          <section className="submitted-section" aria-live="polite">
            <h2>Names submitted</h2>
            <ul className="submitted-list">
              {submittedNames.map((name, index) => (
                <li key={`${name}-${index}`}>{name}</li>
              ))}
            </ul>
          </section>
        )}
      </section>
    </main>
  );
};

export default App;
