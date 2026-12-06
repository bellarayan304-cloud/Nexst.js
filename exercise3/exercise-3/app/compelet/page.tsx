
"use client";

import { useState } from "react";

export default function ExercisesPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMessage(`Hello, ${firstName} ${lastName}!`);
  }

  return (
    <main>
      <h1>Full Name Greeting</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your first name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          required
        />

        <br />

        <input
          type="text"
          placeholder="Enter your last name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          required
        />

        <br />

        <button type="submit">Submit</button>
      </form>

      <h2>{message}</h2>
    </main>
  );
}
