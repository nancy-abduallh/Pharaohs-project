import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type Theme = "light" | "dark";

type AppContextValue = {
  theme: Theme;
  toggleTheme: () => void;
  hallsDrawerOpen: boolean;
  setHallsDrawerOpen: (open: boolean) => void;
  activeAudioId: string | null;
  setActiveAudioId: (id: string | null) => void;
  lastRoomId: string;
  setLastRoomId: (id: string) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

const THEME_STORAGE_KEY = "pharaohs-theme";
const LAST_ROOM_STORAGE_KEY = "pharaohs-last-room";

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [hallsDrawerOpen, setHallsDrawerOpen] = useState(false);
  const [activeAudioId, setActiveAudioId] = useState<string | null>(null);
  const [lastRoomId, setLastRoomIdState] = useState<string>("tutankhamun");

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
    try {
      const savedRoom = window.localStorage.getItem(LAST_ROOM_STORAGE_KEY);
      if (savedRoom) setLastRoomIdState(savedRoom);
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // ignore storage errors
      }
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) {
        meta.setAttribute("content", next === "dark" ? "#1f1b16" : "#f7f1e6");
      }
      return next;
    });
  }, []);

  const setLastRoomId = useCallback((id: string) => {
    setLastRoomIdState(id);
    try {
      window.localStorage.setItem(LAST_ROOM_STORAGE_KEY, id);
    } catch {
      // ignore storage errors
    }
  }, []);

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        hallsDrawerOpen,
        setHallsDrawerOpen,
        activeAudioId,
        setActiveAudioId,
        lastRoomId,
        setLastRoomId,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppState must be used within AppStateProvider");
  }
  return ctx;
}
