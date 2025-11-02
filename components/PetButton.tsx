import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

const PetButton = ({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.headerButton}>
      <Text style={styles.headerButtonText}>{title}</Text>
    </TouchableOpacity>
  );
};

export default PetButton;

const styles = StyleSheet.create({
  headerButton: {
    margin: 8,
    borderRadius: 8,
    backgroundColor: "#6200EE",
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
  },
  headerButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "300",
    marginTop: -2,
    textAlign: "center",
  },
});
