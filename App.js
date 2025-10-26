import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { useState } from "react";

export default function App() {
  const [screen, setScreen] = useState("home"); // home | counter
  const [name, setName] = useState("");
  const [count, setCount] = useState(0);

  if (screen === "home") {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Введите своё имя:</Text>
        <TextInput
          style={styles.input}
          placeholder="Ваше имя"
          value={name}
          onChangeText={setName}
        />
        <Button
          title="Перейти к счётчику"
          onPress={() => {
            if (name.trim() !== "") setScreen("counter");
          }}
        />
      </View>
    );
  }

  if (screen === "counter") {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Привет, {name}! 👋</Text>
        <Text style={styles.counter}>Счётчик: {count}</Text>
        <Button title="+1" onPress={() => setCount(count + 1)} />
        <Button title="-1" onPress={() => setCount(count - 1)} />
        <Button title="reset" onPress={() => setCount(0)} />
        <View style={{ marginTop: 10 }}>
          <Button title="Назад" onPress={() => setScreen("home")} />
        </View>
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 16 },
  counter: { fontSize: 20, marginVertical: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 8,
    padding: 10,
    width: "80%",
    marginBottom: 20,
    fontSize: 18,
  },
});
