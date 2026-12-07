import { useCallback, useEffect, useRef, useState } from "react";
import { kv_storage } from "@/service/model";
import { Palette, DARK_COLORS } from "@/styles";
import { Scheme, ThemeMode } from "@/components/theme/color";

export interface SavedTheme {
   id: string;
   name: string;
   colors: Palette;
   mode: ThemeMode;
   scheme: Scheme;
}
export interface ThemeState {
   colors: Palette;
   mode: ThemeMode;
   scheme: Scheme;
}
export interface ThemePatch {
   colors?: Partial<Palette>;
   mode?: ThemeMode;
   scheme?: Scheme;
}
const THEME_KEY = "theme:v2";
const SAVED_KEY = "savedThemes";
const INITIAL: ThemeState = {
   colors: DARK_COLORS,
   mode: "dark",
   scheme: "mono",
};

export function useTheme() {
   const [state, setState] = useState<ThemeState>(INITIAL);
   const [savedThemes, setSavedThemes] = useState<SavedTheme[]>([]);
   const [initialized, setInitialized] = useState(false);
   const stateRef = useRef(state);
   const savedRef = useRef(savedThemes);
   stateRef.current = state;
   savedRef.current = savedThemes;
   useEffect(() => {
      function load() {
         try {
            const rawTheme = kv_storage.getItemSync(THEME_KEY);
            const rawSaved = kv_storage.getItemSync(SAVED_KEY);
            if (rawTheme) {
               const parsed = JSON.parse(rawTheme) as Partial<ThemeState>;
               setState({
                  colors: { ...DARK_COLORS, ...parsed.colors },
                  mode: parsed.mode ?? INITIAL.mode,
                  scheme: parsed.scheme ?? INITIAL.scheme,
               });
            }
            if (rawSaved) {
               setSavedThemes(JSON.parse(rawSaved));
            }
         } catch (error) {
            console.error("Failed to load themes:", error);
         } finally {
            setInitialized(true);
         }
      }

      load();
   }, []);
   useEffect(() => {
      if (!initialized) return;
      kv_storage.setItem(THEME_KEY, JSON.stringify(state));
   }, [state, initialized]);
   useEffect(() => {
      if (!initialized) return;
      kv_storage.setItem(SAVED_KEY, JSON.stringify(savedThemes));
   }, [savedThemes, initialized]);
   const applyTheme = useCallback((patch: ThemePatch) => {
      setState((prev) => ({
         colors: patch.colors ? { ...prev.colors, ...patch.colors } : prev.colors,
         mode: patch.mode ?? prev.mode,
         scheme: patch.scheme ?? prev.scheme,
      }));
   }, []);
   const saveTheme = useCallback((name: string) => {
      const normalized = name.trim();
      if (!normalized) return;
      const current = stateRef.current;
      const theme: SavedTheme = {
         id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
         name: normalized,
         colors: { ...current.colors },
         mode: current.mode,
         scheme: current.scheme,
      };
      setSavedThemes((prev) => [...prev, theme]);
   }, []);
   const renameTheme = useCallback((id: string, name: string) => {
      const normalized = name.trim();
      if (!normalized) return;
      setSavedThemes((prev) => prev.map((item) => (item.id === id ? { ...item, name: normalized } : item)));
   }, []);

   const loadTheme = useCallback((id: string) => {
      const theme = savedRef.current.find((item) => item.id === id);
      if (!theme) return;
      setState({
         colors: { ...theme.colors },
         mode: theme.mode,
         scheme: theme.scheme,
      });
   }, []);
   const deleteTheme = useCallback((id: string) => {
      setSavedThemes((prev) => prev.filter((item) => item.id !== id));
   }, []);
   return {
      state,
      savedThemes,
      initialized,
      applyTheme,
      saveTheme,
      renameTheme,
      loadTheme,
      deleteTheme,
   };
}
