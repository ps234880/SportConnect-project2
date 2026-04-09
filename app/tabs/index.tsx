import { router } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  return (
    <View style={{ flex: 1, padding: 16, marginTop: 30 }}>
      <Text style={{ fontSize: 24, marginBottom: 20, fontWeight: "bold" }}>
        Welcome back
      </Text>

      <Image
        source={{
          uri: "https://sportvision.nu/wp-content/uploads/2025/08/egym-fitness-locaties-eindhoven-sportscholen-1024x675.webp",
        }}
        style={{ width: "100%", height: 200, borderRadius: 10 }}
      />

      <Text style={{ marginTop: 10 }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin scelerisque purus sit amet rutrum feugiat.
      </Text>

      {/* button */}
      <TouchableOpacity
        onPress={() => router.push("/tabs/activity")}
        style={{
          marginTop: 20,
          backgroundColor: "black",
          padding: 10,
          borderRadius: 10,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "bold" }}>
          Explore Activities
        </Text>

      </TouchableOpacity>
      <Text
        onPress={() => router.push("/auth/login")}
        style={{
          textDecorationLine: "underline", marginTop: 20
        }}
      >
        Back to login
      </Text>
    </View>
  );
}