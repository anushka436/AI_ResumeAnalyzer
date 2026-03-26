export default function AnalysisCard({ title, icon, variant = "default", children }) {
  const variantStyles = {
    default: "border-border",
    success: "border-l-4 border-l-success border-border",
    danger: "border-l-4 border-l-danger border-border",
    warning: "border-l-4 border-l-warning border-border",
    primary: "border-l-4 border-l-primary border-border",
  };

  return (
    <div className={`bg-surface border rounded-xl p-5 ${variantStyles[variant]} shadow-sm`}>
      <div className="flex items-center gap-2 mb-3">
        {icon && <span className="text-txt-tertiary">{icon}</span>}
        <h3 className="text-sm font-semibold text-txt-primary">{title}</h3>
      </div>
      <div className="text-sm text-txt-secondary leading-relaxed">{children}</div>
    </div>
  );
}
