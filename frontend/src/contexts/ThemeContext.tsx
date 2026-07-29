import { createContext } from "react";
import type { ReactNode } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";

type ThemeContextType = {
  mode: "light" | "dark";
};

export const ThemeContext = createContext<ThemeContextType>({
  mode: "light",
});

type ThemeProviderProps = {
  children: ReactNode;
};

export default function ThemeProvider({ children }: ThemeProviderProps) {
  const mode = useSelector((state: RootState) => state.theme.mode);

  return (
    <ThemeContext.Provider value={{ mode }}>
      <div className={mode === "dark" ? "dark" : "light"}>{children}</div>
    </ThemeContext.Provider>
  );
}
