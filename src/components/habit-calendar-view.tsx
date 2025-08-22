'use client';

import { parseISO } from 'date-fns';
import { Calendar } from '@/components/ui/calendar';
import type { Habit, TrackingData } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

type HabitCalendarViewProps = {
  habit: Habit | null;
  trackingData: TrackingData;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function HabitCalendarView({
  habit,
  trackingData,
  open,
  onOpenChange,
}: HabitCalendarViewProps) {
  if (!habit) return null;

  const completedDays = Object.keys(
    trackingData[habit.id] || {}
  ).filter((date) => trackingData[habit.id][date]).map(parseISO);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{habit.name}</DialogTitle>
          <DialogDescription>Your progress calendar. Keep up the great work!</DialogDescription>
        </DialogHeader>
        <div className="flex justify-center">
            <Calendar
                mode="multiple"
                selected={completedDays}
                defaultMonth={new Date()}
                classNames={{
                    day_selected: "bg-primary text-primary-foreground hover:bg-primary/90 focus:bg-primary/90",
                }}
            />
        </div>
      </DialogContent>
    </Dialog>
  );
}
