export type Habit = {
  id: string;
  name: string;
  description?: string;
};

export type TrackingData = {
  [habitId: string]: {
    [date: string]: boolean; // date is in 'yyyy-MM-dd' format
  };
};
