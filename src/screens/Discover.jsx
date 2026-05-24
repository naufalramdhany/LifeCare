import { useRef, useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  Animated,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { Search, X } from "lucide-react-native";
import colors from "../../assets/theme/colors";
import ItemSmall from "../components/ItemSmall";
import { useNavigation } from "@react-navigation/native";
import { supabase } from "../libs/supabase";

const HEADER_HEIGHT = 100;

export default function Discover() {
  const navigation = useNavigation();

  const [search, setSearch] = useState("");
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const scrollY = useRef(new Animated.Value(0)).current;

  const clampedScroll = Animated.diffClamp(scrollY, 0, HEADER_HEIGHT);

  const translateY = clampedScroll.interpolate({
    inputRange: [0, HEADER_HEIGHT],
    outputRange: [0, -HEADER_HEIGHT],
    extrapolate: "clamp",
  });

  const opacity = clampedScroll.interpolate({
    inputRange: [0, HEADER_HEIGHT],
    outputRange: [1, 0],
    extrapolate: "clamp",
  });

  // ================= FETCH RANDOM 5 =================
  const getRandomBlogs = async () => {
    try {
      setLoading(true);

      const { data, error } = await supabase
        .from("blogs")
        .select("*");

      if (error) throw error;

      // shuffle random
      const shuffled = data.sort(() => 0.5 - Math.random());

      setBlogs(shuffled.slice(0, 5));

      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  // ================= SEARCH =================
  const searchBlogs = async (text) => {
    setSearch(text);

    if (text.trim() === "") {
      getRandomBlogs();
      return;
    }

    try {
      const { data, error } = await supabase
        .from("blogs")
        .select("*")
        .ilike("title", `%${text}%`);

      if (error) throw error;

      setBlogs(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getRandomBlogs();
  }, []);

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>

      {/* HEADER */}
      <Animated.View
        style={[
          styles.headerContainer,
          {
            transform: [{ translateY }],
            opacity,
          },
        ]}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Discover</Text>
        </View>

        {/* SEARCH */}
        <View style={styles.searchContainer}>
          <View style={styles.bar}>
            <Search size={18} color="#7887A5" />

            <TextInput
              placeholder="Search blogs..."
              placeholderTextColor="#7887A5"
              value={search}
              onChangeText={searchBlogs}
              style={styles.input}
            />

            {search !== "" && (
              <TouchableOpacity onPress={() => searchBlogs("")}>
                <X size={18} color="#7887A5" />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </Animated.View>

      {/* LIST */}
      {loading ? (
        <View style={{ flex: 1, justifyContent: "center" }}>
          <ActivityIndicator size="large" color={colors.green()} />
        </View>
      ) : (
        <Animated.FlatList
          data={blogs}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          scrollEventThrottle={16}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { y: scrollY } } }],
            { useNativeDriver: true }
          )}
          contentContainerStyle={{
            paddingTop: HEADER_HEIGHT + 10,
            paddingBottom: 80,
          }}
          renderItem={({ item }) => (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() =>
                navigation.navigate("Detail", { item })
              }
            >
              <ItemSmall item={item} />
            </TouchableOpacity>
          )}
        />
      )}

    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
  },

  headerContainer: {
    position: "absolute",
    top: 40,
    left: 0,
    right: 0,
    backgroundColor: "#FAFAFA",
    zIndex: 1000,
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
    marginBottom: 10,
  },

  bar: {
    flexDirection: "row",
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "#F0F2F5",
    borderRadius: 12,
    alignItems: "center",
    gap: 10,
  },

  input: {
    flex: 1,
    color: "#000",
    fontFamily: "Poppins-Medium",
    paddingVertical: 0,
  },
});