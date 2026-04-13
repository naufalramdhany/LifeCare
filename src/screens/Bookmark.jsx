import { StyleSheet, Text, View, ScrollView } from "react-native";
import { Plus } from "lucide-react-native";
import { blogs } from "../data/blogs";
import ItemBookmark from "../components/ItemBookmark";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Bookmark() {
  const bookmarkData = [];

  return (
    <SafeAreaView style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Your Bookmarks</Text>
        <Plus color="#0F0F0F" size={24} />
      </View>

      {/* CONDITIONAL RENDER */}
      {bookmarkData.length === 0 ? (
        // ❌ KOSONG
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>No Bookmarks Yet</Text>
          <Text style={styles.emptyText}>
            Save articles you like and they will appear here
          </Text>
        </View>
      ) : (
        // ✅ ADA DATA
        <ScrollView>
          <View style={{ padding: 24 }}>
            {bookmarkData.map((item) => (
              <ItemBookmark item={item} key={item.id} />
            ))}
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}const styles = StyleSheet.create({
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
    color: "#0F0F0F",
  },

  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },

  emptyTitle: {
    fontSize: 16,
    fontFamily: "Poppins-Bold",
    color: "#0F0F0F",
    marginBottom: 6,
  },

  emptyText: {
    fontSize: 13,
    fontFamily: "Poppins-Regular",
    color: "#7887A5",
    textAlign: "center",
  },
});