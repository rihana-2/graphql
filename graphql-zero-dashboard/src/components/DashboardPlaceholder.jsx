const DashboardPlaceholder = ({ title, description }) => (
  <div>
    <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">{title}</h1>
    <p className="mt-2 text-muted max-w-2xl">{description}</p>
    <div className="mt-8 rounded-2xl border border-line bg-surface p-8 shadow-card">
      <p className="text-sm text-muted">
        This section is wired in the sidebar for your exam layout. Connect GraphQL queries here when required.
      </p>
    </div>
  </div>
);

export default DashboardPlaceholder;
