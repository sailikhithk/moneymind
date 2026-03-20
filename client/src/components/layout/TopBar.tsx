import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";
import { Search, Sun, Moon, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/ThemeProvider";
import { concepts } from "@/data/concepts";
import { cn } from "@/lib/utils";

interface TopBarProps {
  onMobileMenuToggle: () => void;
}

export function TopBar({ onMobileMenuToggle }: TopBarProps) {
  const { theme, toggleTheme } = useTheme();
  const [location, navigate] = useLocation();
  const [query, setQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const filteredConcepts = query.trim().length > 1
    ? concepts
        .filter(
          (c) =>
            c.title.toLowerCase().includes(query.toLowerCase()) ||
            c.tags.some((t) => t.toLowerCase().includes(query.toLowerCase())) ||
            c.oneLiner.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, 8)
    : [];

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(e.target as Node)
      ) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search/${encodeURIComponent(query.trim())}`);
      setShowDropdown(false);
      setQuery("");
    }
  };

  const handleConceptSelect = (conceptId: string) => {
    navigate(`/concept/${conceptId}`);
    setShowDropdown(false);
    setQuery("");
  };

  const difficultyColors: Record<string, string> = {
    beginner: "text-emerald-400",
    intermediate: "text-yellow-400",
    advanced: "text-red-400",
  };

  return (
    <header className="flex items-center gap-3 px-4 py-3 border-b border-white/5 bg-background/60 backdrop-blur-sm sticky top-0 z-40">
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden shrink-0"
        onClick={onMobileMenuToggle}
        data-testid="button-mobile-menu"
      >
        <Menu className="w-5 h-5" />
      </Button>

      {/* Search */}
      <div className="relative flex-1 max-w-xl">
        <form onSubmit={handleSearch}>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <input
              ref={inputRef}
              data-testid="input-search"
              type="search"
              placeholder="Search any financial concept..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowDropdown(e.target.value.trim().length > 1);
              }}
              onFocus={() => {
                if (query.trim().length > 1) setShowDropdown(true);
              }}
              className={cn(
                "glass-input w-full pl-9 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground",
                "focus:outline-none transition-all duration-200"
              )}
            />
          </div>
        </form>

        {/* Dropdown */}
        {showDropdown && filteredConcepts.length > 0 && (
          <div
            ref={dropdownRef}
            className="absolute top-full mt-1 left-0 right-0 glass-card border border-white/10 z-50 overflow-hidden"
          >
            {filteredConcepts.map((concept) => (
              <button
                key={concept.id}
                data-testid={`search-result-${concept.id}`}
                onClick={() => handleConceptSelect(concept.id)}
                className="w-full flex items-start gap-3 px-4 py-3 hover:bg-white/5 text-left border-b border-white/5 last:border-b-0 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-foreground truncate">
                    {concept.title}
                  </div>
                  <div className="text-xs text-muted-foreground truncate mt-0.5">
                    {concept.oneLiner}
                  </div>
                </div>
                <span
                  className={cn(
                    "text-[10px] font-medium shrink-0 capitalize",
                    difficultyColors[concept.difficulty]
                  )}
                >
                  {concept.difficulty}
                </span>
              </button>
            ))}
            {query.trim().length > 1 && (
              <button
                onClick={handleSearch as unknown as React.MouseEventHandler}
                className="w-full px-4 py-2 text-xs text-primary hover:bg-white/5 text-left border-t border-white/5"
                data-testid="search-all-results"
              >
                See all results for "{query}"
              </button>
            )}
          </div>
        )}
      </div>

      {/* Theme toggle */}
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleTheme}
        data-testid="button-theme-toggle"
        className="shrink-0"
        title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      >
        {theme === "dark" ? (
          <Sun className="w-4 h-4" />
        ) : (
          <Moon className="w-4 h-4" />
        )}
      </Button>
    </header>
  );
}
