'use client';

import { useState } from 'react';
import { format } from 'date-fns';
import { Calendar, HelpCircle, Loader2, Sparkles, Trash2 } from 'lucide-react';
import type { Habit, TrackingData } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { personalizedHabitTips } from '@/ai/flows/personalized-habit-tips';
import { Input } from './ui/input';

type HabitItemCardProps = {
  habit: Habit;
  trackingData: TrackingData;
  currentStreak: number;
  longestStreak: number;
  onToggleDay: (habitId: string, date: string) => void;
  onOpenCalendar: (habit: Habit) => void;
  onDeleteHabit: (habitId: string) => void;
};

export function HabitItemCard({
  habit,
  trackingData,
  currentStreak,
  longestStreak,
  onToggleDay,
  onOpenCalendar,
  onDeleteHabit
}: HabitItemCardProps) {
  const today = format(new Date(), 'yyyy-MM-dd');
  const isCompletedToday = !!trackingData[habit.id]?.[today];

  const [tip, setTip] = useState('');
  const [isLoadingTip, setIsLoadingTip] = useState(false);
  const [error, setError] = useState('');

  const handleGetTip = async () => {
    setIsLoadingTip(true);
    setTip('');
    setError('');

    const history = trackingData[habit.id] || {};
    const historyString =
      Object.entries(history)
        .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
        .map(
          ([date, completed]) => `${date}: ${completed ? 'Completed' : 'Missed'}`
        )
        .join('; ') || 'No tracking history yet.';

    try {
      const result = await personalizedHabitTips({
        habitName: habit.name,
        trackingHistory: historyString,
      });
      setTip(result.tip);
    } catch (e) {
      setError('Could not get a tip at this time. Please try again later.');
      console.error(e);
    } finally {
      setIsLoadingTip(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle>{habit.name}</CardTitle>
                {habit.description && (
                <CardDescription className="mt-1">{habit.description}</CardDescription>
                )}
            </div>
            <div className="flex items-center space-x-2">
                <Label htmlFor={`switch-${habit.id}`} className="text-sm font-medium">
                    Done Today?
                </Label>
                <Switch
                    id={`switch-${habit.id}`}
                    checked={isCompletedToday}
                    onCheckedChange={() => onToggleDay(habit.id, today)}
                    aria-label={`Mark ${habit.name} as completed for today`}
                />
            </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-around text-center">
          <div>
            <p className="text-2xl font-bold">{currentStreak}</p>
            <p className="text-sm text-muted-foreground">Current Streak</p>
          </div>
          <div>
            <p className="text-2xl font-bold">{longestStreak}</p>
            <p className="text-sm text-muted-foreground">Longest Streak</p>
          </div>
        </div>
        <Separator />
        <div className="space-y-2">
          <Label className="flex items-center gap-2">
            Personalized Insights
             <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <HelpCircle className="h-4 w-4 text-muted-foreground cursor-pointer" />
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Get AI-powered tips based on your progress.</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
          </Label>
          <Button variant="outline" size="sm" onClick={handleGetTip} disabled={isLoadingTip}>
            {isLoadingTip ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
                <Sparkles className="mr-2 h-4 w-4" />
            )}
            Generate Tip
          </Button>
          {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
          {tip && (
            <Alert>
              <Sparkles className="h-4 w-4" />
              <AlertTitle>Your Tip!</AlertTitle>
              <AlertDescription>{tip}</AlertDescription>
            </Alert>
          )}
        </div>
        <Separator />
         <div className="space-y-2">
            <Label htmlFor={`reminder-${habit.id}`} className="text-sm font-medium">Gentle Reminder</Label>
            <div className="flex items-center gap-2">
                <Input type="time" id={`reminder-${habit.id}`} className="w-40" />
                <Button variant="secondary" size="sm">Set</Button>
            </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="ghost" onClick={() => onDeleteHabit(habit.id)} size="icon" aria-label="Delete habit">
            <Trash2 className="h-4 w-4 text-destructive" />
        </Button>
        <Button variant="secondary" onClick={() => onOpenCalendar(habit)}>
          <Calendar className="mr-2 h-4 w-4" />
          View Calendar
        </Button>
      </CardFooter>
    </Card>
  );
}
