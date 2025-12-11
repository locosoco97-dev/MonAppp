import 'react-native-gesture-handler';  // ⚠️ MUST BE FIRST, BEFORE ANYTHING
import React, { useContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import AuthProvider, { AuthContext } from "./src/context/AuthContext";
import AppDrawer from "./src/navigations/AppDrawer";
import LoginScreen from "./src/screens/LoginScreen";

// Composant pour la navigation conditionnelle
function RootNavigator() {
  const { user } = useContext(AuthContext);
  
  // Vous pouvez ajouter un loader ici si nécessaire
  // if (isLoading) {
  //   return (
  //     <View style={styles.loaderContainer}>
  //       <ActivityIndicator size="large" color="#007AFF" />
  //     </View>
  //   );
  // }

  return user ? <AppDrawer /> : <LoginScreen />;
}

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
});