import { View, Text, StyleSheet, Image } from "react-native";
import { colors } from "../../assets/theme";

export default function ItemSmall({ item }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.date}>{item.date}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    gap: 10,
    backgroundColor: colors.white(),
    padding: 10,
    borderRadius: 10,
    elevation: 3,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 14,
  },
  date: {
    fontSize: 12,

  },
});