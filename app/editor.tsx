import React from "react";
import { View } from "react-native";
import { ScreenHeader } from "@components/ScreenHeader";
import { EditorCanvas } from "@components/editor/EditorCanvas";
import { Timeline } from "@components/editor/Timeline";
import { Inspector } from "@components/editor/Inspector";
import { Toolbar } from "@components/editor/Toolbar";

export default function EditorScreen() {
  return (
    <View style={{ flex: 1 }}>
      <ScreenHeader title="Editor" />
      <View style={{ flex: 1, flexDirection: "row" }}>
        <View style={{ width: 72 }}>
          <Toolbar />
        </View>
        <View style={{ flex: 1 }}>
          <EditorCanvas />
          <Timeline />
        </View>
        <View style={{ width: 320 }}>
          <Inspector />
        </View>
      </View>
    </View>
  );
}
