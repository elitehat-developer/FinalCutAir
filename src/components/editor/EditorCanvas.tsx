import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';

export function EditorCanvas() {
	const theme = useTheme();
	return (
		<View style={[styles.container, { backgroundColor: theme.colors.background, borderBottomColor: theme.colors.border }]}>
			<View style={[styles.preview, { backgroundColor: '#000' }]} />
			<Text style={{ color: theme.colors.text, opacity: 0.7, marginTop: 8 }}>Preview</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		padding: 12,
		borderBottomWidth: StyleSheet.hairlineWidth
	},
	preview: {
		width: '100%',
		aspectRatio: 16 / 9,
		borderRadius: 8
	}
});


