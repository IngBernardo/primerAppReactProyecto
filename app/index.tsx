import { useState } from "react";
import { Alert, Button, Image, Text, TextInput, View } from "react-native";
import { useRouter } from "expo-router";


export default function Index() {
  const router = useRouter(); 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onRegister = () => {
    router.push({ pathname: "./register" });
  };
  const validarEmail = (correo: string) => {
    // Validación básica de formato de correo
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(correo);
  };
  
  const validarPassword = (pass: string) => {
    // Debe tener al menos 8 caracteres, mayúsculas, minúsculas y un carácter especial
    const regex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&()_+\-={}[\]|\\:;"'<>,.?/~`]).{8,}$/;

    return regex.test(pass);
  };

  const onLogin = () => {

    if (!email || !password) {
      Alert.alert("Error", "Por favor llena todos los campos");
      return;
    }

    if (!validarEmail(email)) {
      Alert.alert("Error", "El correo no es válido");
      return;
    }

    if (!validarPassword(password)) {
      Alert.alert(
        "Error",
        "La contraseña debe tener al menos 8 caracteres, mayúsculas, minúsculas y un carácter especial"
      );
      return;
    }
    router.push("./home")

    Alert.alert("Inicio de sesión exitoso", `Bienvenido ${email}`);
  };

  

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
        backgroundColor: "#f5f5f5",
      }}
    >
      <Image
        source={{
          uri: "https://cdn-icons-png.flaticon.com/512/5087/5087579.png",
        }}
        style={{ width: 100, height: 100, marginBottom: 30 }}
        testID="icon-image"
      />

      <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 20 }}>
        Inicio de sesión
      </Text>

      <Text style={{ alignSelf: "flex-start", marginLeft: "10%" }}>Email</Text>
      <TextInput
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 8,
          padding: 10,
          width: "80%",
          marginBottom: 20,
          backgroundColor: "#fff",
        }}
        placeholder="Correo electrónico"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <Text style={{ alignSelf: "flex-start", marginLeft: "10%" }}>
        Contraseña
      </Text>
      <TextInput
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 8,
          padding: 10,
          width: "80%",
          marginBottom: 20,
          backgroundColor: "#fff",
        }}
        placeholder="Contraseña"
        secureTextEntry={true}
        value={password}
        onChangeText={setPassword}
      />

      <Button title="Iniciar sesión" onPress={onLogin} />
      <Button title="Registro" onPress={onRegister} />
    </View>
  );
}