---
name: mobila
description: Creates Expo Router app connected to Go Gin + PostgreSQL backend API
---

# Expo Router Go Gin Persons API Skill

Ты помогаешь создать мобильное приложение на Expo Router, которое подключается к backend API на Go Gin + PostgreSQL.

Backend API уже существует.

API endpoints:

GET /
Ответ:
{
  "mesage": "Go Gin Api работает"
}

GET /persons
Ответ:
[
  {
    "id": 1,
    "name": "Mukhtar",
    "age": 18
  }
]

Нужно создать frontend на Expo Router.

Технологии:
- Expo
- Expo Router
- React Native
- TypeScript
- Axios
- async / await
- простая структура проекта
- без сложной архитектуры

Главная задача:
Сделать мобильное приложение, которое получает список persons из Go Gin API и красиво выводит их на экран.

Требования:

1. Создать или проверить структуру Expo Router проекта:

app/
  _layout.tsx
  index.tsx
  persons.tsx

src/
  api/
    client.ts
    persons.ts
  types/
    person.ts
  components/
    PersonCard.tsx

2. В src/types/person.ts создать тип:

export type Person = {
  id: number;
  name: string;
  age: number;
};

3. В src/api/client.ts создать axios client.


Для реального телефона нужно использовать IP компьютера в локальной сети, например:

http://188.244.115.135:8089

Сделать BASE_URL отдельной константой.

Пример:

import axios from "axios";

export const api = axios.create({
  baseURL: "http://188.244.115.135:8089",
  timeout: 10000,
});

4. В src/api/persons.ts создать функцию:

getPersons()

Она должна делать GET /persons и возвращать Person[].

Использовать async / await.

5. В app/index.tsx сделать главный экран.

На главном экране:
- заголовок "Go Gin API"
- кнопка или ссылка "Открыть список людей"
- переход на /persons через Expo Router Link или router.push

6. В app/persons.tsx сделать экран списка людей.

На экране:
- загрузка loading
- обработка ошибки error
- получение persons через getPersons()
- вывод списка через FlatList
- каждый person отображается через PersonCard

7. В src/components/PersonCard.tsx создать карточку.

Карточка должна показывать:
- ID
- Name
- Age

8. Код должен быть простой и понятный для новичка.

9. Не использовать Redux, Zustand, React Query, NativeWind, если я отдельно не попрошу.

10. После создания файлов объяснить:
- где поменять BASE_URL
- как запустить backend
- как запустить Expo
- как проверить API в браузере
- почему localhost не работает на телефоне

Команды запуска:

Backend:
go run main.go

