import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { Ionicons } from "@expo/vector-icons";
import AppStack from "./AppStack";
import ProfileScreen from "../screens/ProfileScreen";

const Drawer = createDrawerNavigator();

export default function AppDrawer() {
  return (
    <Drawer.Navigator
      screenOptions={{
        drawerActiveTintColor: "#007AFF",
        drawerInactiveTintColor: "#666",
        drawerLabelStyle: { fontSize: 16 },
        drawerStyle: { backgroundColor: "#f8f8f8" },
        headerShown: false,
      }}
    >
      <Drawer.Screen 
        name="Tâches" 
        component={AppStack}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="list" size={size} color={color} />
          ),
          drawerLabel: "Mes Tâches",
        }}
      />
      <Drawer.Screen 
        name="Profil" 
        component={ProfileScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
          drawerLabel: "Mon Profil",
        }}
      />
    </Drawer.Navigator>
  );
}