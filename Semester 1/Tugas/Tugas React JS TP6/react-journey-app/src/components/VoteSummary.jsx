function VoteSummary({ total, leaders, onReset }) {
  let status;
  if (total === 0) {
    status = "Belum ada vote.";
  } else if (leaders.length > 1) {
    status = "Seri!";
  } else {
    status = `Tertinggi: ${leaders[0].name}`;
  }

  return (
    <div className="vote-summary">
      <p>Total vote: {total}</p>
      <p className="vote-status">{status}</p>
      <button onClick={onReset} disabled={total === 0}>
        Reset
      </button>
    </div>
  );
}

export default VoteSummary;