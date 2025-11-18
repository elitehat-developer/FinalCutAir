import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';

export function Inspector() {
	const theme = useTheme();
	return (
		<View style={[styles.container, { backgroundColor: theme.colors.card, borderLeftColor: theme.colors.border }]}>
			<Text style={[styles.title, { color: theme.colors.text }]}>Inspector</Text>
			<Text style={{ color: theme.colors.text, opacity: 0.6 }}>Select a clip to edit properties.</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		padding: 12,
		borderLeftWidth: StyleSheet.hairlineWidth
	},
	title: {
		fontSize: 16,
		fontWeight: '600',
		marginBottom: 8
	}
});


