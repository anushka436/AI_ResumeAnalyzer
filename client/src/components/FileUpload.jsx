import { useCallback, useState } from "react";

export default function FileUpload({ file, onFileChange }) {
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setDragOver(false);
      const dropped = e.dataTransfer.files[0];
      if (dropped) onFileChange(dropped);
    },
    [onFileChange]
  );

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onClick={() => document.getElementById("file-input").click()}
      className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors duration-200 ${
        dragOver
          ? "border-primary bg-primary-light"
          : file
          ? "border-success bg-success-light"
          : "border-border hover:border-txt-tertiary"
      }`}
    >
      <input
        id="file-input"
        type="file"
        accept=".pdf,.docx"
        className="hidden"
        onChange={(e) => e.target.files[0] && onFileChange(e.target.files[0])}
      />

      {file ? (
        <div className="flex items-center justify-center gap-3">
          <svg className="w-5 h-5 text-success flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div className="text-left">
            <p className="text-sm font-medium text-txt-primary">{file.name}</p>
            <p className="text-xs text-txt-tertiary">{(file.size / 1024).toFixed(1)} KB · Click to change</p>
          </div>
        </div>
      ) : (
        <>
          <svg className="w-8 h-8 text-txt-tertiary mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
          </svg>
          <p className="text-sm text-txt-secondary">
            Drop your resume here or <span className="text-primary font-medium">browse</span>
          </p>
          <p className="text-xs text-txt-tertiary mt-1">PDF or DOCX · Max 10 MB</p>
        </>
      )}
    </div>
  );
}
