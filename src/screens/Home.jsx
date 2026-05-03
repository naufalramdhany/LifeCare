import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Bell } from "lucide-react-native";
import { colors } from "../../assets/theme";
import HealthList from "../components/HealthList";
import { blogs } from "../data/blogs";
import { CategoryList } from "../data/categories";

export default function Home() {
  const [data, setData] = useState(blogs);
  const [selectedCategory, setSelectedCategory] = useState(1);

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* STATUS BAR */}
      <StatusBar barStyle="dark-content" backgroundColor={colors.white()} />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>LifeCare</Text>
        <Bell color={colors.black()} size={24} />
      </View>

      {/* CATEGORY */}
      <View style={styles.listCategory}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 24 }}
        >
          {CategoryList.map((item) => {
            const isActive = item.id === selectedCategory;

            return (
              <View
                key={item.id}
                style={[category.item, isActive && category.itemActive]}
              >
                <Text
                  onPress={() => setSelectedCategory(item.id)}
                  style={[
                    category.title,
                    isActive && category.titleActive,
                  ]}
                >
                  {item.categoryName}
                </Text>
              </View>
            );
          })}
        </ScrollView>
      </View>

      {/* LIST ARTIKEL */}
      <HealthList data={data} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white(),
  },

  header: {
    paddingHorizontal: 24,
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    height: 52,
    paddingTop: 8,
    paddingBottom: 4,
    backgroundColor: colors.white(),
  },

  title: {
    fontSize: 20,
    fontFamily: "Poppins-ExtraBold",
    color: colors.green(),
  },

  listCategory: {
    paddingVertical: 10,
  },
});

const category = StyleSheet.create({
  item: {
    marginRight: 24,
    paddingBottom: 8,
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },

  itemActive: {
    borderBottomColor: colors.green(),
  },

  title: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 14,
    color: colors.grey(),
  },

  titleActive: {
    color: colors.green(),
  },
});