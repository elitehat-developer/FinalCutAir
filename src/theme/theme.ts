import {
  DarkTheme as NavDark,
  DefaultTheme as NavLight,
  Theme,
} from "@react-navigation/native";
import { Platform } from "react-native";

export type AppTheme = Theme & {
  typography: {
    fontRegular: string;
    fontMedium: string;
    fontBold: string;
    titleSize: number;
    bodySize: number;
  };
  spacing: (n: number) => number;
  effects: {
    shadow: {
      s: object;
      m: object;
      l: object;
    };
  };
};

const base = {
  typography: {
    fontRegular: Platform.select({
      ios: "SF Pro Text",
      default: "System",
    }) as string,
    fontMedium: Platform.select({
      ios: "SF Pro Text",
      default: "System",
    }) as string,
    fontBold: Platform.select({
      ios: "SF Pro Display",
      default: "System",
    }) as string,
    titleSize: 17,
    bodySize: 15,
  },
  spacing: (n: number) => 4 * n,
  effects: {
    shadow: {
      s: {
        shadowColor: "#000",
        shadowOpacity: 0.12,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
      },
      m: {
        shadowColor: "#000",
        shadowOpacity: 0.16,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },
        elevation: 4,
      },
      l: {
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 8 },
        elevation: 8,
      },
    },
  },
};

export const LightTheme: AppTheme = {
  ...NavLight,
  dark: false,
  colors: {
    ...NavLight.colors,
    primary: "#0A84FF",
    background: "#F2F2F7",
    card: "#FFFFFF",
    text: "#000000",
    border: "#D1D1D6",
    notification: "#FF9F0A",
  },
  ...base,
};

export const DarkTheme: AppTheme = {
  ...NavDark,
  dark: true,
  colors: {
    ...NavDark.colors,
    primary: "#0A84FF",
    background: "#000000",
    card: "#1C1C1E",
    text: "#FFFFFF",
    border: "#2C2C2E",
    notification: "#FF9F0A",
  },
  ...base,
};
