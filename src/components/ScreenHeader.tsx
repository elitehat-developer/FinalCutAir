import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "@react-navigation/native";

type Props = { title: string };

export function ScreenHeader({ title }: Props) {
  const theme = useTheme();
  return (
    <View
      style={[
        styles.container,
        {
          borderBottomColor: theme.colors.border,
          backgroundColor: theme.colors.card,
        },
      ]}
    >
      <Text style={[styles.title, { color: theme.colors.text }]}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 44,
    paddingHorizontal: 12,
    alignItems: "center",
    flexDirection: "row",
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  title: {
    fontSize: 17,
    fontWeight: "600",
  },
});
