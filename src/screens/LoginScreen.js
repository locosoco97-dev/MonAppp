import React, { useState, useContext } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function LoginScreen() {
  const [name, setName] = useState("");
  const { login } = useContext(AuthContext);

  const handleLogin = () => {
    if (name.trim().length === 0) {
      Alert.alert("Erreur", "Veuillez entrer votre nom");
      return;
    }
    login(name);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔐 Connexion</Text>
      <Text style={styles.subtitle}>Veuillez entrer votre nom</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Votre nom"
        value={name}
        onChangeText={setName}
        autoCapitalize="words"
      />

      <Button 
        title="Se connecter" 
        onPress={handleLogin}
        color="#007AFF"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 30,
    backgroundColor: '#f5f5f5',
  },
  title: { 
    fontSize: 32, 
    marginBottom: 10, 
    textAlign: "center",
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 30,
    textAlign: "center",
    color: '#666',
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 25,
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
});