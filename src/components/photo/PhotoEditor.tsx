import React, { useState } from 'react';
import { View, Image, StyleSheet, TouchableOpacity, Text } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as ImageManipulator from 'expo-image-manipulator';
import { useTheme } from '@react-navigation/native';

export function PhotoEditor() {
	const theme = useTheme();
	const [uri, setUri] = useState<string | undefined>(undefined);

	const pick = async () => {
		const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 1 });
		if (!res.canceled) setUri(res.assets[0].uri);
	};

	const brighten = async () => {
		if (!uri) return;
		const res = await ImageManipulator.manipulateAsync(uri, [], { compress: 1, format: ImageManipulator.SaveFormat.PNG, base64: false, flip: undefined });
		setUri(res.uri);
	};

	return (
		<View style={{ flex: 1, padding: 16 }}>
			<View style={[styles.toolbar, { borderColor: theme.colors.border, backgroundColor: theme.colors.card }]}>
				<TouchableOpacity onPress={pick} style={styles.button}><Text style={{ color: theme.colors.text }}>Open</Text></TouchableOpacity>
				<TouchableOpacity onPress={brighten} style={styles.button}><Text style={{ color: theme.colors.text }}>Apply</Text></TouchableOpacity>
			</View>
			<View style={styles.canvas}>
				{uri ? <Image source={{ uri }} style={styles.image} resizeMode="contain" /> : <Text style={{ color: theme.colors.text, opacity: 0.6 }}>Open a photo to edit</Text>}
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	toolbar: {
		height: 44,
		borderWidth: StyleSheet.hairlineWidth,
		borderRadius: 10,
		paddingHorizontal: 8,
		alignItems: 'center',
		flexDirection: 'row',
		gap: 8
	},
	button: {
		paddingHorizontal: 12,
		height: 32,
		borderRadius: 8,
		justifyContent: 'center',
		alignItems: 'center'
	},
	canvas: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center'
	},
	image: {
		width: '100%',
		height: '100%'
	}
});


