import React, { useState, useRef } from "react";

import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Animated,
  Alert,
  Image,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import {
  ArrowLeft,
  MoreVertical,
  Share2,
  Heart,
  MessageCircle,
  Bookmark,
} from "lucide-react-native";

import { useNavigation, useRoute } from "@react-navigation/native";

import { colors } from "../../assets/theme";
import { formatDate } from "../utils/formatDate";
import { formatNumber } from "../utils/formatNumber";

const API_URL =
  "https://6a01af0736fb6ad04de177e8.mockapi.io/articles";

export default function Detail() {
  const navigation = useNavigation();
  const route = useRoute();

  const item = route?.params?.item;

  const [showMenu, setShowMenu] = useState(false);

  const scrollY = useRef(new Animated.Value(0)).current;

  const diffClampY = Animated.diffClamp(scrollY, 0, 60);

  const headerY = diffClampY.interpolate({
    inputRange: [0, 60],
    outputRange: [0, -60],
  });

  const bottomBarY = diffClampY.interpolate({
    inputRange: [0, 60],
    outputRange: [0, 60],
  });

  if (!item) return null;

  const handleDelete = async () => {
    try {
      await fetch(`${API_URL}/${item.id}`, {
        method: "DELETE",
      });

      setShowMenu(false);

      navigation.goBack();

      // optional notif setelah balik
      setTimeout(() => {
        Alert.alert("Success", "Post berhasil dihapus");
      }, 300);

    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Gagal menghapus post");
    }
  };

  return (
    <SafeAreaView style={styles.container}>

      {/* HEADER */}
      <Animated.View
        style={[
          styles.header,
          { transform: [{ translateY: headerY }] },
        ]}
      >
        {/* BACK */}
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color={colors.grey(0.6)} size={24} />
        </TouchableOpacity>

        {/* RIGHT ICON */}
        <View style={{ flexDirection: "row", gap: 20 }}>
          <Share2 color={colors.grey(0.6)} size={24} />

          <TouchableOpacity
            onPress={() => setShowMenu(!showMenu)}
          >
            <MoreVertical
              color={colors.grey(0.6)}
              size={24}
            />
          </TouchableOpacity>
        </View>

        {/* MENU POPUP */}
        {showMenu && (
          <View style={styles.popupMenu}>

            {/* EDIT */}
            <TouchableOpacity
              style={styles.popupItem}
              onPress={() => {
                setShowMenu(false);
                navigation.navigate("EditPost", { item });
              }}
            >
              <Text style={styles.popupText}>Edit</Text>
            </TouchableOpacity>

            {/* DELETE */}
            <TouchableOpacity
              style={styles.popupItem}
              onPress={() => {
                setShowMenu(false);

                Alert.alert(
                  "Delete Post",
                  "Yakin ingin menghapus post ini?",
                  [
                    { text: "Cancel", style: "cancel" },
                    {
                      text: "Delete",
                      style: "destructive",
                      onPress: handleDelete,
                    },
                  ]
                );
              }}
            >
              <Text style={[styles.popupText, { color: "red" }]}>
                Delete
              </Text>
            </TouchableOpacity>

          </View>
        )}
      </Animated.View>

      {/* CONTENT */}
      <Animated.ScrollView
        onScroll={Animated.event(
          [
            {
              nativeEvent: {
                contentOffset: { y: scrollY },
              },
            },
          ],
          { useNativeDriver: true }
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <Image
          source={{ uri: item.image }}
          style={styles.image}
        />

        <View style={styles.meta}>
          <Text style={styles.category}>
            {item.category}
          </Text>

          <Text style={styles.date}>
            {formatDate(item.createdAt || item.date)}
          </Text>
        </View>

        <Text style={styles.title}>
          {item.title}
        </Text>

        <Text style={styles.content}>
          {item.description || "Konten belum tersedia"}
        </Text>
      </Animated.ScrollView>

      {/* BOTTOM BAR */}
      <Animated.View
        style={[
          styles.bottomBar,
          { transform: [{ translateY: bottomBarY }] },
        ]}
      >
        <View style={styles.row}>
          <Heart size={24} color="#888" />
          <Text style={styles.info}>
            {formatNumber(item.totalLikes || 0)}
          </Text>
        </View>

        <View style={styles.row}>
          <MessageCircle size={24} color="#888" />
          <Text style={styles.info}>
            {formatNumber(item.totalComments || 0)}
          </Text>
        </View>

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

  // HEADER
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

  // SCROLL
  scroll: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 100,
  },

  // IMAGE
  image: {
    width: "100%",
    height: 200,
    borderRadius: 15,
  },

  // META
  meta: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  category: {
    color: colors.green(),
    fontSize: 12,
    fontFamily: "Poppins-SemiBold",
  },

  date: {
    color: "#888",
    fontSize: 11,
    fontFamily: "Poppins-Medium",
  },

  // TITLE
  title: {
    fontSize: 16,
    fontFamily: "Poppins-Bold",
    marginTop: 10,
    color: "#0F0F0F",
  },

  // CONTENT
  content: {
    marginTop: 12,
    fontSize: 13,
    lineHeight: 22,
    color: "#333",
    fontFamily: "Poppins-Regular",
  },

  // BOTTOM BAR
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

  // POPUP MENU
  popupMenu: {
    position: "absolute",
    top: 55,
    right: 20,

    width: 140,

    backgroundColor: "#FFF",

    borderRadius: 14,

    paddingVertical: 6,

    elevation: 6,

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.15,
    shadowRadius: 6,

    zIndex: 999,
  },

  popupItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },

  popupText: {
    fontSize: 14,
    fontFamily: "Poppins-Medium",
    color: "#0F0F0F",
  },
});