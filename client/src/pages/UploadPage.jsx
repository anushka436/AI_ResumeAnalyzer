import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import DashboardLayout from "../components/DashboardLayout";
import FileUpload from "../components/FileUpload";
import { useToast } from "../context/ToastContext";

export default function DashboardPage() {
  const [file, setFile] = useState(null);
  const [jobDesc, setJobDesc] = useState("");
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();
  const navigate = useNavigate();

  async function handleAnalyze(e) {
    e.preventDefault();
    if (!file) return addToast("Please upload a resume.", "error");
    if (!jobDesc.trim()) return addToast("Please enter a job description.", "error");

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("resume", file);
      formData.append("jobDescription", jobDesc);

      const { data } = await axios.post("/api/resume/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      addToast("Analysis complete!", "success");
      navigate(`/results/${data.analysis.id}`, { state: { analysis: data.analysis } });
    } catch (err) {
      addToast(err.response?.data?.error || "Analysis failed. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <DashboardLayout>
      <div className="fade-in">
        <div className="mb-6">
          <h1 className="text-xl font-bold text-txt-primary">New Analysis</h1>
          <p className="text-sm text-txt-secondary mt-1">
            Upload your resume and paste the job description to get started.
          </p>
        </div>

        <form onSubmit={handleAnalyze} className="space-y-6">
          {/* Upload card */}
          <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
            <label className="block text-sm font-medium text-txt-primary mb-3">
              Resume File
            </label>
            <FileUpload file={file} onFileChange={setFile} />
          </div>

          {/* Job description card */}
          <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
            <label htmlFor="job-desc" className="block text-sm font-medium text-txt-primary mb-3">
              Job Description
            </label>
            <textarea
              id="job-desc"
              rows={8}
              placeholder="Paste the full job description here…"
              value={jobDesc}
              onChange={(e) => setJobDesc(e.target.value)}
              className="w-full rounded-lg border border-border bg-bg px-3 py-2.5 text-sm text-txt-primary placeholder-txt-tertiary resize-none focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="bg-primary text-white font-medium text-sm px-6 py-2.5 rounded-lg hover:bg-primary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Analyzing…
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                </svg>
                Analyze Resume
              </>
            )}
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
}
