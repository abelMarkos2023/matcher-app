"use client";

import { Button } from "@heroui/react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  
  if (!theme || !setTheme) return null;

  const handlePress = () => {
    try {
      setTheme(theme === "dark" ? "light" : "dark");
    } catch (error) {
      console.error("Error toggling theme:", error);
    }
  };
 

  return (
    <Button
      variant="primary"
      onPress={handlePress}
      
    >
      Switch to {theme === "dark" ? "Light" : "Dark"} Mode
    </Button>
  );
}
