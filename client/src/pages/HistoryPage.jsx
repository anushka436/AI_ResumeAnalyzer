import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import DashboardLayout from "../components/DashboardLayout";
import { SkeletonCard } from "../components/SkeletonLoader";
import { useToast } from "../context/ToastContext";

export default function HistoryPage() {
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { addToast } = useToast();

  useEffect(() => {
    axios
      .get("/api/resume/analyses")
      .then((res) => setAnalyses(res.data))
      .catch(() => addToast("Failed to load history.", "error"))
      .finally(() => setLoading(false));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  function scoreColor(score) {
    if (score >= 70) return "text-success";
    if (score >= 40) return "text-warning";
    return "text-danger";
  }

  async function handleDelete(id) {
    try {
      await axios.delete(`/api/resume/analyses/${id}`);
      setAnalyses((prev) => prev.filter((a) => a.id !== id));
      addToast("Analysis deleted.", "success");
    } catch {
      addToast("Failed to delete.", "error");
    }
  }

  return (
    <DashboardLayout>
      <div className="fade-in">
        <div className="mb-6">
          <h1 className="text-xl font-bold text-txt-primary">Analysis History</h1>
          <p className="text-sm text-txt-secondary mt-1">
            View and manage your past resume analyses.
          </p>
        </div>

        {loading ? (
          <div className="space-y-3">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : analyses.length === 0 ? (
          <div className="text-center py-16 border border-border rounded-xl bg-surface">
            <svg className="w-10 h-10 text-txt-tertiary mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
            <p className="text-sm text-txt-secondary mb-3">No analyses yet.</p>
            <button
              onClick={() => navigate("/dashboard")}
              className="text-sm font-medium text-primary hover:underline"
            >
              Analyze your first resume →
            </button>
          </div>
        ) : (
          <div className="bg-surface border border-border rounded-xl overflow-hidden shadow-sm">
            {/* Table header */}
            <div className="hidden sm:grid grid-cols-[1fr_80px_1fr_100px_60px] gap-4 px-5 py-3 border-b border-border bg-bg-secondary text-xs font-semibold text-txt-tertiary uppercase tracking-wider">
              <span>Resume</span>
              <span>Score</span>
              <span>Job Description</span>
              <span>Date</span>
              <span></span>
            </div>

            {/* Rows */}
            {analyses.map((a) => (
              <div
                key={a.id}
                className="grid sm:grid-cols-[1fr_80px_1fr_100px_60px] gap-4 items-center px-5 py-3.5 border-b border-border-light last:border-b-0 hover:bg-bg-secondary/50 transition-colors cursor-pointer"
                onClick={() => navigate(`/results/${a.id}`)}
              >
                <span className="text-sm font-medium text-txt-primary truncate">
                  {a.originalName}
                </span>
                <span className={`text-sm font-bold ${scoreColor(a.score)}`}>
                  {a.score}%
                </span>
                <span className="text-sm text-txt-secondary truncate">
                  {a.jobDescription?.slice(0, 60)}…
                </span>
                <span className="text-xs text-txt-tertiary">
                  {new Date(a.createdAt).toLocaleDateString()}
                </span>
                <button
                  onClick={(e) => { e.stopPropagation(); handleDelete(a.id); }}
                  className="w-7 h-7 rounded-md flex items-center justify-center text-txt-tertiary hover:text-danger hover:bg-danger-light transition-colors"
                  title="Delete"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
