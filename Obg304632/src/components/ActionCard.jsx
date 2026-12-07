
function ActionCard({ emoji, title, description, children }) {
  return (
    <div className="dashboard-action-card interactive-card">
      <div className="emoji">{emoji}</div>
      <h5>{title}</h5>
      <p>{description}</p>
      {children && <div className="mt-2">{children}</div>}
    </div>
  );
}

export default ActionCard;
