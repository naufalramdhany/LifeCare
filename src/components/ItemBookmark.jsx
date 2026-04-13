import { View, Text, StyleSheet } from "react-native";

export default function ItemBookmark({ item }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.text}>{item.category}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#F0F2F5", // grey soft
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },

  title: {
    fontSize: 14,
    fontFamily: "Poppins-SemiBold",
    color: "#0F0F0F",
  },

  text: {
    fontSize: 12,
    fontFamily: "Poppins-Medium",
    color: "#7887A5",
    marginTop: 4,
  },
});