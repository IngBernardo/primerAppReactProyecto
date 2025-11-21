import { useRouter, useNavigation } from "expo-router";
import React, { useState, useLayoutEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()_+\-={}[\]|\\:;"'<>,.?/~`]).{8,}$/;
const validarEmail = (correo: string) => {
  return EMAIL_REGEX.test(correo);
};
const validarPassword = (pass: string) => {
  return PASSWORD_REGEX.test(pass);
};


export default function Register() {
  const router = useRouter();
  const navigation = useNavigation();

  // ... (El resto de los hooks y useLayoutEffect no cambia) ...
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useLayoutEffect(() => {
    navigation.setOptions({
      title: "Registro", 
      headerTitleAlign: "center",
      headerLeft: () => (
        <TouchableOpacity 
          onPress={() => router.back()}
          testID="header-back-button" // Mantenemos el testID
        >
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
      ),
    });
  }, [navigation, router]);

  // Lógica para el registro
  const onRegister = () => {
    // ... (Todas las validaciones no cambian) ...
    if (!email || !username || !password || !confirmPassword) {
      Alert.alert("Error", "Por favor llena todos los campos.");
      return;
    }
    if (!validarEmail(email)) {
      Alert.alert("Error", "El correo electrónico no es válido.");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Error", "Las contraseñas no coinciden.");
      return;
    }
    if (!validarPassword(password)) {
      Alert.alert(
        "Error",
        "La contraseña debe tener al menos 8 caracteres, incluyendo mayúsculas, minúsculas, números y un carácter especial."
      );
      return;
    }

    // --- ¡CORRECCIÓN AQUÍ! ---
    Alert.alert("Éxito", "¡Registro completado!", [
      {
        text: "OK",
        // Cambiamos "./index" por la ruta raíz "/"
        onPress: () => router.replace("/"), 
      },
    ]);
  };

  return (
    // ... (Todo el JSX de return no cambia) ...
    <View style={styles.container}>
      <Text style={styles.label}>Correo electrónico</Text>
      <TextInput
        style={styles.input}
        placeholder="Tu correo electrónico"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <Text style={styles.label}>Nombre de usuario</Text>
      <TextInput
        style={styles.input}
        placeholder="Tu nombre de usuario"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />
      <Text style={styles.label}>Contraseña</Text>
      <TextInput
        style={styles.input}
        placeholder="Contraseña (mín. 8, Mayús, Minús, Esp.)"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={true}
        autoCapitalize="none"
      />
      <Text style={styles.label}>Confirmar Contraseña</Text>
      <TextInput
        style={styles.input}
        placeholder="Repite tu contraseña"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry={true} 
        autoCapitalize="none"
      />
      <View style={styles.buttonContainer}>
        <Button title="Registrarme" onPress={onRegister} color="#007AFF" />
      </View>
    </View>
  );
}

// ... (Los estilos no cambian) ...
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    paddingTop: 50,
  },
  label: {
    alignSelf: "center",
    marginBottom: 5,
    marginTop: 10,
    fontWeight: "600",
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    width: "80%",
    marginBottom: 10,
    backgroundColor: "#fff",
    textAlign: "center",
  },
  buttonContainer: {
    marginTop: 20,
    width: "80%",
  },
});