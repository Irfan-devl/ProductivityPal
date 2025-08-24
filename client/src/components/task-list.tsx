import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Task } from "@shared/schema";
import { TASK_CATEGORIES, PRIORITY_LEVELS } from "@/lib/types";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Edit, Trash2 } from "lucide-react";
import { format } from "date-fns";

interface TaskListProps {
  tasks: Task[];
  isLoading: boolean;
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function TaskList({ tasks, isLoading, activeCategory, onCategoryChange }: TaskListProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const updateTaskMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<Task> }) => {
      const response = await apiRequest("PATCH", `/api/tasks/${id}`, updates);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      queryClient.invalidateQueries({ queryKey: ["/api/tasks/stats"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update task",
        variant: "destructive",
      });
    },
  });

  const deleteTaskMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/tasks/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      queryClient.invalidateQueries({ queryKey: ["/api/tasks/stats"] });
      toast({
        title: "Success",
        description: "Task deleted successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete task",
        variant: "destructive",
      });
    },
  });

  const handleToggleComplete = (task: Task) => {
    updateTaskMutation.mutate({
      id: task.id,
      updates: { completed: !task.completed },
    });
  };

  const handleDeleteTask = (id: string) => {
    deleteTaskMutation.mutate(id);
  };

  const getPriorityColor = (priority: string) => {
    const priorityConfig = PRIORITY_LEVELS.find(p => p.value === priority);
    return priorityConfig?.color || "gray-400";
  };

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-dark-secondary rounded-lg p-4 border border-gray-800 animate-pulse">
            <div className="h-4 bg-gray-700 rounded w-3/4 mb-2"></div>
            <div className="h-3 bg-gray-700 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-4">
          {activeCategory === "daily" ? "Today's Mission" : 
           TASK_CATEGORIES.find(c => c.key === activeCategory)?.name || "Tasks"}
        </h3>

        {/* Category Tabs */}
        <div className="mb-6">
          <div className="flex space-x-1 bg-dark-tertiary rounded-lg p-1">
            <button
              onClick={() => onCategoryChange("daily")}
              className={`px-4 py-2 rounded-md font-medium transition-colors ${
                activeCategory === "daily"
                  ? "bg-electric-blue text-white"
                  : "text-gray-400 hover:text-white"
              }`}
              data-testid="tab-daily"
            >
              Daily
            </button>
            {TASK_CATEGORIES.slice(1).map((category) => (
              <button
                key={category.key}
                onClick={() => onCategoryChange(category.key)}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  activeCategory === category.key
                    ? "bg-electric-blue text-white"
                    : "text-gray-400 hover:text-white"
                }`}
                data-testid={`tab-${category.key}`}
              >
                {category.key.charAt(0).toUpperCase() + category.key.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Task List */}
        <div className="space-y-3">
          {tasks.length === 0 ? (
            <div className="text-center py-8 text-gray-400" data-testid="empty-tasks">
              No tasks found. Create your first task to get started!
            </div>
          ) : (
            tasks.map((task) => (
              <div
                key={task.id}
                className={`task-item bg-dark-secondary rounded-lg p-4 border border-gray-800 transition-all duration-300 cursor-pointer ${
                  task.completed ? "opacity-75" : ""
                }`}
                data-testid={`task-item-${task.id}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Checkbox
                      checked={task.completed}
                      onCheckedChange={() => handleToggleComplete(task)}
                      className="w-5 h-5 border-2 border-vibrant-green data-[state=checked]:bg-vibrant-green data-[state=checked]:border-vibrant-green"
                      data-testid={`checkbox-${task.id}`}
                    />
                    <div className="ml-4">
                      <h4 className={`font-medium ${task.completed ? "line-through" : ""}`}>
                        {task.title}
                      </h4>
                      <div className="flex items-center space-x-2 text-sm text-gray-400">
                        <span className={`text-${getPriorityColor(task.priority)}`}>
                          {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} priority
                        </span>
                        {task.dueDate && (
                          <>
                            <span>•</span>
                            <span>Due {format(new Date(task.dueDate), "MMM d, h:mm a")}</span>
                          </>
                        )}
                        {task.completed && task.completedAt && (
                          <>
                            <span>•</span>
                            <span>Completed {format(new Date(task.completedAt), "h:mm a")}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs rounded ${
                      task.completed 
                        ? "bg-vibrant-green/20 text-vibrant-green"
                        : task.priority === "high"
                        ? "bg-red-500/20 text-red-400"
                        : task.priority === "medium"
                        ? "bg-yellow-500/20 text-yellow-400"
                        : "bg-gray-500/20 text-gray-400"
                    }`}>
                      {task.completed ? "Done" : task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                    </span>
                    
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-gray-400 hover:text-white h-8 w-8"
                      data-testid={`button-edit-${task.id}`}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteTask(task.id)}
                      className="text-gray-400 hover:text-red-400 h-8 w-8"
                      data-testid={`button-delete-${task.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                
                {task.description && (
                  <p className="mt-2 text-sm text-gray-400 ml-9">{task.description}</p>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
