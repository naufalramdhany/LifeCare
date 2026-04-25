import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";
import { ReceiptText } from "lucide-react-native";
import { colors } from "../../assets/theme";
import { useNavigation } from "@react-navigation/native";

export default function ItemBookmark({ item }) {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("Detail", { item })}
    >
      {/* IMAGE KIRI */}
      <Image source={{ uri: item.image }} style={styles.image} />

      {/* CONTENT KANAN */}
      <View style={styles.content}>
        
        {/* HEADER */}
        <View style={styles.header}>
          <View style={{ flex: 1, gap: 4 }}>
            <Text style={styles.category}>{item.category}</Text>

            <Text style={styles.title} numberOfLines={2}>
              {item.title}
            </Text>
          </View>

          <ReceiptText color={colors.grey(0.6)} size={20} />
        </View>

        {/* DATE */}
        <Text style={styles.date}>{item.date}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    overflow: "hidden",
    flexDirection: "row",
    elevation: 4,
    marginBottom: 12,
   
  },

  image: {
    width: 90,
    height: 90,
    borderRadius: 12,
  },

  content: {
    flex: 1,
    padding: 10,
    justifyContent: "space-between",
  },

  header: {
    flexDirection: "row",
    gap: 10,
  },

  category: {
    fontSize: 10,
    fontFamily: "Poppins-SemiBold",
    color: "#2ECC71",
  },

  title: {
    fontSize: 10,
    fontFamily: "Poppins-Bold",
    color: "#0F0F0F",
  },

  date: {
    fontSize: 10,
    fontFamily: "Poppins-Medium",
    color: "#7887A5",
  },
});