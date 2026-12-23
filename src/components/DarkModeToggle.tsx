import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

const DarkModeToggle = () => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    // Default to dark mode so the neon fading dot matrix aesthetic shines immediately
    const shouldBeDark = savedTheme !== "light";

    setIsDark(shouldBeDark);
    document.documentElement.classList.toggle("dark", shouldBeDark);
  }, []);

  const toggleDarkMode = () => {
    const nextDark = !isDark;
    document.documentElement.classList.toggle("dark", nextDark);
    localStorage.setItem("theme", nextDark ? "dark" : "light");
    setIsDark(nextDark);
  };

  return (
    <button
      onClick={toggleDarkMode}
      className="relative p-2 rounded-full border border-border/80 bg-card/60 hover:border-neon-red/50 hover:shadow-glow-sm transition-all duration-300 backdrop-blur-md"
      aria-label="Toggle dark mode"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-neon-red transition-transform duration-300 hover:rotate-45" />
      ) : (
        <Moon className="h-4 w-4 text-neon-crimson transition-transform duration-300 hover:-rotate-12" />
      )}
    </button>
  );
};

export default DarkModeToggle;
