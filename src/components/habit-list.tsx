'use client';

import { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import { useHabits } from '@/hooks/use-habits';
import { calculateCurrentStreak, calculateLongestStreak } from '@/lib/streaks';
import type { Habit } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { AddHabitDialog } from '@/components/add-habit-dialog';
import { HabitItemCard } from '@/components/habit-item-card';
import { HabitCalendarView } from '@/components/habit-calendar-view';
import Image from 'next/image';

export function HabitList() {
  const { habits, trackingData, addHabit, deleteHabit, toggleDay } =
    useHabits();
  const [isAddDialogOpen, setAddDialogOpen] = useState(false);
  const [selectedHabit, setSelectedHabit] = useState<Habit | null>(null);
  const [isCalendarOpen, setCalendarOpen] = useState(false);

  const handleOpenCalendar = (habit: Habit) => {
    setSelectedHabit(habit);
    setCalendarOpen(true);
  };

  const handleAddHabit = (values: { name: string; description?: string }) => {
    addHabit(values.name, values.description);
  };

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold font-headline">Your Habits</h2>
        <Button onClick={() => setAddDialogOpen(true)}>
          <PlusCircle className="mr-2 h-4 w-4" />
          New Habit
        </Button>
      </div>

      {habits.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {habits.map((habit) => (
            <HabitItemCard
              key={habit.id}
              habit={habit}
              trackingData={trackingData}
              currentStreak={calculateCurrentStreak(trackingData[habit.id] || {})}
              longestStreak={calculateLongestStreak(
                trackingData[habit.id] || {}
              )}
              onToggleDay={toggleDay}
              onOpenCalendar={handleOpenCalendar}
              onDeleteHabit={deleteHabit}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <Image
            src="https://placehold.co/300x200.png"
            alt="An empty garden plot"
            width={300}
            height={200}
            data-ai-hint="empty garden"
            className="mx-auto mb-4 rounded-lg"
          />
          <h3 className="text-xl font-semibold">
            Your garden of habits is empty.
          </h3>
          <p className="text-muted-foreground mt-2 mb-4">
            Plant a new seed by creating your first habit.
          </p>
          <Button onClick={() => setAddDialogOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Create a Habit
          </Button>
        </div>
      )}
      <AddHabitDialog
        open={isAddDialogOpen}
        onOpenChange={setAddDialogOpen}
        onAddHabit={handleAddHabit}
      />
      <HabitCalendarView
        habit={selectedHabit}
        trackingData={trackingData}
        open={isCalendarOpen}
        onOpenChange={setCalendarOpen}
      />
    </>
  );
}
