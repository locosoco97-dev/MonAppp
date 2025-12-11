import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

function DetailsScreen({ route }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📄 Écran de détails</Text>
      <Text style={styles.text}>Vous êtes sur la page des détails.</Text>
      {route.params && (
        <View style={styles.paramContainer}>
          <Text style={styles.paramLabel}>ID reçu :</Text>
          <Text style={styles.paramValue}>{route.params.id}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e8f4f8',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#007AFF',
  },
  text: {
    fontSize: 16,
    marginBottom: 20,
    color: '#333',
  },
  paramContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: 'white',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  paramLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  paramValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF',
  },
});

export default DetailsScreen;