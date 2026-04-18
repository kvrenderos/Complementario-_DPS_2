import React, { useState, useEffect } from "react";
import { View, StyleSheet, Alert } from "react-native";
import ParticipantInput from "./components/ParticipantInput";
import ParticipantList from "./components/ParticipantList";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function App() {
  const [participants, setParticipants] = useState([]);
  const [winner, setWinner] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  // Cargar datos guardados
  useEffect(() => {
    loadParticipants();
  }, []);

  const loadParticipants = async () => {
    try {
      const data = await AsyncStorage.getItem("participants");
      if (data) setParticipants(JSON.parse(data));
    } catch (e) {
      console.log(e);
    }
  };

  const saveParticipants = async (list) => {
    try {
      await AsyncStorage.setItem("participants", JSON.stringify(list));
    } catch (e) {
      console.log(e);
    }
  };

  const addParticipant = (name) => {
    // ❌ evitar duplicados
    if (participants.includes(name)) {
      Alert.alert("Error", "Este nombre ya existe");
      return;
    }

    const updatedList = [...participants, name];
    setParticipants(updatedList);
    saveParticipants(updatedList);
  };

  const selectWinner = () => {
    if (participants.length === 0) {
      Alert.alert("Error", "No hay participantes");
      return;
    }

    const randomIndex = Math.floor(Math.random() * participants.length);
    const selected = participants[randomIndex];

    setWinner(selected);
    setModalVisible(true);
  };

  const resetRaffle = async () => {
    setParticipants([]);
    setWinner(null);
    setModalVisible(false);

    await AsyncStorage.removeItem("participants");
  };

  return (
    <View style={styles.container}>
      <ParticipantInput onAddParticipant={addParticipant} />

      <ParticipantList
        participants={participants}
        winner={winner}
        onSelectWinner={selectWinner}
        onReset={resetRaffle}
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f2f2f2",
  },
});