import { TASK_CATEGORIES } from "@/lib/types";

interface SidebarProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function Sidebar({ activeCategory, onCategoryChange }: SidebarProps) {
  return (
    <aside className="w-64 bg-dark-secondary border-r border-gray-800 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-800">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-electric-blue to-vibrant-green bg-clip-text text-transparent">
          My PA
        </h1>
        <p className="text-sm text-gray-400 mt-1">Personal Assistant</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          <li>
            <button
              onClick={() => onCategoryChange("daily")}
              className={`w-full flex items-center p-3 rounded-lg transition-colors text-left ${
                activeCategory === "daily"
                  ? "bg-electric-blue/20 text-electric-blue border border-electric-blue/30"
                  : "hover:bg-gray-800"
              }`}
              data-testid="nav-control-center"
            >
              <i className="fas fa-home mr-3"></i>
              Control Center
            </button>
          </li>
          
          {TASK_CATEGORIES.map((category) => (
            <li key={category.key}>
              <button
                onClick={() => onCategoryChange(category.key)}
                className={`w-full flex items-center p-3 rounded-lg transition-colors text-left ${
                  activeCategory === category.key && category.key !== "daily"
                    ? `bg-${category.color}/20 text-${category.color} border border-${category.color}/30`
                    : "hover:bg-gray-800"
                }`}
                data-testid={`nav-${category.key}`}
              >
                <i className={`${category.icon} mr-3 text-${category.color}`}></i>
                {category.name}
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-8 pt-4 border-t border-gray-800">
          <ul className="space-y-2">
            <li>
              <button className="w-full flex items-center p-3 rounded-lg hover:bg-gray-800 transition-colors text-left" data-testid="nav-analytics">
                <i className="fas fa-chart-line mr-3 text-electric-blue"></i>
                Analytics
              </button>
            </li>
            <li>
              <button className="w-full flex items-center p-3 rounded-lg hover:bg-gray-800 transition-colors text-left" data-testid="nav-achievements">
                <i className="fas fa-medal mr-3 text-vibrant-green"></i>
                Achievements
              </button>
            </li>
            <li>
              <button className="w-full flex items-center p-3 rounded-lg hover:bg-gray-800 transition-colors text-left" data-testid="nav-team">
                <i className="fas fa-users mr-3 text-deep-purple"></i>
                Team
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-gradient-to-r from-electric-blue to-vibrant-green rounded-full flex items-center justify-center">
            <i className="fas fa-user text-white"></i>
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium" data-testid="user-name">Alex Johnson</p>
            <p className="text-xs text-gray-400">Productivity Pro</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
