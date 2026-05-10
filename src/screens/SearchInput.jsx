import React, { useState } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  Pressable,
} from "react-native";
import { Search, X } from "lucide-react-native";
import { colors } from "../../assets/theme";

const SearchInput = () => {

  // State untuk menyimpan keyword pencarian
  const [keyword, setKeyword] = useState("");
  return (
    // Container utama search input
    <View style={styles.container}>
      {/* Icon search */}
      <Search size={20} color={colors.grey(0.6)} />
      {/* Input pencarian */}
      <TextInput
        placeholder="Cari artikel..."
        placeholderTextColor={colors.grey(0.5)}
        value={keyword}
        onChangeText={setKeyword}
        style={styles.input}
      />
      {/* Tombol clear hanya muncul jika input tidak kosong */}
      {keyword !== "" && (

        // Tombol untuk menghapus isi input
        <Pressable onPress={() => setKeyword("")}>
          <X size={18} color={colors.grey(0.7)} />
        </Pressable>
      )}
    </View>
  );
};
// Export component
export default SearchInput;
// Kumpulan style
const styles = StyleSheet.create({

  // Style container search bar
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.grey(0.08),
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
    gap: 10,
    marginHorizontal: 20,
    marginTop: 20,
  },
  // Style input text
  input: {
    flex: 1,
    fontSize: 14,
    color: colors.black(),
    fontFamily: "Pjs-Regular",
    paddingVertical: 0,
  },
});