import React, { useState, useEffect } from "react";

import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  StatusBar,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { Bell } from "lucide-react-native";

import { colors } from "../../assets/theme";

import HealthList from "../components/HealthList";

import { supabase } from "../libs/supabase";

// ================= CATEGORY =================
const dataCategory = [
  { id: 1, name: "Popular" },
  { id: 2, name: "Healthy" },
  { id: 3, name: "Fitness" },
  { id: 4, name: "Nutrition" },
  { id: 5, name: "Lifestyle" },
  { id: 6, name: "Mental Health" },
];

// ================= NORMALIZER =================
const normalize = (text) =>
  text?.toLowerCase().replace(/\s+/g, " ").trim();

export default function Home() {
  const [data, setData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("Popular");
  const [loading, setLoading] = useState(true);

  // ================= FETCH BLOGS =================
  const getBlogs = async (category) => {
    try {
      setLoading(true);

      const { data: blogs, error } = await supabase
        .from("blogs")
        .select("*");

      if (error) throw error;

      let filtered = blogs || [];

      // ================= POPULAR =================
      if (category === "Popular") {
        filtered = filtered
          .sort((a, b) => (b.totalLikes || 0) - (a.totalLikes || 0))
          .slice(0, 10);
      }

      // ================= CATEGORY FILTER (SAFE FIX) =================
      else {
        filtered = filtered.filter(
          (item) =>
            normalize(item.category) === normalize(category)
        );
      }

      setData(filtered);
      setLoading(false);
    } catch (error) {
      console.log("ERROR FETCH BLOGS:", error);
      setLoading(false);
    }
  };

  // ================= FIRST LOAD =================
  useEffect(() => {
    getBlogs(selectedCategory);
  }, []);

  // ================= CHANGE CATEGORY =================
  const handleCategory = (categoryName) => {
    setSelectedCategory(categoryName);
    getBlogs(categoryName);
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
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
          {dataCategory.map((item) => {
            const isActive = item.name === selectedCategory;

            return (
              <TouchableOpacity
                key={item.id}
                style={[
                  category.item,
                  isActive && category.itemActive,
                ]}
                onPress={() => handleCategory(item.name)}
              >
                <Text
                  style={[
                    category.title,
                    isActive && category.titleActive,
                  ]}
                >
                  {item.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* LIST */}
      {loading ? (
        <View style={{ marginTop: 20 }}>
          <ActivityIndicator size="large" color={colors.green()} />
        </View>
      ) : (
        <HealthList data={data} />
      )}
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