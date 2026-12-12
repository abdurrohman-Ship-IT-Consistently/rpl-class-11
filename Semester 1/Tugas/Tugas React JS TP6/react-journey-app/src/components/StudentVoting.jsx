import { useState } from "react";
import students from "../data/studentData";
import CandidateCard from "./CandidateCard";
import VoteBar from "./VoteBar";
import VoteSummary from "./VoteSummary";

// Di luar komponen karena nilainya tidak berubah
const candidates = students.slice(0, 2);
const initialVotes = Object.fromEntries(candidates.map((c) => [c.id, 0]));

function StudentVoting() {
  const [votes, setVotes] = useState(initialVotes);

  const handleVote = (id) => {
    setVotes((prev) => ({ ...prev, [id]: prev[id] + 1 }));
  };

  const handleUnvote = (id) => {
    setVotes((prev) => ({ ...prev, [id]: Math.max(0, prev[id] - 1) }));
  };

  const handleReset = () => setVotes(initialVotes);

  // Derived state: dihitung tiap render, tanpa useState tambahan
  const total = Object.values(votes).reduce((sum, v) => sum + v, 0);
  const topScore = Math.max(...Object.values(votes));
  const leaders = candidates.filter((c) => votes[c.id] === topScore);
  const hasSingleLeader = total > 0 && leaders.length === 1;

  const [candidateA, candidateB] = candidates;

  return (
    <section className="student-voting">
      <h2>Voting Calon Ketua Osis 2027</h2>

      <div className="candidates">
        {candidates.map((student) => (
          <CandidateCard
            key={student.id}
            student={student}
            votes={votes[student.id]}
            isLeading={hasSingleLeader && leaders[0].id === student.id}
            onVote={handleVote}
            onUnvote={handleUnvote}
          />
        ))}
      </div>

      <VoteBar votesA={votes[candidateA.id]} votesB={votes[candidateB.id]} />
      <VoteSummary total={total} leaders={leaders} onReset={handleReset} />
    </section>
  );
}

export default StudentVoting;