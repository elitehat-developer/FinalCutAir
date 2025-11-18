import React, { useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { useTheme } from '@react-navigation/native';

export function Timeline() {
	const theme = useTheme();
	const scrollRef = useRef<ScrollView>(null);

	const onScroll = (_e: NativeSyntheticEvent<NativeScrollEvent>) => {};

	return (
		<View style={[styles.container, { backgroundColor: theme.colors.card, borderTopColor: theme.colors.border }]}>
			<Text style={[styles.label, { color: theme.colors.text, opacity: 0.7 }]}>Timeline</Text>
			<ScrollView ref={scrollRef} horizontal onScroll={onScroll} scrollEventThrottle={16} style={styles.scroller}>
				<View style={styles.track}>
					{Array.from({ length: 20 }).map((_, i) => (
						<View key={i} style={[styles.clip, { backgroundColor: i % 2 === 0 ? '#5856D6' : '#FF9F0A' }]} />
					))}
				</View>
			</ScrollView>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		height: 180,
		borderTopWidth: StyleSheet.hairlineWidth
	},
	label: {
		fontSize: 12,
		marginTop: 6,
		marginLeft: 12
	},
	scroller: {
		flex: 1,
		marginTop: 6
	},
	track: {
		height: 120,
		paddingHorizontal: 12,
		flexDirection: 'row',
		alignItems: 'center'
	},
	clip: {
		height: 64,
		width: 140,
		borderRadius: 6,
		marginRight: 8
	}
});


