import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Task } from "@shared/schema";
import type { TaskStats } from "@/lib/types";
import Sidebar from "@/components/sidebar";
import TaskModal from "@/components/task-modal";
import CompletionHub from "@/components/completion-hub";
import TaskList from "@/components/task-list";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";

export default function Dashboard() {
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("daily");

  const { data: tasks = [], isLoading } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  const { data: stats } = useQuery<TaskStats>({
    queryKey: ["/api/tasks/stats"],
  });

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         task.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "daily" ? true : task.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const dailyTasks = tasks.filter(task => task.category === "daily");
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  return (
    <div className="min-h-screen bg-dark-primary text-white font-inter">
      <div className="flex">
        <Sidebar activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
        
        <main className="flex-1 overflow-hidden">
          {/* Header */}
          <header className="bg-dark-secondary border-b border-gray-800 p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold" data-testid="page-title">Control Center</h2>
                <p className="text-gray-400" data-testid="current-date">{currentDate}</p>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Input
                    type="text"
                    placeholder="Search tasks..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-dark-primary border-gray-700 pl-10 pr-4 py-2 w-80 focus:border-electric-blue"
                    data-testid="input-search"
                  />
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                </div>
                <Button
                  onClick={() => setIsTaskModalOpen(true)}
                  className="bg-electric-blue hover:bg-electric-blue/80 text-white"
                  data-testid="button-new-task"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  New Task
                </Button>
              </div>
            </div>
          </header>

          {/* Dashboard Content */}
          <div className="p-6 h-full overflow-y-auto">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-dark-secondary rounded-xl p-6 border border-gray-800 hover:border-vibrant-green/50 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Tasks Today</p>
                    <p className="text-2xl font-bold text-vibrant-green" data-testid="stats-tasks-today">
                      {dailyTasks.length}
                    </p>
                  </div>
                  <i className="fas fa-calendar-day text-vibrant-green text-xl"></i>
                </div>
              </div>
              
              <div className="bg-dark-secondary rounded-xl p-6 border border-gray-800 hover:border-electric-blue/50 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Completed</p>
                    <p className="text-2xl font-bold text-electric-blue" data-testid="stats-completed">
                      {stats?.completed || 0}
                    </p>
                  </div>
                  <i className="fas fa-check-circle text-electric-blue text-xl"></i>
                </div>
              </div>
              
              <div className="bg-dark-secondary rounded-xl p-6 border border-gray-800 hover:border-deep-purple/50 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Progress</p>
                    <p className="text-2xl font-bold text-deep-purple" data-testid="stats-progress">
                      {stats?.completionPercentage || 0}%
                    </p>
                  </div>
                  <i className="fas fa-chart-line text-deep-purple text-xl"></i>
                </div>
              </div>
              
              <div className="bg-dark-secondary rounded-xl p-6 border border-gray-800 hover:border-yellow-400/50 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Remaining</p>
                    <p className="text-2xl font-bold text-yellow-400" data-testid="stats-remaining">
                      {stats?.remaining || 0}
                    </p>
                  </div>
                  <i className="fas fa-clock text-yellow-400 text-xl"></i>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Completion Hub */}
              <div className="lg:col-span-1">
                <CompletionHub 
                  stats={stats} 
                  onAddTask={() => setIsTaskModalOpen(true)}
                />
              </div>

              {/* Task Categories */}
              <div className="lg:col-span-2">
                <TaskList
                  tasks={filteredTasks}
                  isLoading={isLoading}
                  activeCategory={activeCategory}
                  onCategoryChange={setActiveCategory}
                />
              </div>
            </div>
          </div>
        </main>
      </div>

      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
      />
    </div>
  );
}
