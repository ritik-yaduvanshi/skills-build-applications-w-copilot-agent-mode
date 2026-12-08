import { CapabilityCard } from './CapabilityCard.js';

import { getJson } from '../api/client.js';

type Team = { name: string; mascot: string; members: string[] };

async function loadTeams() {
  const { teams } = await getJson<{ teams: Team[] }>('/api/teams');
  return {
    empty: teams.length === 0,
    content: (
      <ul className="list-group list-group-flush">
        {teams.map((team) => (
          <li className="list-group-item" key={team.name}>
            {team.name} - {team.mascot} ({team.members.length} members)
          </li>
        ))}
      </ul>
    ),
  };
}

export default function Teams() {
  return (
    <CapabilityCard
      title="Teams"
      description="Manage teams and members."
      emptyMessage="No teams yet."
      loadContent={loadTeams}
    />
  );
}
