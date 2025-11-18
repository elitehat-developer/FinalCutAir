import React from "react";
import { View } from "react-native";
import { ScreenHeader } from "@components/ScreenHeader";
import { ProjectList } from "@components/projects/ProjectList";

export default function ProjectsScreen() {
  return (
    <View style={{ flex: 1 }}>
      <ScreenHeader title="Projects" />
      <ProjectList />
    </View>
  );
}
