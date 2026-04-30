"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

export default function Home() {
  const [reports, setReports] = useState([]);

  const fetchReports = async () => {
    const res = await axios.get("http://localhost:5000/reports");
    setReports(res.data);
  };

  const deleteReport = async (id) => {
    await axios.delete(`http://localhost:5000/reports/${id}`);
    fetchReports();
  };

  useEffect(() => {
    fetchReports();
  }, []);

  return (
    <main className="page-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">Rapid Crisis Response</p>
          <h1 className="page-title">Emergency Reports</h1>
          <p className="intro">Quickly review open incidents, update status, and keep your team aligned during critical response work.</p>
        </div>

        <Link href="/create" className="button button-primary">
          Add Report
        </Link>
      </header>

      <section className="report-grid">
        {reports.length === 0 ? (
          <div className="empty-state">No reports yet. Use the button above to add a new incident.</div>
        ) : (
          reports.map((report) => (
            <article key={report.id} className="report-card">
              <h2 className="report-title">{report.title}</h2>
              <p className="report-description">{report.description}</p>

              <div className="report-meta">
                <span className={`badge ${report.status === "Resolved" ? "badge-resolved" : "badge-pending"}`}>
                  {report.status}
                </span>
              </div>

              <div className="report-actions">
                <Link href={`/edit/${report.id}`} className="action-link">
                  Edit
                </Link>
                <button onClick={() => deleteReport(report.id)} className="action-button">
                  Delete
                </button>
              </div>
            </article>
          ))
        )}
      </section>
    </main>
  );
}