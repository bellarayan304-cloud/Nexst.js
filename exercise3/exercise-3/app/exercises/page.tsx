
"use client";

import { useState } from "react";

export default function ExercisesPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    console.log("Email:", email);

    setMessage("Thanks for submitting!");
  }

  return (
    <main>
      <h1>Basic Form</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">Submit</button>
      </form>

      <p>{message}</p>
    </main>
  );
}
