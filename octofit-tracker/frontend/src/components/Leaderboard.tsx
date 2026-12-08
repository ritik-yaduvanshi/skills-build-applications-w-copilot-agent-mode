import { CapabilityCard } from './CapabilityCard.js';

import { getJson } from '../api/client.js';

type LeaderboardEntry = { teamName: string; totalPoints: number; rank: number };

async function loadLeaderboard() {
  const { leaderboard } = await getJson<{ leaderboard: LeaderboardEntry[] }>('/api/leaderboard');
  return {
    empty: leaderboard.length === 0,
    content: (
      <ol className="list-group list-group-numbered list-group-flush">
        {leaderboard.map((entry) => (
          <li className="list-group-item" key={entry.rank}>
            {entry.teamName}: {entry.totalPoints} points
          </li>
        ))}
      </ol>
    ),
  };
}

export default function Leaderboard() {
  return (
    <CapabilityCard
      title="Leaderboard"
      description="Compare team point totals."
      emptyMessage="No leaderboard scores yet."
      loadContent={loadLeaderboard}
    />
  );
}
