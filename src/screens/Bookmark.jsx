import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Plus } from "lucide-react-native";
import { useBookmark } from "../data/BookmarkContext";
import ItemBookmark from "../components/ItemBookmark";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { colors } from "../../assets/theme";

export default function Bookmark() {
  const navigation = useNavigation();
  const tabBarHeight = useBottomTabBarHeight();

  const { bookmarks } = useBookmark();

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Your Bookmarks</Text>
        <Plus color="#0F0F0F" size={24} />
      </View>

      {/* LIST */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: 24,
          paddingBottom: tabBarHeight,
          gap: 12,
          flexGrow: 1,
        }}
      >
        {bookmarks.length === 0 ? (
          <Text style={{ textAlign: "center", marginTop: 20 }}>
            No bookmarks yet
          </Text>
        ) : (
          bookmarks.map((item) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.8}
              onPress={() => navigation.navigate("Detail", { item })}
            >
              <ItemBookmark item={item} />
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
  },

  header: {
    paddingHorizontal: 24,
    height: 52,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 20,
    fontFamily: "Poppins-ExtraBold",
    color: colors.green(),
  },
});