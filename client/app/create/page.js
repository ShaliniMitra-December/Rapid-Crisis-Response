"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Create() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const router = useRouter();

  const handleSubmit = async () => {
    await axios.post("http://localhost:5000/reports", {
      title,
      description
    });
    router.push("/");
  };

  return (
    <main className="page-shell">
      <section className="form-card">
        <div className="form-header">
          <p className="eyebrow">Create Incident</p>
          <h1>Create Report</h1>
          <p>Log a new emergency report to share with the response team.</p>
        </div>

        <label className="form-field">
          <span>Title</span>
          <input
            placeholder="Enter a short title"
            className="input-field"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>

        <label className="form-field">
          <span>Description</span>
          <textarea
            placeholder="Describe the issue in detail"
            className="textarea-field"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>

        <div className="form-actions">
          <button onClick={handleSubmit} className="button button-primary">
            Submit Report
          </button>
        </div>
      </section>
    </main>
  );
}