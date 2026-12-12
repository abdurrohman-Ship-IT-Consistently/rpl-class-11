import StudentProfile from "./StudentProfile";

function CandidateCard({ student, votes, isLeading, onVote, onUnvote }) {
  return (
    <div className={`candidate-card ${isLeading ? "candidate-leading" : ""}`}>
      <StudentProfile student={student} />
      <p className="vote-count">{votes} vote</p>
      <div className="vote-actions">
        <button onClick={() => onVote(student.id)}>Vote</button>
        <button onClick={() => onUnvote(student.id)} disabled={votes === 0}>
          Undo
        </button>
      </div>
    </div>
  );
}

export default CandidateCard;