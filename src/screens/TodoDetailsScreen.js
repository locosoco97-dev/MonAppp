import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function TodoDetailsScreen({ route }) {
  const { id, title, description } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📄 Détails de la tâche</Text>
      
      <View style={styles.detailsCard}>
        <View style={styles.detailRow}>
          <Text style={styles.label}>ID :</Text>
          <Text style={styles.value}>#{id}</Text>
        </View>
        
        <View style={styles.detailRow}>
          <Text style={styles.label}>Titre :</Text>
          <Text style={styles.value}>{title}</Text>
        </View>
        
        <View style={[styles.detailRow, styles.descriptionRow]}>
          <Text style={styles.label}>Description :</Text>
          <Text style={styles.description}>{description || "Aucune description"}</Text>
        </View>
      </View>
      
      <View style={styles.statusContainer}>
        <Text style={styles.status}>✅ Tâche active</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 25,
    color: '#333',
    textAlign: 'center',
  },
  detailsCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  detailRow: {
    flexDirection: 'row',
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 10,
  },
  descriptionRow: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    width: 100,
  },
  value: {
    fontSize: 18,
    color: '#333',
    flex: 1,
  },
  description: {
    fontSize: 16,
    color: '#555',
    marginTop: 5,
    lineHeight: 22,
  },
  statusContainer: {
    marginTop: 25,
    padding: 15,
    backgroundColor: '#e8f5e9',
    borderRadius: 8,
    alignItems: 'center',
  },
  status: {
    fontSize: 16,
    color: '#2e7d32',
    fontWeight: '500',
  },
});