import { useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Animated,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Search, X } from "lucide-react-native";
import colors from "../../assets/theme/colors";
import ItemSmall from "../components/ItemSmall";
import { blogs } from "../data/blogs";
import { useNavigation } from "@react-navigation/native";

// Tinggi header
const HEADER_HEIGHT = 100;

export default function Discover() {
  const navigation = useNavigation();

  // State search
  const [search, setSearch] = useState("");

  // Filter data berdasarkan title
  const filteredBlogs = blogs.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  // Animasi scroll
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

        {/* SEARCH BAR */}
        <View style={styles.searchContainer}>
          <View style={styles.bar}>
            <Search size={18} color="#7887A5" />

            <TextInput
              placeholder="Search healthy tips..."
              placeholderTextColor="#7887A5"
              value={search}
              onChangeText={setSearch}
              style={styles.input}
            />

            {search !== "" && (
              <TouchableOpacity onPress={() => setSearch("")}>
                <X size={18} color="#7887A5" />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </Animated.View>

      {/* LIST BLOG */}
      <Animated.FlatList
        data={filteredBlogs}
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