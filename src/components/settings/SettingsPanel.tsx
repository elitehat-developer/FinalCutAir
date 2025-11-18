import React from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';

export function SettingsPanel() {
	const theme = useTheme();
	return (
		<View style={{ padding: 16 }}>
			<View style={[styles.row, { borderColor: theme.colors.border }]}>
				<Text style={{ color: theme.colors.text }}>Haptics</Text>
				<Switch value />
			</View>
			<View style={[styles.row, { borderColor: theme.colors.border }]}>
				<Text style={{ color: theme.colors.text }}>Reduce Motion</Text>
				<Switch />
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	row: {
		height: 48,
		borderBottomWidth: StyleSheet.hairlineWidth,
		alignItems: 'center',
		flexDirection: 'row',
		justifyContent: 'space-between'
	}
});


