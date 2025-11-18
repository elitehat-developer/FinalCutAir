import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import { useTheme } from "@react-navigation/native";

export function Toolbar() {
  const theme = useTheme();
  const Item = ({ label }: { label: string }) => (
    <TouchableOpacity
      style={[styles.item, { borderColor: theme.colors.border }]}
    >
      <Text style={{ color: theme.colors.text, fontSize: 12 }}>{label}</Text>
    </TouchableOpacity>
  );
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.card,
          borderRightColor: theme.colors.border,
        },
      ]}
    >
      <Item label="Select" />
      <Item label="Blade" />
      <Item label="Trim" />
      <Item label="Text" />
      <Item label="Color" />
      <Item label="Audio" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderRightWidth: StyleSheet.hairlineWidth,
    padding: 8,
  },
  item: {
    height: 40,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
});
