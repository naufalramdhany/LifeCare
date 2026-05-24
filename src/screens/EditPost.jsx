import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  StatusBar,
  Alert,
  ActivityIndicator,
  TouchableOpacity,
  Image,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft, Plus, ImagePlus, Camera } from "lucide-react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { colors } from "../../assets/theme";
import { supabase } from "../libs/supabase";

import * as ImagePicker from "expo-image-picker";
import * as ImageManipulator from "expo-image-manipulator";

const dataCategory = [
  { id: 1, name: "Healthy" },
  { id: 2, name: "Fitness" },
  { id: 3, name: "Nutrition" },
  { id: 4, name: "Lifestyle" },
  { id: 5, name: "Mental Health" },
];

const EditPost = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const item = route.params?.item;

  const [loading, setLoading] = useState(false);

  const [title, setTitle] = useState(item?.title || "");
  const [content, setContent] = useState(item?.content || "");
  const [image, setImage] = useState(item?.image || "");

  const [category, setCategory] = useState(
    item?.category
      ? { id: 0, name: item.category }
      : {}
  );

  // PICK IMAGE
  const handleImagePick = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission Required");
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.7,
    });

    if (!result.canceled) {
      const compressed = await ImageManipulator.manipulateAsync(
        result.assets[0].uri,
        [{ resize: { width: 1280, height: 720 } }],
        {
          compress: 0.7,
          format: ImageManipulator.SaveFormat.JPEG,
        }
      );

      setImage(compressed.uri);
    }
  };

  const openCamera = async () => {
    const permission =
      await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission Required");
      return;
    }

    let result = await ImagePicker.launchCameraAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.7,
    });

    if (!result.canceled) {
      const compressed = await ImageManipulator.manipulateAsync(
        result.assets[0].uri,
        [{ resize: { width: 1280, height: 720 } }],
        {
          compress: 0.7,
          format: ImageManipulator.SaveFormat.JPEG,
        }
      );

      setImage(compressed.uri);
    }
  };

  // UPDATE
  const handleUpdate = async () => {
    if (!title || !content || !category.name || !image) {
      Alert.alert("Error", "Semua field wajib diisi");
      return;
    }

    try {
      setLoading(true);

      let filename = image.substring(image.lastIndexOf("/") + 1);
      const ext = filename.split(".").pop();
      const name = filename.split(".").slice(0, -1).join(".");
      filename = `${name}_${Date.now()}.${ext}`;

      const file = await fetch(image);
      const buffer = await file.arrayBuffer();

      const { error: uploadError } = await supabase.storage
        .from("lifecare")
        .upload(filename, buffer, {
          contentType: "image/jpeg",
          upsert: true,
        });

      if (uploadError) {
        Alert.alert("Error", uploadError.message);
        setLoading(false);
        return;
      }

      const {
        data: { publicUrl },
      } = await supabase.storage
        .from("lifecare")
        .getPublicUrl(filename);

      const { error } = await supabase
        .from("blogs")
        .update({
          title,
          content,
          category: category.name,
          image: publicUrl,
        })
        .eq("id", item.id);

      if (error) {
        Alert.alert("Error", error.message);
        setLoading(false);
        return;
      }

      setLoading(false);
      Alert.alert("Success", "Blog berhasil diupdate");
      navigation.goBack();
    } catch (err) {
      console.log(err);
      Alert.alert("Error", err.message);
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white()} />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft size={24} color={colors.black()} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Edit Blog</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: 120 }}>

        {/* TITLE */}
        <Text style={styles.label}>Title</Text>
        <View style={styles.card}>
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="Title"
            placeholderTextColor={colors.grey(0.5)}
            style={styles.input}
          />
        </View>

        {/* CONTENT */}
        <Text style={styles.label}>Content</Text>
        <View style={styles.card}>
          <TextInput
            value={content}
            onChangeText={setContent}
            placeholder="Content"
            multiline
            placeholderTextColor={colors.grey(0.5)}
            style={styles.textarea}
          />
        </View>

        {/* CATEGORY */}
        <Text style={styles.label}>Category</Text>
        <View style={styles.card}>
          <View style={styles.categoryContainer}>
            {dataCategory.map((itemCat) => {
              const active = itemCat.id === category.id;

              return (
                <TouchableOpacity
                  key={itemCat.id}
                  onPress={() => setCategory(itemCat)}
                  style={[
                    styles.categoryItem,
                    {
                      backgroundColor: active
                        ? colors.green()
                        : "#F3F3F3",
                    },
                  ]}
                >
                  <Text
                    style={{
                      color: active ? "#FFF" : "#111",
                      fontSize: 12,
                      fontFamily: "Poppins-Medium",
                    }}
                  >
                    {itemCat.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* IMAGE */}
        {image ? (
          <View style={{ position: "relative" }}>
            <Image source={{ uri: image }} style={styles.image} />

            <TouchableOpacity
              style={styles.removeButton}
              onPress={() => setImage(null)}
            >
              <Plus size={18} color="#FFF" style={{ transform: [{ rotate: "45deg" }] }} />
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.uploadBox} onPress={handleImagePick}>
            <ImagePlus size={38} color={colors.green()} />
            <Text style={styles.uploadText}>Upload Image</Text>
          </TouchableOpacity>
        )}

        {/* BUTTONS */}
        <View style={{ gap: 12 }}>
          <TouchableOpacity style={styles.secondaryButton} onPress={handleImagePick}>
            <ImagePlus size={18} color={colors.green()} />
            <Text style={styles.secondaryText}>Gallery</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} onPress={openCamera}>
            <Camera size={18} color={colors.green()} />
            <Text style={styles.secondaryText}>Camera</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* BOTTOM BUTTON */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity style={styles.button} onPress={handleUpdate}>
          <Text style={styles.buttonText}>
            {loading ? "Updating..." : "Update Blog"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* LOADING */}
      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={colors.green()} />
        </View>
      )}
    </SafeAreaView>
  );
};

