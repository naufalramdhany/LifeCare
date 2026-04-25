import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import React, { useState } from "react";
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
  const item = route?.params?.item;

  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  if (!item) return null;

  return (
    <SafeAreaView style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color={colors.grey(0.6)} size={24} />
        </TouchableOpacity>

        <View style={{ flexDirection: "row", gap: 20 }}>
          <Share2 color={colors.grey(0.6)} size={24} />
          <MoreVertical color={colors.grey(0.6)} size={24} />
        </View>
      </View>

      {/* CONTENT */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <Image source={{ uri: item.image }} style={styles.image} />

        {/* META */}
        <View style={styles.meta}>
          <Text style={styles.category}>{item.category}</Text>
          <Text style={styles.date}>{item.date}</Text>
        </View>

        {/* TITLE */}
        <Text style={styles.title}>{item.title}</Text>

        {/* CONTENT */}
        <Text style={styles.content}>
          {item.content || "Konten belum tersedia"}
        </Text>
      </ScrollView>

      {/* BOTTOM BAR */}
      <View style={styles.bottomBar}>
        <View style={styles.row}>
          <TouchableOpacity onPress={() => setLiked(!liked)}>
            <Heart
              size={24}
              color={liked ? "#2ECC71" : "#888"}
              fill={liked ? "#2ECC71" : "none"}
            />
          </TouchableOpacity>
          <Text style={styles.info}>{item.comment}</Text>
        </View>

        <View style={styles.row}>
          <MessageCircle size={24} color="#888" />
          <Text style={styles.info}>{item.comment}</Text>
        </View>

        <TouchableOpacity onPress={() => setSaved(!saved)}>
          <Bookmark
            size={24}
            color={saved ? "#2ECC71" : "#888"}
            fill={saved ? "#2ECC71" : "none"}
          />
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
  },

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

  scroll: {
    paddingTop: 70,
    paddingHorizontal: 20,
    paddingBottom: 80,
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