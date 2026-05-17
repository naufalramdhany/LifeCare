import React, {
  useState,
  useCallback,
} from "react";

import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  RefreshControl,
} from "react-native";

import { SafeAreaView }
from "react-native-safe-area-context";

import {
  Settings,
  Plus,
} from "lucide-react-native";

import {
  useNavigation,
  useFocusEffect,
} from "@react-navigation/native";

import colors
from "../../assets/theme/colors";

import axios from "axios";

// PROFILE DATA
import { profile }
from "../data/profile";

// UTILS
import { formatDate }
from "../utils/formatDate";

export default function Profile() {

  const navigation =
    useNavigation();

  const [articles, setArticles] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [refreshing,
    setRefreshing] =
    useState(false);

  // GET ARTICLES
  const getArticles =
    async () => {

      try {

        const response =
          await axios.get(
            "https://6a01af0736fb6ad04de177e8.mockapi.io/articles"
          );

        // terbaru di atas
        setArticles(
          response.data.reverse()
        );

        setLoading(false);

      } catch (error) {

        console.log(error);

        setLoading(false);
      }
    };

  // REFRESH
  const onRefresh =
    useCallback(() => {

      setRefreshing(true);

      setTimeout(() => {

        getArticles();

        setRefreshing(false);

      }, 1200);

    }, []);

  // AUTO REFRESH
  useFocusEffect(
    useCallback(() => {
      getArticles();
    }, [])
  );

  return (
    <SafeAreaView
      style={styles.container}
    >

      {/* HEADER */}
      <Text style={styles.header}>
        Profile
      </Text>

      {/* PROFILE CARD */}
      <View style={styles.card}>

        <View style={styles.row}>

          <Image
            source={{
              uri: profile.image,
            }}
            style={styles.avatar}
          />

          <View style={{ flex: 1 }}>

            <Text style={styles.name}>
              {profile.name}
            </Text>

            <Text style={styles.email}>
              {profile.email}
            </Text>

          </View>

          <Settings
            size={20}
            color="#0F0F0F"
          />

        </View>

      </View>

      {/* TITLE */}
      <Text style={styles.section}>
        My Articles
      </Text>

      {/* LIST */}
      <ScrollView
        showsVerticalScrollIndicator={
          false
        }

        contentContainerStyle={{
          paddingBottom: 120,
        }}

        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        }
      >

        <View style={styles.articleContainer}>

          {loading ? (

            <ActivityIndicator
              size="large"
              color={colors.green()}
            />

          ) : (

            articles.map(
              (item, index) => (

                <TouchableOpacity
                  key={index}

                  activeOpacity={0.8}

                  style={styles.articleCard}

                  onPress={() =>
                    navigation.navigate(
                      "Detail",
                      { item }
                    )
                  }
                >

                  {/* IMAGE LEFT */}
                  <Image
                    source={{
                      uri:
                        item.image &&
                        item.image.startsWith(
                          "http"
                        )
                          ? item.image
                          : "https://picsum.photos/300/300",
                    }}

                    resizeMode="cover"

                    style={
                      styles.articleImage
                    }
                  />

                  {/* CONTENT RIGHT */}
                  <View
                    style={
                      styles.articleContent
                    }
                  >

                    {/* CATEGORY */}
                    <Text
                      style={
                        styles.category
                      }
                    >
                      {item.category}
                    </Text>

                    {/* TITLE */}
                    <Text
                      numberOfLines={2}

                      style={
                        styles.articleTitle
                      }
                    >
                      {item.title}
                    </Text>

                    {/* DATE */}
                    <Text
                      style={
                        styles.date
                      }
                    >
                      {formatDate(
                        item.createdAt
                      )}
                    </Text>

                  </View>

                </TouchableOpacity>
              )
            )
          )}

        </View>

      </ScrollView>

      {/* FLOATING BUTTON */}
      <TouchableOpacity
        activeOpacity={0.8}

        style={
          styles.floatingButton
        }

        onPress={() =>
          navigation.navigate(
            "AddPost"
          )
        }
      >

        <Plus
          size={24}
          color="#FFFFFF"
        />

      </TouchableOpacity>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
    paddingHorizontal: 24,
  },

  // HEADER
  header: {
    fontSize: 20,
    fontFamily:
      "Poppins-ExtraBold",

    color: colors.green(),

    marginVertical: 10,
  },

  // PROFILE CARD
  card: {
    backgroundColor: "#FFFFFF",

    borderRadius: 16,

    padding: 16,

    marginBottom: 20,

    shadowColor: "#000",

    shadowOpacity: 0.05,

    shadowRadius: 5,

    elevation: 2,
  },

  row: {
    flexDirection: "row",

    alignItems: "center",

    gap: 12,
  },

  avatar: {
    width: 55,
    height: 55,

    borderRadius: 12,
  },

  name: {
    fontSize: 15,

    fontFamily:
      "Poppins-Bold",

    color: "#0F0F0F",
  },

  email: {
    fontSize: 12,

    fontFamily:
      "Poppins-Regular",

    color: "#7887A5",
  },

  // SECTION
  section: {
    fontSize: 14,

    fontFamily:
      "Poppins-SemiBold",

    color: colors.green(),

    marginBottom: 14,
  },

  // ARTICLE CONTAINER
  articleContainer: {
    gap: 14,
  },

  // CARD ARTICLE
  articleCard: {
    backgroundColor: "#FFF",

    borderRadius: 14,

    overflow: "hidden",

    flexDirection: "row",

    alignItems: "center",

    padding: 8,

    elevation: 4,

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.08,

    shadowRadius: 4,
  },

  // IMAGE
  articleImage: {
    width: 95,
    height: 95,

    borderRadius: 14,

    backgroundColor: "#EEE",
  },

  // CONTENT
  articleContent: {
    flex: 1,

    paddingHorizontal: 12,

    justifyContent: "center",

    gap: 5,
  },

  // CATEGORY
  category: {
    fontSize: 11,

    fontFamily:
      "Poppins-SemiBold",

    color: colors.green(),
  },

  // TITLE
  articleTitle: {
    fontSize: 13,

    fontFamily:
      "Poppins-Bold",

    color: "#0F0F0F",
  },

  // DATE
  date: {
    fontSize: 10,

    color: "#888",

    fontFamily:
      "Poppins-Regular",
  },

  // FLOATING BUTTON
  floatingButton: {
    position: "absolute",

    bottom: 30,
    right: 24,

    width: 58,
    height: 58,

    borderRadius: 18,

    backgroundColor:
      colors.green(),

    justifyContent: "center",
    alignItems: "center",

    elevation: 6,

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 3,
    },

    shadowOpacity: 0.2,

    shadowRadius: 5,
  },
});