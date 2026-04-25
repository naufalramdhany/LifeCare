import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from "react-native";
import { Plus } from "lucide-react-native";
import { blogs } from "../data/blogs";
import ItemBookmark from "../components/ItemBookmark";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../../assets/theme";

export default function Bookmark() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Your Bookmarks</Text>
        <Plus color="#0F0F0F" size={24} />
      </View>

      {/* LIST */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{ padding: 24 }}>
          {blogs.map((item) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.8}
              onPress={() => navigation.navigate("Detail", { item })}
            >
              <ItemBookmark item={item} />
            </TouchableOpacity>
          ))}
        </View>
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
    color : colors.green(),
  },
});