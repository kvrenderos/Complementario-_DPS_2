import React, { useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Animated,
} from "react-native";

const ParticipantList = ({
  participants,
  winner,
  onSelectWinner,
  onReset,
  modalVisible,
  setModalVisible,
}) => {
  const scaleAnim = new Animated.Value(0);

  useEffect(() => {
    if (modalVisible) {
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
      }).start();
    }
  }, [modalVisible]);

  return (
    <View style={styles.container}>
      <FlatList
        data={participants}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={[styles.card, item === winner && styles.winnerCard]}>
            <Text style={styles.text}>{item}</Text>
          </View>
        )}
      />

      <TouchableOpacity style={styles.primaryBtn} onPress={onSelectWinner}>
        <Text style={styles.btnText}>🎲 Seleccionar ganador</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.resetBtn} onPress={onReset}>
        <Text style={styles.btnText}>♻ Reiniciar rifa</Text>
      </TouchableOpacity>

      {/* MODAL */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalContainer}>
          <Animated.View style={[styles.modalContent, { transform: [{ scale: scaleAnim }] }]}>
            <Text style={styles.title}>🎉 Ganador 🎉</Text>
            <Text style={styles.winnerText}>{winner}</Text>

            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.btnText}>Cerrar</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
};

export default ParticipantList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
    elevation: 2,
  },
  winnerCard: {
    backgroundColor: "#FFD700",
  },
  text: {
    fontSize: 16,
  },
  primaryBtn: {
    backgroundColor: "#2196F3",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
    alignItems: "center",
  },
  resetBtn: {
    backgroundColor: "#f44336",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
    alignItems: "center",
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#000000aa",
  },
  modalContent: {
    backgroundColor: "#fff",
    margin: 20,
    padding: 25,
    borderRadius: 15,
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    marginBottom: 10,
  },
  winnerText: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 15,
  },
  closeBtn: {
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 10,
  },
});