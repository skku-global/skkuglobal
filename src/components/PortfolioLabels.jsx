export default function PortfolioLabels({ labels }) {
  if (!labels?.length) return null;

  return (
    <ul className="portfolio-labels">
      {labels.map((label) => <li key={label}>{label}</li>)}
    </ul>
  );
}
