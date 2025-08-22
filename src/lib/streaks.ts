import { differenceInCalendarDays, subDays, format, parseISO } from 'date-fns';

type TrackingLog = { [date: string]: boolean };

export const calculateCurrentStreak = (tracking: TrackingLog): number => {
  let streak = 0;
  let currentDate = new Date();
  
  // Check if today is completed
  if (tracking[format(currentDate, 'yyyy-MM-dd')]) {
    streak = 1;
  } else {
    // If today is not completed, check if yesterday was. If so, streak is from yesterday.
    currentDate = subDays(currentDate, 1);
    if (!tracking[format(currentDate, 'yyyy-MM-dd')]) {
      return 0; // Not today, not yesterday, so current streak is 0
    }
  }

  // If we have a streak starting today or yesterday, count backwards
  let dayToCheck = subDays(currentDate, 1);
  while (tracking[format(dayToCheck, 'yyyy-MM-dd')]) {
    streak++;
    dayToCheck = subDays(dayToCheck, 1);
  }

  return streak;
};

export const calculateLongestStreak = (tracking: TrackingLog): number => {
  if (!tracking || Object.keys(tracking).length === 0) {
    return 0;
  }

  const dates = Object.keys(tracking)
    .filter((date) => tracking[date])
    .map(parseISO)
    .sort((a, b) => a.getTime() - b.getTime());

  if (dates.length === 0) {
    return 0;
  }
  
  let longestStreak = 1;
  let currentStreak = 1;

  for (let i = 1; i < dates.length; i++) {
    if (differenceInCalendarDays(dates[i], dates[i - 1]) === 1) {
      currentStreak++;
    } else {
      longestStreak = Math.max(longestStreak, currentStreak);
      currentStreak = 1;
    }
  }

  return Math.max(longestStreak, currentStreak);
};
