import { useMemo } from 'react';
import type { HabitCompletion } from '../types';
import { getDateString, getLast90Days, getWeekStart, getDayOfWeek } from '../lib/utils';

export interface AnalyticsData {
  // Streak data
  currentStreak: number;
  longestStreak: number;

  // Completion data
  totalCompletions: number;
  completionsThisMonth: number;
  completionsThisWeek: number;
  consistencyPercentage: number;

  // Heatmap data
  heatmapData: {
    date: string;
    completions: number;
    intensity: number; // 0-4
  }[];

  // Weekly breakdown
  weeklyData: {
    day: string;
    date: string;
    completions: number;
    target: number;
    percentage: number;
  }[];

  // Stats
  averageCompletionsPerDay: number;
  bestDay: string;
  bestDayCount: number;
}

export function useAnalytics(
  completions: Record<string, HabitCompletion[]>,
  habitsCount: number
) {
  return useMemo(() => {
    const allCompletions = Object.values(completions)
      .flat()
      .sort((a, b) => a.date.localeCompare(b.date));

    // Calculate current streak
    let currentStreak = 0;
    const today = getDateString();
    let checkDate = new Date(today + 'T00:00:00');

    for (let i = 0; i < 365; i++) {
      const dateStr = getDateString(checkDate);
      const hasCompletion = allCompletions.some((c) => c.date === dateStr);

      if (hasCompletion) {
        currentStreak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }

    // Calculate longest streak
    let longestStreak = 1;
    let tempStreak = 1;
    for (let i = 1; i < allCompletions.length; i++) {
      const prev = new Date(allCompletions[i - 1].date + 'T00:00:00');
      const curr = new Date(allCompletions[i].date + 'T00:00:00');
      const dayDiff = (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24);

      if (dayDiff === 1) {
        tempStreak++;
        longestStreak = Math.max(longestStreak, tempStreak);
      } else {
        tempStreak = 1;
      }
    }

    if (allCompletions.length === 0) {
      longestStreak = 0;
    }

    // Get last 90 days
    const last90Days = getLast90Days();

    // Calculate max completions in a day for heatmap intensity
    const completionCounts = last90Days.map(
      (date) => Object.values(completions).filter((comps) => comps.some((c) => c.date === date))
        .length
    );
    const maxCompletionsInDay = Math.max(...completionCounts, 1);

    // Heatmap data
    const heatmapData = last90Days.map((date) => {
      const dayCompletions = Object.values(completions).filter((comps) =>
        comps.some((c) => c.date === date)
      ).length;
      const intensity = Math.min(4, Math.ceil((dayCompletions / maxCompletionsInDay) * 4));

      return {
        date,
        completions: dayCompletions,
        intensity,
      };
    });

    // This week data
    const weekStart = getWeekStart();
    const weekData = [];
    const daysOfWeek = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'];

    for (let i = 0; i < 7; i++) {
      const date = new Date(weekStart + 'T00:00:00');
      date.setDate(date.getDate() + i);
      const dateStr = getDateString(date);
      const dayOfWeekNum = getDayOfWeek(dateStr);

      const dayCompletions = Object.values(completions).filter((comps) =>
        comps.some((c) => c.date === dateStr)
      ).length;

      weekData.push({
        day: daysOfWeek[dayOfWeekNum],
        date: dateStr,
        completions: dayCompletions,
        target: habitsCount,
        percentage: habitsCount > 0 ? (dayCompletions / habitsCount) * 100 : 0,
      });
    }

    // Calculate monthly completions
    const now = new Date();
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthStart = getDateString(firstDayOfMonth);

    const completionsThisMonth = allCompletions.filter((c) => c.date >= monthStart).length;

    const weekStart2 = getWeekStart();
    const completionsThisWeek = allCompletions.filter((c) => c.date >= weekStart2).length;

    // Consistency percentage
    const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const consistencyPercentage =
      daysInMonth > 0 ? (completionsThisMonth / (daysInMonth * habitsCount)) * 100 : 0;

    // Find best day
    let bestDay = '';
    let bestDayCount = 0;
    weekData.forEach((day) => {
      if (day.completions > bestDayCount) {
        bestDayCount = day.completions;
        bestDay = day.day;
      }
    });

    // Average completions per day
    const daysWithData = heatmapData.filter((d) => d.completions > 0).length;
    const averageCompletionsPerDay =
      daysWithData > 0 ? (allCompletions.length / daysWithData).toFixed(1) : '0';

    const totalCompletions = allCompletions.length;

    return {
      currentStreak: Math.max(0, currentStreak),
      longestStreak: Math.max(0, longestStreak),
      totalCompletions,
      completionsThisMonth,
      completionsThisWeek,
      consistencyPercentage: Math.min(100, Math.round(consistencyPercentage)),
      heatmapData,
      weeklyData: weekData,
      averageCompletionsPerDay: parseFloat(averageCompletionsPerDay as string),
      bestDay,
      bestDayCount,
    } as AnalyticsData;
  }, [completions, habitsCount]);
}
