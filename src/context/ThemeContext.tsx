import React, { createContext, useContext, useMemo } from "react";
import { makeStyles } from "@/styles";
import { useTheme, SavedTheme, ThemePatch } from "@/hooks/useTheme";

interface SavedThemesValue {
   savedThemes: SavedTheme[];
   saveTheme: (name: string) => void;
   renameTheme: (id: string, name: string) => void;
   loadTheme: (id: string) => void;
   deleteTheme: (id: string) => void;
}

type ThemeValue = ReturnType<typeof makeStyles> & {
   colors: ReturnType<typeof useTheme>["state"]["colors"];
   mode: ReturnType<typeof useTheme>["state"]["mode"];
   scheme: ReturnType<typeof useTheme>["state"]["scheme"];
   applyTheme: (patch: ThemePatch) => void;
};

const ThemeContext = createContext<ThemeValue | undefined>(undefined);
const SavedThemesContext = createContext<SavedThemesValue | undefined>(undefined);
export function ThemeProvider({ children }: { children: React.ReactNode }) {
   const theme = useTheme();
   const { state, applyTheme } = theme;
   const styles = useMemo(() => makeStyles(state.colors), [state.colors]);
   const themeValue = useMemo<ThemeValue>(
      () => ({
         ...styles,
         ...state,
         applyTheme,
      }),
      [styles, state, applyTheme],
   );
   const savedValue = useMemo<SavedThemesValue>(
      () => ({
         savedThemes: theme.savedThemes,
         saveTheme: theme.saveTheme,
         renameTheme: theme.renameTheme,
         loadTheme: theme.loadTheme,
         deleteTheme: theme.deleteTheme,
      }),
      [theme.savedThemes, theme.saveTheme, theme.renameTheme, theme.loadTheme, theme.deleteTheme],
   );
   return (
      <ThemeContext.Provider value={themeValue}>
         <SavedThemesContext.Provider value={savedValue}>{children}</SavedThemesContext.Provider>
      </ThemeContext.Provider>
   );
}
export function useStyles() {
   const ctx = useContext(ThemeContext);
   if (!ctx) throw new Error("useStyles должен использоваться внутри ThemeProvider");
   return ctx;
}
export function useSavedThemes() {
   const ctx = useContext(SavedThemesContext);
   if (!ctx) throw new Error("useSavedThemes должен использоваться внутри ThemeProvider");
   return ctx;
}
