import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
  StatusBar,
  Image,
} from "react-native";

import {
  ArrowLeft,
  Plus,
  ImagePlus,
  Camera,
} from "lucide-react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../../assets/theme";
import { supabase } from "../libs/supabase";
import * as ImagePicker from "expo-image-picker";
import * as ImageManipulator from "expo-image-manipulator";

const AddBlogForm = () => {
  const navigation = useNavigation();

  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);

  const dataCategory = [
    { id: 1, name: "Healthy" },
    { id: 2, name: "Fitness" },
    { id: 3, name: "Nutrition" },
    { id: 4, name: "Lifestyle" },
    { id: 5, name: "Mental Health" },
  ];

  const [blogData, setBlogData] = useState({
    title: "",
    content: "",
    category: {},
  });

  const handleChange = (key, value) => {
    setBlogData({
      ...blogData,
      [key]: value,
    });
  };

  // PICK IMAGE
  const handleImagePick = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert("Permission Required", "Izinkan akses galeri");
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.7,
    });

    if (!result.canceled) {
      const manipulatedResult =
        await ImageManipulator.manipulateAsync(
          result.assets[0].uri,
          [{ resize: { width: 1280, height: 720 } }],
          {
            compress: 0.7,
            format: ImageManipulator.SaveFormat.JPEG,
          }
        );

      setImage(manipulatedResult.uri);
    }
  };

  // CAMERA
  const openCamera = async () => {
    const permissionResult =
      await ImagePicker.requestCameraPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert("Permission Required", "Izinkan akses kamera");
      return;
    }

    let result = await ImagePicker.launchCameraAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.7,
    });

    if (!result.canceled) {
      const manipulatedResult =
        await ImageManipulator.manipulateAsync(
          result.assets[0].uri,
          [{ resize: { width: 1280, height: 720 } }],
          {
            compress: 0.7,
            format: ImageManipulator.SaveFormat.JPEG,
          }
        );

      setImage(manipulatedResult.uri);
    }
  };

  // UPLOAD
  const handleUpload = async () => {
    if (
      !blogData.title ||
      !blogData.content ||
      !blogData.category.name ||
      !image
    ) {
      Alert.alert("Error", "Semua field wajib diisi");
      return;
    }

    try {
      setLoading(true);

      let filename = image.substring(image.lastIndexOf("/") + 1);
      const extension = filename.split(".").pop();
      const name = filename.split(".").slice(0, -1).join(".");

      filename = `${name}_${Date.now()}.${extension}`;

      const fileImage = await fetch(image);
      const arrayBuffer = await fileImage.arrayBuffer();

      const { error: uploadError } = await supabase.storage
        .from("lifecare")
        .upload(filename, arrayBuffer, {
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

      const { error: insertError } = await supabase.from("blogs").insert([
        {
          title: blogData.title,
          category: blogData.category.name,
          image: publicUrl,
          content: blogData.content,
          totalLikes: 0,
          totalComments: 0,
          createdAt: new Date(),
        },
      ]);

      if (insertError) {
        Alert.alert("Error", insertError.message);
        setLoading(false);
        return;
      }

      setLoading(false);
      Alert.alert("Success", "Blog berhasil dibuat");
      navigation.goBack();
    } catch (error) {
      console.log(error);
      Alert.alert("Error", error.message);
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white()} />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color={colors.black()} size={24} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Add Blog</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: 20,
          gap: 16,
          paddingBottom: 120,
        }}
      >
        {/* TITLE */}
        <Text style={styles.label}>Title</Text>
        <View style={styles.card}>
          <TextInput
            placeholder="Input title"
            value={blogData.title}
            onChangeText={(text) => handleChange("title", text)}
            placeholderTextColor={colors.grey(0.5)}
            style={styles.input}
          />
        </View>

        {/* CONTENT */}
        <Text style={styles.label}>Content</Text>
        <View style={styles.card}>
          <TextInput
            placeholder="Write content..."
            value={blogData.content}
            onChangeText={(text) => handleChange("content", text)}
            placeholderTextColor={colors.grey(0.5)}
            multiline
            textAlignVertical="top"
            style={styles.textarea}
          />
        </View>

        {/* CATEGORY */}
        <Text style={styles.label}>Category</Text>
        <View style={styles.card}>
          <View style={styles.categoryContainer}>
            {dataCategory.map((item, index) => {
              const active = item.id === blogData.category.id;

              return (
                <TouchableOpacity
                  key={index}
                  onPress={() =>
                    handleChange("category", {
                      id: item.id,
                      name: item.name,
                    })
                  }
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
                      fontFamily: "Poppins-Medium",
                      fontSize: 12,
                    }}
                  >
                    {item.name}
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
              <Plus
                size={18}
                color="#FFF"
                style={{ transform: [{ rotate: "45deg" }] }}
              />
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.uploadBox}
            onPress={handleImagePick}
          >
            <ImagePlus size={38} color={colors.green()} />
            <Text style={styles.uploadText}>Upload Thumbnail</Text>
          </TouchableOpacity>
        )}

        {/* BUTTON */}
        <View style={{ gap: 12 }}>
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={handleImagePick}
          >
            <ImagePlus size={18} color={colors.green()} />
            <Text style={styles.secondaryText}>Gallery</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={openCamera}
          >
            <Camera size={18} color={colors.green()} />
            <Text style={styles.secondaryText}>Camera</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* BOTTOM BUTTON */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity style={styles.button} onPress={handleUpload}>
          <Text style={styles.buttonText}>Publish Blog</Text>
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

export default AddBlogForm;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F8F8" },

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

  card: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#EEE",
  },

  label: {
    fontSize: 13,
    marginBottom: 8,
    marginTop: 6,
    color: colors.grey(0.6),
    fontFamily: "Poppins-Medium",
  },

  input: {
    fontSize: 15,
    color: "#111",
    fontFamily: "Poppins-SemiBold",
  },

  textarea: {
    minHeight: 150,
    fontSize: 14,
    lineHeight: 22,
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
    height: 200,
    borderRadius: 18,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: colors.green(),
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFF",
    gap: 10,
  },

  uploadText: {
    fontSize: 14,
    color: colors.green(),
    fontFamily: "Poppins-SemiBold",
  },

  image: {
    width: "100%",
    height: 200,
    borderRadius: 18,
  },

  removeButton: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 30,
    height: 30,
    borderRadius: 50,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  secondaryButton: {
    backgroundColor: "#FFF",
    borderRadius: 14,
    paddingVertical: 14,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
    borderWidth: 1,
    borderColor: "#EEE",
  },

  secondaryText: {
    color: colors.green(),
    fontSize: 14,
    fontFamily: "Poppins-SemiBold",
  },

  bottomContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: "#FFF",
    borderTopWidth: 1,
    borderTopColor: "#EEE",
  },

  button: {
    backgroundColor: colors.green(),
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFF",
    fontSize: 15,
    fontFamily: "Poppins-SemiBold",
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