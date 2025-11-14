import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { Switch } from "./ui/switch";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex items-center space-x-2">
      <Sun className={`h-4 w-4 transition-opacity ${theme === "dark" ? "opacity-0 pointer-events-none" : "text-primary opacity-100"}`} />
      <Switch
        checked={theme === "dark"}
        onCheckedChange={toggleTheme}
        className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
      />
      <Moon className={`h-4 w-4 transition-opacity ${theme === "light" ? "opacity-0 pointer-events-none" : "text-primary opacity-100"}`} />
    </div>
  );
}