export default EditPost;

/* ================= STYLE ================= */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F8F8",
  },

  header: {
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    backgroundColor: "#FFF",
    borderBottomWidth: 1,
    borderBottomColor: "#EEE",
  },

  headerTitle: {
    fontSize: 18,
    fontFamily: "Poppins-Bold",
    color: colors.green(),
  },

  label: {
    fontSize: 13,
    marginBottom: 8,
    marginTop: 6,
    color: colors.grey(0.6),
    fontFamily: "Poppins-Medium",
  },

  card: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#EEE",
  },

  input: {
    fontSize: 15,
    color: "#111",
    fontFamily: "Poppins-SemiBold",
  },

  textarea: {
    minHeight: 120,
    fontSize: 14,
    color: "#111",
    fontFamily: "Poppins-Regular",
  },

  categoryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  categoryItem: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 50,
  },

  uploadBox: {
    height: 180,
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.green(),
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFF",
  },

  uploadText: {
    fontSize: 14,
    color: colors.green(),
    fontFamily: "Poppins-SemiBold",
  },

  image: {
    width: "100%",
    height: 200,
    borderRadius: 16,
  },

  removeButton: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderRadius: 20,
    padding: 6,
  },

  secondaryButton: {
    flexDirection: "row",
    gap: 8,
    padding: 14,
    borderWidth: 1,
    borderColor: "#EEE",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF",
  },

  secondaryText: {
    color: colors.green(),
    fontSize: 14,
    fontFamily: "Poppins-SemiBold",
  },

  bottomContainer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 20,
    backgroundColor: "#FFF",
    borderTopWidth: 1,
    borderTopColor: "#EEE",
  },

  button: {
    backgroundColor: colors.green(),
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFF",
    fontSize: 15,
    fontFamily: "Poppins-Bold",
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