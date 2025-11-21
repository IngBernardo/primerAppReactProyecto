import { useLocalSearchParams } from "expo-router";
import { View, Text, Image } from "react-native";

export default function ArtistDetailView() {
    const { id, name, image } = useLocalSearchParams();

    return (
        <View style={{ flex: 1, padding: 20 }}>
            <Image
                source={{ uri: image as string }}
                style={{ width: "100%", height: 300, borderRadius: 10 }}
            />
            <Text style={{ fontSize: 28, marginTop: 20 }}>{name}</Text>
            <Text style={{ marginTop: 10, color: "#555" }}>
                ID del artista: {id}
            </Text>
        </View>
    );
}
