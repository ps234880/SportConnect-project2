import { router } from "expo-router";
import { Button, Image, Text, TextInput, View } from "react-native";

export default function Login() {
  const inputStyle = {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 10,
    marginBottom: 15,
  };

  return (
    <View style={{ margin: 20 }}>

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

      <View style={{ borderRadius: 10 }}>
        <Button title="Login" color="black" onPress={() => router.push("/tabs")} />
      </View>

      <Text onPress={() => router.push("/auth/forgotPassword")} style={{ marginVertical: 10, textDecorationLine: "underline", }}>Forgot password?</Text>
      <Text>
        No account?{" "}
        <Text
          onPress={() => router.push("/auth/register")}
          style={{
            textDecorationLine: "underline",
          }}
        >
          Create one!
        </Text>
      </Text>
    </View>
  );
}

