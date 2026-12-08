import { CapabilityCard } from './CapabilityCard.js';

import { getJson } from '../api/client.js';

type Activity = { _id?: string; type: string; minutes: number; points: number };

async function loadActivities() {
  const { activities } = await getJson<{ activities: Activity[] }>('/api/activities');
  return {
    empty: activities.length === 0,
    content: (
      <ul className="list-group list-group-flush">
        {activities.map((activity, index) => (
          <li className="list-group-item" key={activity._id ?? `${activity.type}-${index}`}>
            {activity.type}: {activity.minutes} minutes, {activity.points} points
          </li>
        ))}
      </ul>
    ),
  };
}

export default function Activities() {
  return (
    <CapabilityCard
      title="Activities"
      description="Track student activity minutes and points."
      emptyMessage="No activities yet."
      loadContent={loadActivities}
    />
  );
}
