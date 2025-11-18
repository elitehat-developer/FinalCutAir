import React from "react";
import { View } from "react-native";
import { ScreenHeader } from "@components/ScreenHeader";
import { PhotoEditor } from "@components/photo/PhotoEditor";

export default function PhotoScreen() {
  return (
    <View style={{ flex: 1 }}>
      <ScreenHeader title="Photo" />
      <PhotoEditor />
    </View>
  );
}
