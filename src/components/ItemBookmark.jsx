import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";

import { Bookmark } from "lucide-react-native";

import { colors } from "../../assets/theme";

import { useNavigation } from "@react-navigation/native";

import { useBookmark } from "../data/BookmarkContext";

import { formatDate } from "../utils/formatDate";

export default function ItemBookmark({ item }) {

  const navigation = useNavigation();

  const { bookmarks, toggleBookmark } = useBookmark();

  const isBookmarked = bookmarks.some(
    (b) => b.id === item.id
  );

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      style={styles.card}
      onPress={() =>
        navigation.navigate("Detail", { item })
      }
    >

      {/* IMAGE */}
      <Image
        source={{ uri: item.image }}
        style={styles.image}
      />

      {/* CONTENT */}
      <View style={styles.content}>

        {/* TOP */}
        <View style={styles.topRow}>

          <Text style={styles.category}>
            {item.category}
          </Text>

          <TouchableOpacity
            onPress={() => toggleBookmark(item)}
          >
            <Bookmark
              size={18}
              color={
                isBookmarked
                  ? colors.green()
                  : colors.grey(0.5)
              }
              fill={
                isBookmarked
                  ? colors.green()
                  : "transparent"
              }
            />
          </TouchableOpacity>

        </View>

        {/* TITLE */}
        <Text
          style={styles.title}
          numberOfLines={2}
        >
          {item.title}
        </Text>

        {/* DATE */}
        <Text style={styles.date}>
          {item.createdAt
            ? formatDate(item.createdAt)
            : "-"}
        </Text>

      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({

  card: {
    flexDirection: "row",

    backgroundColor: "#FFFFFF",

    borderRadius: 16,

    padding: 10,

    gap: 12,

    elevation: 3,

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.06,
    shadowRadius: 6,
  },

  image: {
    width: 90,
    height: 90,

    borderRadius: 12,
  },

  content: {
    flex: 1,

    justifyContent: "space-between",
  },

  topRow: {
    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",
  },

  category: {
    fontSize: 11,

    fontFamily: "Poppins-SemiBold",

    color: colors.green(),
  },

  title: {
    fontSize: 13,

    lineHeight: 20,

    fontFamily: "Poppins-Bold",

    color: "#111827",

    marginVertical: 4,
  },

  date: {
    fontSize: 11,

    fontFamily: "Poppins-Medium",

    color: colors.grey(0.6),
  },

});