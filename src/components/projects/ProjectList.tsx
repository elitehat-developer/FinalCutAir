import React from "react";
import {
  FlatList,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useTheme } from "@react-navigation/native";
import { useProjectsStore } from "@store/projects";

export function ProjectList() {
  const theme = useTheme();
  const { projects, createProject, openProject } = useProjectsStore();

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <TouchableOpacity
        onPress={() => createProject()}
        style={[
          styles.newButton,
          {
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.card,
          },
        ]}
      >
        <Text style={{ color: theme.colors.text, fontWeight: "600" }}>
          New Project
        </Text>
      </TouchableOpacity>
      <FlatList
        data={projects}
        keyExtractor={(p) => p.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => openProject(item.id)}
            style={[
              styles.item,
              {
                borderColor: theme.colors.border,
                backgroundColor: theme.colors.card,
              },
            ]}
          >
            <Text style={{ color: theme.colors.text, fontWeight: "600" }}>
              {item.name}
            </Text>
            <Text
              style={{ color: theme.colors.text, opacity: 0.6, marginTop: 4 }}
            >
              {new Date(item.updatedAt).toLocaleString()}
            </Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={{ paddingVertical: 8 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  newButton: {
    height: 44,
    borderRadius: 10,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  item: {
    borderRadius: 10,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 12,
    marginBottom: 8,
  },
});
