import { StyleSheet, Text, View } from "react-native";
import { ReceiptText, Clock, MessageCircle } from "lucide-react-native";
import { colors } from "../../assets/theme";

const ItemSmall = ({ item }) => {
  return (
    <View style={styles.cardItem}>
      <View style={styles.cardContent}>
        
        {/* Header */}
        <View style={styles.header}>
          <View style={{ gap: 5, flex: 1 }}>
            <Text style={styles.cardCategory}>{item.category}</Text>
            <Text style={styles.cardTitle} numberOfLines={2}>
              {item.title}
            </Text>
          </View>

          <ReceiptText color={colors.grey(0.6)} size={20} />
        </View>

        {/* Info bawah */}
        <View style={styles.cardInfo}>
          <Clock size={10} color={colors.grey(0.6)} />
          <Text style={styles.cardText}>{item.date}</Text>

          <MessageCircle size={10} color={colors.grey(0.6)} />
          <Text style={styles.cardText}>{item.comment}</Text>
        </View>

      </View>
    </View>
  );
};

export default ItemSmall;

const styles = StyleSheet.create({
  cardItem: {
    backgroundColor: "#FFFFFF", // 🔥 putih
    borderRadius: 12,

    // 🔥 shadow seperti ItemBookmark
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,

    marginHorizontal: 24,
    marginVertical: 6,
    padding: 12,
  },

  header: {
    flexDirection: "row",
    gap: 30,
  },

  cardCategory: {
    color: "#2ECC71",
    fontSize: 12,
    fontFamily: "Poppins-Bold",
  },

  cardTitle: {
    fontSize: 13,
    fontFamily: "Poppins-Bold",
    color: "#0F0F0F",
  },

  cardText: {
    fontSize: 10,
    fontFamily: "Poppins-Medium",
    color: "#7887A5",
  },

  cardInfo: {
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
  },

  cardContent: {
    gap: 10,
  },
});