import { api } from "./client";
import { Person } from "../types/person";

export async function getPersons(): Promise<Person[]> {
  const response = await api.get<Person[]>("/persons");
  return response.data;
}
