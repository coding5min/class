import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Person } from "../types/person";

type Props = {
  person: Person;
};

export default function PersonCard({ person }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.id}>#{person.id}</Text>
      <Text style={styles.name}>{person.name}</Text>
      <Text style={styles.age}>Возраст: {person.age}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  id: {
    fontSize: 12,
    color: "#999",
    marginBottom: 4,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  age: {
    fontSize: 14,
    color: "#666",
  },
});
