import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";

import {
  Bookmark,
  Clock,
  Heart,
} from "lucide-react-native";

import { formatDate } from "../utils/formatDate";
import { colors } from "../../assets/theme";
import { useBookmark } from "../data/BookmarkContext";

const ItemSmall = ({ item }) => {

  const { bookmarks, toggleBookmark } = useBookmark();

  const isBookmarked = bookmarks.some(
    (b) => b.id === item.id
  );

  return (
    <View style={styles.cardItem}>
      <View style={styles.cardContent}>
        
        {/* Header */}
        <View style={styles.header}>

          <View style={{ gap: 5, flex: 1 }}>
            <Text style={styles.cardCategory}>
              {item.category || "No Category"}
            </Text>

            <Text style={styles.cardTitle} numberOfLines={2}>
              {item.title || "No Title"}
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => toggleBookmark(item)}
          >
            <Bookmark
              size={20}
              color={
                isBookmarked
                  ? colors.green()
                  : colors.grey(0.6)
              }
              fill={
                isBookmarked
                  ? colors.green()
                  : "transparent"
              }
            />
          </TouchableOpacity>

        </View>

        {/* Info bawah */}
        <View style={styles.cardInfo}>
          
          {/* TANGGAL */}
          <Clock
            size={10}
            color={colors.grey(0.6)}
            style={{ marginBottom: 3 }}
          />

          <Text style={styles.cardText}>
            {item.createdAt
              ? formatDate(item.createdAt)
              : "-"}
          </Text>

          {/* LIKES */}
          <Heart
            size={10}
            color={colors.grey(0.6)}
            style={{ marginBottom: 3 }}
          />

          <Text style={styles.cardText}>
            {item.totalLikes || 0}
          </Text>

        </View>

      </View>
    </View>
  );
};

export default ItemSmall;

const styles = StyleSheet.create({
  cardItem: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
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