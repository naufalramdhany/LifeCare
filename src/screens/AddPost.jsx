import React, { useState } from "react";

// Import komponen bawaan React Native
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  ScrollView,
  StatusBar,
  Alert,
  ActivityIndicator,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../../assets/theme";
import axios from "axios";

// Data kategori post
const categoryData = [
  "Healthy",
  "Fitness",
  "Nutrition",
  "Lifestyle",
  "Mental Health",
];

const AddPost = () => {

  // Hook navigation
  const navigation = useNavigation();

  // State title
  const [title, setTitle] = useState("");

  // State description
  const [description, setDescription] =
    useState("");

  // State thumbnail URL
  const [thumbnail, setThumbnail] =
    useState("");

  // State category
  const [selectedCategory, setSelectedCategory] =
    useState("Healthy");

  // State loading
  const [loading, setLoading] =
    useState(false);

  // Function publish article
  const handlePublish = async () => {

    // Validasi input
    if (
      !title ||
      !description ||
      !thumbnail
    ) {
      Alert.alert(
        "Error",
        "Semua field wajib diisi"
      );
      return;
    }

    try {

      setLoading(true);

      // POST API
      await axios.post(
        "https://6a01af0736fb6ad04de177e8.mockapi.io/articles",
        {
          title: title,
          description: description,
          category: selectedCategory,
          image: thumbnail,
          totalLikes: "0",
          totalComments: "0",
          createdAt: new Date().toISOString(),
        }
      );

      setLoading(false);

      Alert.alert(
        "Success",
        "Article berhasil dipublish"
      );

      // Reset form
      setTitle("");
      setDescription("");
      setThumbnail("");
      setSelectedCategory("Healthy");

      // Kembali halaman sebelumnya
      navigation.goBack();

    } catch (error) {

      setLoading(false);

      console.log(error);

      Alert.alert(
        "Error",
        "Gagal publish article"
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>

      <StatusBar
        barStyle="dark-content"
        backgroundColor={colors.white()}
      />

      <View style={styles.header}>

        {/* Tombol kembali */}
        <Pressable onPress={() => navigation.goBack()}>
          <ArrowLeft
            size={24}
            color={colors.black()}
          />
        </Pressable>

        {/* Title */}
        <Text style={styles.headerTitle}>
          Write New Post
        </Text>

        {/* Spacer */}
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 40,
        }}
      >

        {/* TITLE */}
        <View style={styles.inputGroup}>

          <Text style={styles.label}>
            Title
          </Text>

          <View style={styles.card}>

            <TextInput
              placeholder="Masukkan judul post"
              placeholderTextColor={colors.grey(0.5)}
              value={title}
              onChangeText={setTitle}
              style={styles.input}
            />
          </View>
        </View>

        {/* DESCRIPTION */}
        <View style={styles.inputGroup}>

          <Text style={styles.label}>
            Description
          </Text>

          <View
            style={[
              styles.card,
              styles.descriptionCard,
            ]}
          >

            <TextInput
              placeholder="Tulis isi postingan..."
              placeholderTextColor={colors.grey(0.5)}
              value={description}
              onChangeText={setDescription}
              multiline
              style={styles.textArea}
            />
          </View>
        </View>

        {/* CATEGORY */}
        <View style={styles.inputGroup}>

          <Text style={styles.label}>
            Category
          </Text>

          <View style={styles.categoryContainer}>

            {categoryData.map((item, index) => {

              const active =
                item === selectedCategory;

              return (
                <Pressable
                  key={index}
                  onPress={() =>
                    setSelectedCategory(item)
                  }
                  style={[
                    styles.categoryItem,
                    active &&
                      styles.categoryItemActive,
                  ]}
                >

                  <Text
                    style={[
                      styles.categoryText,
                      active &&
                        styles.categoryTextActive,
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* THUMBNAIL URL */}
        <View style={styles.inputGroup}>

          <Text style={styles.label}>
            Thumbnail URL
          </Text>

          <View style={styles.card}>

            <TextInput
              placeholder="https://example.com/image.jpg"
              placeholderTextColor={colors.grey(0.5)}
              value={thumbnail}
              onChangeText={setThumbnail}
              style={styles.input}
            />
          </View>
        </View>

        {/* BUTTON */}
        <Pressable
          style={styles.button}
          onPress={handlePublish}
        >

          <Text style={styles.buttonText}>
            {
              loading
                ? "Publishing..."
                : "Publish"
            }
          </Text>
        </Pressable>

      </ScrollView>

      {/* Loading Overlay */}
      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator
            size="large"
            color={colors.green()}
          />
        </View>
      )}

    </SafeAreaView>
  );
};

export default AddPost;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: colors.white(),
    paddingHorizontal: 24,
  },

  header: {
    height: 25,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  headerTitle: {
    fontSize: 18,
    fontFamily: "Poppins-Bold",
    color: colors.green(),
  },

  inputGroup: {
    marginBottom: 18,
  },

  label: {
    fontSize: 14,
    fontFamily: "Poppins-SemiBold",
    color: colors.green(),
    marginBottom: 10,
  },

  card: {
    backgroundColor: "#F7F8FA",
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: colors.grey(0.2),
  },

  input: {
    fontSize: 14,
    fontFamily: "Poppins-Regular",
    color: colors.black(),
  },

  descriptionCard: {
    height: 180,
  },

  textArea: {
    fontSize: 14,
    fontFamily: "Poppins-Regular",
    color: colors.black(),
    textAlignVertical: "top",
  },

  categoryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  categoryItem: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 30,
    backgroundColor: "#F1F3F5",
  },

  categoryItemActive: {
    backgroundColor: colors.green(),
  },

  categoryText: {
    fontSize: 13,
    fontFamily: "Poppins-Medium",
    color: colors.grey(),
  },

  categoryTextActive: {
    color: colors.white(),
  },

  button: {
    backgroundColor: colors.green(),
    paddingVertical: 12,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 7,
  },

  buttonText: {
    fontSize: 15,
    fontFamily: "Poppins-Bold",
    color: colors.white(),
  },

  loadingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
});