import { View, Text, StyleSheet, ImageBackground } from "react-native";
import { Clock, MessageCircle, Bookmark } from "lucide-react-native";
import { colors } from "../../assets/theme";

export default function HealthItem({ item }) {
  return (
    <View style={styles.card}>
      {/* Gambar utama */}
      <ImageBackground
        source={{ uri: item.image }}
        style={styles.image}
        imageStyle={styles.imageRadius}
      />
      <View style={styles.content}>
        {/* Kategori */}
        <Text style={styles.category}>
          {item.category}
        </Text>
        {/* Judul */}
        <Text style={styles.title}>
          {item.title}
        </Text>
        {/* Info (tanggal & komentar) */}
        <View style={styles.infoRow}>
          {/* Icon jam */}
          <Clock size={12} color={colors.grey(0.5)} />
          {/* Tanggal */}
          <Text style={styles.text}>
            {item.date}
          </Text>
          {/* Icon komentar */}
          <MessageCircle size={12} color={colors.grey(0.5)} />
          {/* Jumlah komentar */}
          <Text style={styles.text}>
            {item.comment}
          </Text>
          {/* Bookmark */}
          <Bookmark size={16} color={colors.green()} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white(),
    borderRadius: 16,
    overflow: "hidden",

    // Shadow iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,

    // Shadow Android
    elevation: 5,
    marginBottom: 16,
  },

  image: {
    width: "100%",
    height: 180,
  },

  imageRadius: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },

  content: {
    padding: 12,
  },

  category: {
    fontSize: 13,
    color: colors.green(),
    fontFamily: "Poppins-SemiBold",
    marginBottom: 4,
  },

  title: {
    fontSize: 15,
    fontFamily: "Poppins-SemiBold",
    color: colors.black(),
    lineHeight: 20,
    marginBottom: 6,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  text: {
    fontSize: 10,
    color: colors.grey(0.6),
    fontFamily: "Poppins-Medium",
    marginHorizontal: 4,
  },
});