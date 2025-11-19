import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const PRIMARY = "#ff914d";
const BLACK = "#000000";

export default function Index() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Welcome to RYDR</Text>
        <Text style={styles.subtitle}>Platform for motorcyclists</Text>

        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.button, styles.primaryButton]}
            onPress={() => alert("Start Ride")}
          >
            <Text style={styles.buttonTextPrimary}>Start Ride</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.outlineButton]}
            onPress={() => alert("Log Ride")}
          >
            <Text style={styles.buttonTextOutline}>Log Ride</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.primaryButton]}
            onPress={() => alert("Create Route")}
          >
            <Text style={styles.buttonTextPrimary}>Create Route</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: BLACK,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#444444",
    marginBottom: 20,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    minWidth: 100,
    alignItems: "center",
    marginHorizontal: 6,
  },
  primaryButton: {
    backgroundColor: PRIMARY,
  },
  outlineButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: BLACK,
  },
  buttonTextPrimary: {
    color: "#ffffff",
    fontWeight: "600",
  },
  buttonTextOutline: {
    color: BLACK,
    fontWeight: "600",
  },
});
