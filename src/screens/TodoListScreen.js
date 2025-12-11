import React, { useState, useEffect } from "react";
import { 
  View, 
  Text, 
  Button, 
  FlatList, 
  TouchableOpacity, 
  StyleSheet 
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import AppBar from "../components/AppBar";

export default function TodoListScreen() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  useEffect(() => {
    console.log("Chargement des tâches...");

    // Simulation d'un appel API avec setTimeout
    setTimeout(() => {
      setTodos([
        { id: 1, title: "Faire les courses", description: "Acheter du lait et des œufs" },
        { id: 2, title: "Sortir le chien", description: "Promenade au parc" },
        { id: 3, title: "Coder une app RN", description: "Terminer le TP5" },
        { id: 4, title: "Réunion à 15h", description: "Présentation du projet" },
        { id: 5, title: "Faire du sport", description: "30 minutes de running" },
      ]);
      setLoading(false);
    }, 1000);
  }, []); // [] => exécute une seule fois au montage

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <AppBar title="Mes tâches" />
        <View style={styles.content}>
          <Text style={styles.loadingText}>📋 Chargement des tâches...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppBar title="Mes tâches" />
      <View style={styles.content}>
        <Text style={styles.pageTitle}>📝 Liste des tâches</Text>
        <Text style={styles.subtitle}>{todos.length} tâche(s) en cours</Text>
        
        <FlatList 
          data={todos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={styles.todoItem}
              onPress={() => navigation.navigate("Details", { 
                id: item.id, 
                title: item.title,
                description: item.description
              })}
            >
              <View style={styles.todoContent}>
                <Text style={styles.todoTitle}>{item.title}</Text>
                <Text style={styles.todoDescription}>{item.description}</Text>
              </View>
              <Text style={styles.todoArrow}>→</Text>
            </TouchableOpacity>
          )}
          style={styles.list}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  loadingText: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  list: {
    flex: 1,
  },
  todoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  todoContent: {
    flex: 1,
  },
  todoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  todoDescription: {
    fontSize: 14,
    color: '#666',
  },
  todoArrow: {
    fontSize: 20,
    color: '#007AFF',
    marginLeft: 10,
  },
});