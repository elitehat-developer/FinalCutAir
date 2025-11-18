import React, { useEffect, useState } from 'react';
import { FlatList, Image, TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import * as MediaLibrary from 'expo-media-library';
import { useTheme } from '@react-navigation/native';

type Asset = { id: string; uri: string; mediaType: MediaLibrary.MediaTypeValue };

export function MediaLibraryGrid() {
	const theme = useTheme();
	const [permission, requestPermission] = MediaLibrary.usePermissions();
	const [assets, setAssets] = useState<Asset[]>([]);

	useEffect(() => {
		(async () => {
			if (!permission?.granted) {
				await requestPermission();
			}
			if (permission?.granted) {
				const page = await MediaLibrary.getAssetsAsync({ mediaType: ['photo', 'video'], first: 60, sortBy: 'creationTime' });
				setAssets(page.assets.map((a) => ({ id: a.id, uri: a.uri, mediaType: a.mediaType })));
			}
		})();
	}, [permission?.granted]);

	return (
		<View style={{ flex: 1 }}>
			{!permission?.granted ? (
				<View style={{ padding: 16 }}>
					<Text style={{ color: theme.colors.text }}>Grant Photos permission to view your media library.</Text>
				</View>
			) : (
				<FlatList
					data={assets}
					numColumns={5}
					keyExtractor={(a) => a.id}
					renderItem={({ item }) => (
						<TouchableOpacity style={styles.cell}>
							<Image source={{ uri: item.uri }} style={styles.thumb} />
							{item.mediaType === 'video' && <View style={styles.badge}><Text style={styles.badgeText}>VID</Text></View>}
						</TouchableOpacity>
					)}
					contentContainerStyle={{ padding: 4 }}
				/>
			)}
		</View>
	);
}

const styles = StyleSheet.create({
	cell: {
		flex: 1,
		aspectRatio: 1,
		margin: 4,
		borderRadius: 8,
		overflow: 'hidden'
	},
	thumb: {
		width: '100%',
		height: '100%'
	},
	badge: {
		position: 'absolute',
		right: 6,
		bottom: 6,
		backgroundColor: 'rgba(0,0,0,0.6)',
		paddingHorizontal: 6,
		paddingVertical: 2,
		borderRadius: 4
	},
	badgeText: {
		color: '#fff',
		fontSize: 10,
		fontWeight: '600'
	}
});


