import React from "react";
import { StatusBar } from "expo-status-bar";
import * as SystemUI from "expo-system-ui";
import { useTheme } from "@react-navigation/native";

export function SystemBars() {
  const theme = useTheme();
  SystemUI.setBackgroundColorAsync(theme.colors.background);
  return <StatusBar style={theme.dark ? "light" : "dark"} />;
}
