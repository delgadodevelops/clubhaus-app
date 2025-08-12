import { useParams } from "react-router-dom";
export default function PlayRound() {
  const { roundId } = useParams();
  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl text-club-green">Play Round</h1>
      <div className="card p-6">Round ID: {roundId}</div>
    </div>
  );
}
