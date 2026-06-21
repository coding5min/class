import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { getPersons } from "../src/api/persons";
import { Person } from "../src/types/person";
import PersonCard from "../src/components/PersonCard";

const API_URL = "http://188.244.115.135:8089/persons";

export default function PersonsScreen() {
  const [persons, setPersons] = useState<Person[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getPersons()
      .then(setPersons)
      .catch((err) => setError(err?.message ?? "Ошибка соединения"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#4A90E2" />
        <Text style={styles.loadingText}>Загрузка...</Text>
        <Text style={styles.urlText}>{API_URL}</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorLabel}>Ошибка</Text>
        <Text style={styles.errorText}>{error}</Text>
        <Text style={styles.urlText}>{API_URL}</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={persons}
      keyExtractor={(item) => String(item.id)}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={styles.headerLabel}>API:</Text>
          <Text style={styles.headerUrl}>{API_URL}</Text>
          <Text style={styles.count}>Найдено: {persons.length}</Text>
        </View>
      }
      renderItem={({ item }) => <PersonCard person={item} />}
      contentContainerStyle={styles.list}
    />
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 24,
  },
  loadingText: {
    marginTop: 12,
    color: "#666",
    fontSize: 16,
  },
  urlText: {
    marginTop: 8,
    color: "#4A90E2",
    fontSize: 12,
    textAlign: "center",
  },
  errorLabel: {
    fontSize: 18,
    fontWeight: "bold",
    color: "red",
    marginBottom: 8,
  },
  errorText: {
    color: "#333",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 8,
  },
  list: {
    paddingBottom: 16,
    backgroundColor: "#f5f5f5",
  },
  header: {
    backgroundColor: "#fff",
    padding: 16,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  headerLabel: {
    fontSize: 12,
    color: "#999",
    marginBottom: 2,
  },
  headerUrl: {
    fontSize: 13,
    color: "#4A90E2",
    fontWeight: "600",
    marginBottom: 6,
  },
  count: {
    fontSize: 13,
    color: "#666",
  },
});
