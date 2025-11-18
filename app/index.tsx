import React from "react";
import { Tabs } from "expo-router";
import { useColorScheme } from "react-native";
import { AppTheme, DarkTheme, LightTheme } from "@theme/theme";
import { TabBarIcon } from "@components/TabBarIcon";

export default function HomeTabs() {
  const theme: AppTheme = useColorScheme() === "dark" ? DarkTheme : LightTheme;
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarStyle: {
          backgroundColor: theme.colors.card,
          borderTopColor: theme.colors.border,
        },
      }}
    >
      <Tabs.Screen
        name="projects"
        options={{
          title: "Projects",
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon
              name={focused ? "folder-open" : "folder"}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="library"
        options={{
          title: "Library",
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name={focused ? "images" : "image"} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="editor"
        options={{
          title: "Editor",
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name={focused ? "film" : "film"} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="photo"
        options={{
          title: "Photo",
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name={focused ? "camera" : "camera"} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon
              name={focused ? "settings" : "settings"}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}
