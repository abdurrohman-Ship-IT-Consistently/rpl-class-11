function VoteBar({ votesA, votesB }) {
  const total = votesA + votesB;
  const percentA = total === 0 ? 50 : (votesA / total) * 100;

  return (
    <div
      className="vote-bar"
      role="progressbar"
      aria-label="Perbandingan vote"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(percentA)}
    >
      <div className="vote-bar-fill" style={{ width: `${percentA}%` }} />
    </div>
  );
}

export default VoteBar;