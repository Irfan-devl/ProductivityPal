import type { TaskStats } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Plus, BarChart, Clock } from "lucide-react";

interface CompletionHubProps {
  stats?: TaskStats;
  onAddTask: () => void;
}

export default function CompletionHub({ stats, onAddTask }: CompletionHubProps) {
  const completionPercentage = stats?.completionPercentage || 0;
  const strokeDasharray = 377; // 2 * π * r where r=60
  const strokeDashoffset = strokeDasharray - (strokeDasharray * completionPercentage) / 100;

  return (
    <div>
      <div className="bg-dark-secondary rounded-xl p-6 border border-gray-800 completion-hub">
        <h3 className="text-xl font-bold mb-6 text-center">Completion Hub</h3>
        <div className="flex justify-center mb-6">
          <div className="relative w-40 h-40">
            <svg className="w-40 h-40 progress-ring" viewBox="0 0 144 144">
              <circle 
                cx="72" 
                cy="72" 
                r="60" 
                stroke="rgba(255,255,255,0.1)" 
                strokeWidth="8" 
                fill="none"
              />
              <circle 
                cx="72" 
                cy="72" 
                r="60" 
                stroke="url(#progressGradient)" 
                strokeWidth="8" 
                fill="none" 
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                className="transition-all duration-1000 ease-out"
                data-testid="progress-circle"
              />
              <defs>
                <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{stopColor:"var(--electric-blue)"}}/>
                  <stop offset="50%" style={{stopColor:"var(--deep-purple)"}}/>
                  <stop offset="100%" style={{stopColor:"var(--vibrant-green)"}}/>
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center flex-col">
              <span className="text-3xl font-bold text-electric-blue" data-testid="completion-percentage">
                {completionPercentage}%
              </span>
              <span className="text-sm text-gray-400">Complete</span>
            </div>
          </div>
        </div>
        <div className="text-center">
          <p className="text-gray-400">Daily Mission Progress</p>
          <p className="text-lg font-semibold mt-2" data-testid="completion-stats">
            {stats?.completed || 0} of {stats?.total || 0} tasks completed
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 bg-dark-secondary rounded-xl p-6 border border-gray-800">
        <h4 className="text-lg font-semibold mb-4">Quick Actions</h4>
        <div className="space-y-3">
          <Button
            onClick={onAddTask}
            variant="outline"
            className="w-full bg-vibrant-green/20 hover:bg-vibrant-green/30 border-vibrant-green/50 text-vibrant-green justify-start"
            data-testid="button-add-daily-task"
          >
            <Plus className="mr-3 h-4 w-4" />
            Add Daily Task
          </Button>
          
          <Button
            variant="outline"
            className="w-full bg-deep-purple/20 hover:bg-deep-purple/30 border-deep-purple/50 text-deep-purple justify-start"
            data-testid="button-view-analytics"
          >
            <BarChart className="mr-3 h-4 w-4" />
            View Analytics
          </Button>
          
          <Button
            variant="outline"
            className="w-full bg-electric-blue/20 hover:bg-electric-blue/30 border-electric-blue/50 text-electric-blue justify-start"
            data-testid="button-schedule-task"
          >
            <Clock className="mr-3 h-4 w-4" />
            Schedule Task
          </Button>
        </div>
      </div>
    </div>
  );
}
