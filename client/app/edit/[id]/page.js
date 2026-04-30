"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";

export default function Edit() {
  const { id } = useParams();
  const router = useRouter();

  const [report, setReport] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    setError("");

    axios.get(`http://localhost:5000/reports/${id}`)
      .then(res => {
        if (!res.data) {
          setError("Report not found.");
        } else {
          setReport(res.data);
        }
      })
      .catch(() => setError("Unable to load report."))
      .finally(() => setLoading(false));
  }, [id]);

  const updateReport = async () => {
    await axios.put(`http://localhost:5000/reports/${id}`, report);
    router.push("/");
  };

  if (loading) {
    return (
      <main className="page-shell">
        <section className="form-card">
          <p>Loading report...</p>
        </section>
      </main>
    );
  }

  if (error) {
    return (
      <main className="page-shell">
        <section className="form-card">
          <p>{error}</p>
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <section className="form-card">
        <div className="form-header">
          <p className="eyebrow">Update Incident</p>
          <h1>Edit Report</h1>
          <p>Update the details and status of this report before sharing with your team.</p>
        </div>

        <label className="form-field">
          <span>Title</span>
          <input
            value={report.title || ""}
            onChange={(e) => setReport({ ...report, title: e.target.value })}
            className="input-field"
          />
        </label>

        <label className="form-field">
          <span>Description</span>
          <textarea
            value={report.description || ""}
            onChange={(e) => setReport({ ...report, description: e.target.value })}
            className="textarea-field"
          />
        </label>

        <label className="form-field">
          <span>Status</span>
          <select
            value={report.status || "Pending"}
            onChange={(e) => setReport({ ...report, status: e.target.value })}
            className="select-field"
          >
            <option>Pending</option>
            <option>Resolved</option>
          </select>
        </label>

        <div className="form-actions">
          <button onClick={updateReport} className="button button-primary">
            Save Changes
          </button>
        </div>
      </section>
    </main>
  );
}