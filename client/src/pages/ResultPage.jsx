import { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import DashboardLayout from "../components/DashboardLayout";
import ScoreRing from "../components/ScoreCard";
import AnalysisCard from "../components/AnalysisCard";
import { SkeletonCard } from "../components/SkeletonLoader";

export default function ResultPage() {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const [analysis, setAnalysis] = useState(state?.analysis || null);
  const [loading, setLoading] = useState(!state?.analysis);
  const [error, setError] = useState("");

  useEffect(() => {
    if (analysis) return;
    axios
      .get(`/api/resume/analyses/${id}`)
      .then((res) => setAnalysis(res.data))
      .catch(() => setError("Could not load analysis."))
      .finally(() => setLoading(false));
  }, [id, analysis]);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="space-y-4">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      </DashboardLayout>
    );
  }

  if (error || !analysis) {
    return (
      <DashboardLayout>
        <div className="text-center py-20">
          <p className="text-txt-secondary mb-4">{error || "Analysis not found."}</p>
          <button onClick={() => navigate("/dashboard")} className="text-sm text-primary font-medium hover:underline">
            Go to Dashboard
          </button>
        </div>
      </DashboardLayout>
    );
  }

  const { score, matchedKeywords, missingKeywords, strengths, weaknesses, suggestions, resumeFile, originalName } = analysis;
  const displayName = resumeFile || originalName || "Resume";

  return (
    <DashboardLayout>
      <div className="fade-in">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-bold text-txt-primary">Analysis Results</h1>
            <p className="text-sm text-txt-secondary mt-0.5">{displayName}</p>
          </div>
          <button
            onClick={() => navigate("/dashboard")}
            className="text-sm font-medium text-primary hover:underline"
          >
            ← New Analysis
          </button>
        </div>

        {/* Score section */}
        <div className="bg-surface border border-border rounded-xl p-6 shadow-sm mb-6 flex flex-col items-center">
          <ScoreRing score={score} />
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          {/* Strengths */}
          <AnalysisCard
            title="Strengths"
            variant="success"
            icon={
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            }
          >
            <ul className="space-y-1.5">
              {strengths?.map((s, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-success mt-0.5">•</span>
                  {s}
                </li>
              ))}
            </ul>
          </AnalysisCard>

          {/* Weaknesses */}
          <AnalysisCard
            title="Weaknesses"
            variant="danger"
            icon={
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
              </svg>
            }
          >
            <ul className="space-y-1.5">
              {weaknesses?.map((w, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-danger mt-0.5">•</span>
                  {w}
                </li>
              ))}
            </ul>
          </AnalysisCard>

          {/* Matched Keywords */}
          <AnalysisCard
            title={`Matched Keywords (${matchedKeywords?.length || 0})`}
            variant="primary"
            icon={
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          >
            <div className="flex flex-wrap gap-1.5">
              {matchedKeywords?.length === 0 ? (
                <p className="text-txt-tertiary">No keywords matched.</p>
              ) : (
                matchedKeywords?.map((kw) => (
                  <span
                    key={kw}
                    className="inline-block px-2 py-0.5 rounded-md bg-success-light text-success text-xs font-medium border border-success/20"
                  >
                    {kw}
                  </span>
                ))
              )}
            </div>
          </AnalysisCard>

          {/* Missing Keywords */}
          <AnalysisCard
            title={`Missing Keywords (${missingKeywords?.length || 0})`}
            variant="warning"
            icon={
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            }
          >
            <div className="flex flex-wrap gap-1.5">
              {missingKeywords?.length === 0 ? (
                <p className="text-txt-tertiary">All keywords matched!</p>
              ) : (
                missingKeywords?.slice(0, 30).map((kw) => (
                  <span
                    key={kw}
                    className="inline-block px-2 py-0.5 rounded-md bg-danger-light text-danger text-xs font-medium border border-danger/20"
                  >
                    {kw}
                  </span>
                ))
              )}
              {missingKeywords?.length > 30 && (
                <span className="text-xs text-txt-tertiary">+{missingKeywords.length - 30} more</span>
              )}
            </div>
          </AnalysisCard>
        </div>

        {/* Suggestions */}
        <AnalysisCard
          title="Suggestions"
          variant="primary"
          icon={
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
            </svg>
          }
        >
          <ul className="space-y-2">
            {suggestions?.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary-light text-primary flex items-center justify-center text-[10px] font-bold mt-0.5">
                  {i + 1}
                </span>
                {s}
              </li>
            ))}
          </ul>
        </AnalysisCard>
      </div>
    </DashboardLayout>
  );
}
