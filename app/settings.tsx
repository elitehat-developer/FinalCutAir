import React from "react";
import { View } from "react-native";
import { ScreenHeader } from "@components/ScreenHeader";
import { SettingsPanel } from "@components/settings/SettingsPanel";

export default function SettingsScreen() {
  return (
    <View style={{ flex: 1 }}>
      <ScreenHeader title="Settings" />
      <SettingsPanel />
    </View>
  );
}
