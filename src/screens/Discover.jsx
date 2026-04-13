import {
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Search } from "lucide-react-native";

export default function Discover() {
  return (
    <SafeAreaView style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Discover</Text>
      </View>

      {/* SEARCH BAR */}
      <View style={styles.searchContainer}>
        <View style={styles.bar}>
          <Search size={18} color="#7887A5" />
          <Text style={styles.placeholder}>Search healthy tips...</Text>
        </View>
      </View>

      {/* EMPTY STATE */}
      <View style={styles.empty}>

        <Text style={styles.emptyText}>
          Find tips about healthy lifestyle, diet, and workout
        </Text>
      </View>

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
    paddingTop: 10,
    marginBottom: 10,
  },

  title: {
    fontSize: 20,
    fontFamily: "Poppins-ExtraBold",
    color: "#0F0F0F",
  },

  searchContainer: {
    paddingHorizontal: 24,
  },

  bar: {
    flexDirection: "row",
    padding: 12,
    backgroundColor: "#F0F2F5",
    borderRadius: 12,
    alignItems: "center",
    gap: 10,
  },

  placeholder: {
    color: "#7887A5",
    fontFamily: "Poppins-Medium",
  },

  empty: {
    marginTop: 50,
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
