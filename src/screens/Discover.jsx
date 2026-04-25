import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Search } from "lucide-react-native";
import colors from "../../assets/theme/colors";
import ItemSmall from "../components/ItemSmall";
import { blogs } from "../data/blogs";
import { useNavigation } from "@react-navigation/native";

export default function Discover() {
  const navigation = useNavigation();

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

      {/* LIST */}
      <FlatList
        data={blogs}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingTop: 10 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate("Detail", { item })}
          >
            <ItemSmall item={item} />
          </TouchableOpacity>
        )}
      />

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
    color: colors.green(),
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
});