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
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ImagePlus, ArrowLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../../assets/theme";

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

  // State untuk title
  const [title, setTitle] = useState("");

  // State untuk description
  const [description, setDescription] = useState("");

  // State kategori yang dipilih
  const [selectedCategory, setSelectedCategory] =
    useState("Healthy");

  return (
    <SafeAreaView style={styles.container}>

      <StatusBar
        barStyle="dark-content"
        backgroundColor={colors.white()}
      />

      <View style={styles.header}>

        {/* Tombol kembali */}
        <Pressable onPress={() => navigation.goBack()}>
          <ArrowLeft size={24} color={colors.black()} />
        </Pressable>

        {/* Judul halaman */}
        <Text style={styles.headerTitle}>
          Write New Post
        </Text>

        {/* Spacer agar title tetap center */}
        <View style={{ width: 24 }} />
      </View>

      {/* ScrollView agar halaman bisa discroll */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >

        <View style={styles.inputGroup}>

          {/* Label input */}
          <Text style={styles.label}>Title</Text>

          {/* Card input */}
          <View style={styles.card}>

            {/* Input judul */}
            <TextInput
              placeholder="Masukkan judul post"
              placeholderTextColor={colors.grey(0.5)}
              value={title}
              onChangeText={setTitle}
              style={styles.input}
            />
          </View>
        </View>

        <View style={styles.inputGroup}>

          {/* Label */}
          <Text style={styles.label}>Description</Text>

          {/* Card textarea */}
          <View style={[styles.card, styles.descriptionCard]}>

            {/* Textarea */}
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

        <View style={styles.inputGroup}>

          {/* Label */}
          <Text style={styles.label}>Category</Text>

          {/* Container kategori */}
          <View style={styles.categoryContainer}>

            {/* Looping kategori */}
            {categoryData.map((item, index) => {

              // Mengecek apakah kategori aktif
              const active =
                item === selectedCategory;

              return (
                <Pressable
                  key={index}

                  // Saat ditekan kategori berubah
                  onPress={() =>
                    setSelectedCategory(item)
                  }

                  // Style aktif & tidak aktif
                  style={[
                    styles.categoryItem,
                    active &&
                      styles.categoryItemActive,
                  ]}
                >

                  {/* Text kategori */}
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

        <Pressable style={styles.uploadBox}>

          {/* Icon upload */}
          <ImagePlus
            size={30}
            color={colors.green()}
          />

          {/* Text upload */}
          <Text style={styles.uploadText}>
            Upload Thumbnail
          </Text>
        </Pressable>

        <Pressable style={styles.button}>

          {/* Text button */}
          <Text style={styles.buttonText}>
            Publish
          </Text>
        </Pressable>

      </ScrollView>
    </SafeAreaView>
  );
};

// Export component
export default AddPost;

const styles = StyleSheet.create({

  // Container utama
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

  // Text title header
  headerTitle: {
    fontSize: 18,
    fontFamily: "Poppins-Bold",
    color: colors.green(),
  },

  inputGroup: {
    marginBottom: 18,
  },

  // Label input
  label: {
    fontSize: 14,
    fontFamily: "Poppins-SemiBold",
    color: colors.green(),
    marginBottom: 10,
  },

  // Card input
  card: {
    backgroundColor: "#F7F8FA",
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: colors.grey(0.2),
  },

  // Input text
  input: {
    fontSize: 14,
    fontFamily: "Poppins-Regular",
    color: colors.black(),
  },

  // Tinggi khusus textarea
  descriptionCard: {
    height: 180,
  },

  // Style textarea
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

  // Item kategori
  categoryItem: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 30,
    backgroundColor: "#F1F3F5",
  },

  // Style kategori aktif
  categoryItemActive: {
    backgroundColor: colors.green(),
  },

  // Text kategori
  categoryText: {
    fontSize: 13,
    fontFamily: "Poppins-Medium",
    color: colors.grey(),
  },

  // Text kategori aktif
  categoryTextActive: {
    color: colors.white(),
  },

  uploadBox: {
    height: 150,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: colors.green(),
    borderRadius: 20,

    justifyContent: "center",
    alignItems: "center",
    gap: 12,

    backgroundColor: "#F8FFFB",
    marginTop: 10,
  },

  // Text upload
  uploadText: {
    fontSize: 14,
    fontFamily: "Poppins-SemiBold",
    color: colors.green(),
  },

  button: {
    backgroundColor: colors.green(),
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 24,
    marginBottom: 30,
  },

  // Text button
  buttonText: {
    fontSize: 15,
    fontFamily: "Poppins-Bold",
    color: colors.white(),
  },
});