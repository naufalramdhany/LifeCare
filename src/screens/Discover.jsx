import { useRef } from "react";
import {
  StyleSheet,
  Text,
  View,
  Animated,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Search } from "lucide-react-native";
import colors from "../../assets/theme/colors";
import ItemSmall from "../components/ItemSmall";
import { blogs } from "../data/blogs";
import { useNavigation } from "@react-navigation/native";

// Tinggi header (dipakai untuk animasi & spacing list)
const HEADER_HEIGHT = 100;

export default function Discover() {
  const navigation = useNavigation();

  // Menyimpan nilai scroll (Animated)
  const scrollY = useRef(new Animated.Value(0)).current;

  // Membatasi nilai scroll biar tidak lebih dari HEADER_HEIGHT
  const clampedScroll = Animated.diffClamp(scrollY, 0, HEADER_HEIGHT);

  // Animasi geser ke atas (header hilang saat scroll)
  const translateY = clampedScroll.interpolate({
    inputRange: [0, HEADER_HEIGHT],
    outputRange: [0, -HEADER_HEIGHT],
    extrapolate: "clamp",
  });

  // Animasi fade out (header menghilang)
  const opacity = clampedScroll.interpolate({
    inputRange: [0, HEADER_HEIGHT],
    outputRange: [1, 0],
    extrapolate: "clamp",
  });

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>

      {/* HEADER dibuat absolute supaya bisa overlap dan dianimasikan */}
      <Animated.View
        style={[
          styles.headerContainer,
          {
            transform: [{ translateY }], // geser header
            opacity, // efek transparan
          },
        ]}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Discover</Text>
        </View>

        {/* Search bar (masih dummy, belum bisa input) */}
        <View style={styles.searchContainer}>
          <View style={styles.bar}>
            <Search size={18} color="#7887A5" />
            <Text style={styles.placeholder}>
              Search healthy tips...
            </Text>
          </View>
        </View>
      </Animated.View>

      {/* LIST DATA BLOG */}
      <Animated.FlatList
        data={blogs}
        keyExtractor={(item) => item.id.toString()} // key wajib untuk list
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16} // biar animasi smooth

        // Menghubungkan scroll ke Animated.Value
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true } // performa lebih bagus
        )}

        contentContainerStyle={{
          paddingTop: HEADER_HEIGHT + 10, // kasih jarak supaya tidak ketutup header
          paddingBottom: 80,
        }}

        // Render tiap item
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate("Detail", { item })} // navigasi ke detail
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

  // Container header (absolute supaya bisa animasi)
  headerContainer: {
    position: "absolute",
    top: 40,
    left: 0,
    right: 0,
    backgroundColor: "#FAFAFA",
    zIndex: 1000, // supaya selalu di atas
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