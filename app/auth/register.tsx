import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Button, Image, Pressable, Text, TextInput, View } from "react-native";

export default function Register() {
  const inputStyle = {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 10,
    marginBottom: 15,
  };

  return (
    <View style={{ margin: 20 }}>

      {/* back arrow */}
      <Pressable
        onPress={() => router.back()}
        style={{ marginBottom: 10 }}
      >
        <Ionicons name="arrow-back" size={24} color="black" />
      </Pressable>

      <Image
        source={require("../../assets/images/sportconnect.png")}
        style={{
          width: 300,
          height: 200,
          alignSelf: "center",
        }}
      />

      <Text style={{ marginBottom: 5 }}>Email</Text>
      <TextInput placeholder="Email" style={inputStyle} />

      <Text style={{ marginBottom: 5 }}>Password</Text>
      <TextInput placeholder="Password" secureTextEntry style={inputStyle} />

      <Text style={{ marginBottom: 5 }}>Confirm password</Text>
      <TextInput placeholder="Password" secureTextEntry style={inputStyle} />

      <View style={{ borderRadius: 10 }}>
        <Button title="Register" color="black" onPress={() => router.push("/auth/login")} />
      </View>
    </View>
  );
}