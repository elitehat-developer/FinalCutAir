import React from "react";
import { View } from "react-native";
import { ScreenHeader } from "@components/ScreenHeader";
import { MediaLibraryGrid } from "@components/library/MediaLibraryGrid";

export default function LibraryScreen() {
  return (
    <View style={{ flex: 1 }}>
      <ScreenHeader title="Library" />
      <MediaLibraryGrid />
    </View>
  );
}
