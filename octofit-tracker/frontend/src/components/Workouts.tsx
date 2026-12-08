import { CapabilityCard } from './CapabilityCard.js';

import { getJson } from '../api/client.js';

type WorkoutSuggestion = { title: string; reason: string };

async function loadWorkouts() {
  const userEmail = 'mona@example.com';
  const { suggestions } = await getJson<{ suggestions: WorkoutSuggestion[] }>(
    `/api/workouts/suggestions/${encodeURIComponent(userEmail)}`,
  );
  return {
    empty: suggestions.length === 0,
    content: (
      <ul className="list-group list-group-flush">
        {suggestions.map((suggestion) => (
          <li className="list-group-item" key={suggestion.title}>
            {suggestion.title}: {suggestion.reason}
          </li>
        ))}
      </ul>
    ),
  };
}

export default function Workouts() {
  return (
    <CapabilityCard
      title="Workout suggestions"
      description="Recommend workouts from activity patterns."
      emptyMessage="No workout suggestions available."
      loadContent={loadWorkouts}
    />
  );
}
