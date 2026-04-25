import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
} from "react-native";
import { Bookmark } from "lucide-react-native";

export default function HealthItem({ item }) {
  return (
    <View style={styles.cardItem}>
      <ImageBackground
        source={{ uri: item.image }}
        style={styles.cardImage}
        imageStyle={{ borderRadius: 15 }}
      >
        <View style={styles.overlay}>

          {/* ICON */}
          <View style={styles.iconWrapper}>
            <Bookmark color="#FFFFFF" size={20} />
          </View>

          {/* TEXT */}
          <View style={styles.info}>
            <Text style={styles.title} numberOfLines={2}>
              {item.title}
            </Text>

            <View style={styles.rowBottom}>
              <Text style={styles.category}>{item.category}</Text>
              <Text style={styles.separator}>-</Text>
              <Text style={styles.date}>{item.date}</Text>
            </View>
          </View>

        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  cardItem: {
    marginBottom: 16,
  },

  cardImage: {
    width: "100%",
    height: 200,
    justifyContent: "space-between",
  },

  overlay: {
    flex: 1,
    padding: 15,
    justifyContent: "space-between",
    backgroundColor: "rgba(0,0,0,0.2)", // biar text kebaca
    borderRadius: 15,
  },

  iconWrapper: {
    alignSelf: "flex-end",
    backgroundColor: "rgba(255,255,255,0.3)",
    padding: 6,
    borderRadius: 6,
  },

  info: {
    gap: 6,
  },

  category: {
    fontSize: 11,
    fontFamily: "Poppins-SemiBold",
    color: "#FFF",
        textShadowColor: "rgba(0,0,0,0.7)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },

  title: {
    fontSize: 14,
    fontFamily: "Poppins-Bold",
    color: "#FFFFFF",

    textShadowColor: "rgba(0,0,0,0.7)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },

  date: {
    fontSize: 11,
    fontFamily: "Poppins-Medium",
    color: "#FFFFFF",

    textShadowColor: "rgba(0,0,0,0.7)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  rowBottom: {
  flexDirection: "row",
  alignItems: "center",
  gap: 8,
},
separator: {
  color: "#FFFFFF",
  fontSize: 12,
  fontFamily: "Poppins-Medium",
},

});