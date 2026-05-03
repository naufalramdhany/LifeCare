import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import React, { useRef } from "react";
import {
  ArrowLeft,
  Heart,
  Bookmark,
  MessageCircle,
  Share2,
  MoreVertical,
} from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { Image } from "react-native";
import { colors } from "../../assets/theme";

export default function Detail({ route }) {
  const navigation = useNavigation();

  // Ambil data dari screen sebelumnya
  const item = route?.params?.item;

  const scrollY = useRef(new Animated.Value(0)).current;

  // Membatasi scroll hanya sampai 60 (biar animasi tidak berlebihan)
  const diffClampY = Animated.diffClamp(scrollY, 0, 60);

  // Animasi header naik ke atas (hilang saat scroll)
  const headerY = diffClampY.interpolate({
    inputRange: [0, 60],
    outputRange: [0, -60],
  });

  // Animasi bottom bar turun (ikut menghilang)
  const bottomBarY = diffClampY.interpolate({
    inputRange: [0, 60],
    outputRange: [0, 60],
  });

  // Jika tidak ada data, jangan render apa-apa
  if (!item) return null;

  return (
    <SafeAreaView style={styles.container}>
      
      <Animated.View
        style={[styles.header, { transform: [{ translateY: headerY }] }]}
      >
        {/* Tombol back */}
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color={colors.grey(0.6)} size={24} />
        </TouchableOpacity>

        {/* Icon kanan */}
        <View style={{ flexDirection: "row", gap: 20 }}>
          <Share2 color={colors.grey(0.6)} size={24} />
          <MoreVertical color={colors.grey(0.6)} size={24} />
        </View>
      </Animated.View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}

        // Menghubungkan scroll ke Animated value
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true } // performa lebih smooth
        )}

        contentContainerStyle={styles.scroll}
      >
        {/* Gambar utama */}
        <Image source={{ uri: item.image }} style={styles.image} />

        {/* Meta data */}
        <View style={styles.meta}>
          <Text style={styles.category}>{item.category}</Text>
          <Text style={styles.date}>{item.date}</Text>
        </View>

        {/* Judul */}
        <Text style={styles.title}>{item.title}</Text>

        {/* Isi konten */}
        <Text style={styles.content}>
          {item.content || "Konten belum tersedia"}
        </Text>
      </Animated.ScrollView>

      <Animated.View
        style={[styles.bottomBar, { transform: [{ translateY: bottomBarY }] }]}
      >
        {/* Like */}
        <View style={styles.row}>
          <Heart size={24} color="#888" />
          <Text style={styles.info}>{item.comment}</Text>
        </View>

        {/* Comment */}
        <View style={styles.row}>
          <MessageCircle size={24} color="#888" />
          <Text style={styles.info}>{item.comment}</Text>
        </View>

        {/* Bookmark */}
        <Bookmark size={24} color="#888" />
      </Animated.View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
  },

  // Header absolute supaya bisa dianimasikan
  header: {
    position: "absolute",
    top: 30,
    left: 0,
    right: 0,
    zIndex: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: "#FFF",
  },

  // Container scroll
  scroll: {
    paddingTop: 50, // kasih jarak dari header
    paddingHorizontal: 20,
    paddingBottom: 100, // supaya tidak ketutup bottom bar
  },

  image: {
    width: "100%",
    height: 200,
    borderRadius: 15,
  },

  meta: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  category: {
    color: "#2ECC71",
    fontSize: 12,
    fontFamily: "Poppins-SemiBold",
  },

  date: {
    color: "#888",
    fontSize: 11,
    fontFamily: "Poppins-Medium",
  },

  title: {
    fontSize: 16,
    fontFamily: "Poppins-Bold",
    marginTop: 10,
    color: "#0F0F0F",
  },

  content: {
    marginTop: 12,
    fontSize: 13,
    lineHeight: 20,
    color: "#333",
    fontFamily: "Poppins-Regular",
  },

  // Bottom bar fixed di bawah
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#FFF",
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: "#EEE",
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  info: {
    fontSize: 12,
    color: "#888",
    fontFamily: "Poppins-SemiBold",
  },
});