export interface TaskStats {
  completed: number;
  total: number;
  completionPercentage: number;
  remaining: number;
}

export interface CategoryConfig {
  name: string;
  key: string;
  icon: string;
  color: string;
}

export const TASK_CATEGORIES: CategoryConfig[] = [
  { name: "Daily Missions", key: "daily", icon: "fas fa-calendar-day", color: "vibrant-green" },
  { name: "Weekly Objectives", key: "weekly", icon: "fas fa-calendar-week", color: "deep-purple" },
  { name: "Monthly Sprints", key: "monthly", icon: "fas fa-calendar-alt", color: "electric-blue" },
  { name: "Yearly Quests", key: "yearly", icon: "fas fa-trophy", color: "yellow-400" },
  { name: "Common Tasks", key: "common", icon: "fas fa-repeat", color: "gray-400" },
];

export const PRIORITY_LEVELS = [
  { value: "low", label: "Low", color: "gray-400" },
  { value: "medium", label: "Medium", color: "yellow-400" },
  { value: "high", label: "High", color: "red-400" },
] as const;

export type Priority = typeof PRIORITY_LEVELS[number]["value"];
export type Category = typeof TASK_CATEGORIES[number]["key"];
