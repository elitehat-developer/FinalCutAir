import React from 'react';
import { ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { useColorScheme } from 'react-native';
import { AppTheme, DarkTheme, LightTheme } from '@theme/theme';
import { SystemBars } from '@theme/system-bars';

export default function RootLayout() {
	const colorScheme = useColorScheme();
	const theme: AppTheme = colorScheme === 'dark' ? DarkTheme : LightTheme;
	return (
		<ThemeProvider value={theme}>
			<SystemBars />
			<Stack
				screenOptions={{
					headerShown: false,
					animation: 'fade'
				}}
			>
				<Stack.Screen name="index" />
				<Stack.Screen name="editor" />
				<Stack.Screen name="photo" />
				<Stack.Screen name="settings" />
			</Stack>
		</ThemeProvider>
	);
}


