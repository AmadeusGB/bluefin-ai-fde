import activities from './activity-data.json';

// The activity list, detail route and public discovery files must agree.
export const publicActivities = activities
  .filter((activity) => activity.publish && !activity.is_demo)
  .map((activity) =>
    activity.id === 'salon-0919'
      ? { ...activity, updated_at: '2026-12-13' }
      : activity,
  );
