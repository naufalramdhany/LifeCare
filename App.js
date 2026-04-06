import { useState } from "react"; // Hook untuk state management
import { ScrollView, StyleSheet, Text, View, StatusBar } from "react-native"; // Komponen UI dasar React Native
import { SafeAreaView } from "react-native-safe-area-context"; // Agar UI tidak kena notch / status bar
import { Bell } from "lucide-react-native"; // Icon bell
import { colors, fontType } from "./assets/theme"; // Theme warna & font
import HealthList from "./src/components/HealthList"; // Komponen list artikel kesehatan
import { useFonts } from "expo-font"; // Hook untuk load custom font
import { blogs } from "./src/data/blogs"; // Data blog
import { CategoryList } from "./src/data/categories"; // Data kategori

export default function App() {
  const [loaded] = useFonts(fontType); 
  // Load font dari assets, return true kalau sudah siap

  const [data, setData] = useState(blogs); 
  // State untuk menyimpan data blog (saat ini masih semua data)

  const [selectedCategory, setSelectedCategory] = useState(1); 
  // State untuk menyimpan kategori yang dipilih (default id = 1)

  if (!loaded) {
    return null; 
    // Jangan render UI sebelum font selesai loading (hindari glitch)
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Container utama aplikasi */}

      <StatusBar barStyle="dark-content" backgroundColor={colors.white()} />
      {/* Status bar dengan warna terang */}

      <View style={styles.header}>
        {/* Header atas */}
        <Text style={styles.title}>LifeCare</Text>
        {/* Judul aplikasi */}

        <Bell color={colors.black()} size={24} />
        {/* Icon notifikasi (belum ada action) */}
      </View>

      <View style={styles.listCategory}>
        {/* Container untuk list kategori */}

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 24 }}
        >
          {/* Scroll horizontal untuk kategori */}

          {CategoryList.map((item) => {
            // Loop semua kategori

            const isActive = item.id === selectedCategory;
            // Cek apakah kategori ini sedang aktif

            return (
              <View
                key={item.id}
                style={[category.item, isActive && category.itemActive]}
                // Style dasar + tambahan jika aktif
              >
                <Text
                  onPress={() => setSelectedCategory(item.id)}
                  // Saat ditekan, ubah kategori aktif
                  // Catatan: onPress di Text (bisa tapi kurang optimal, lebih baik Touchable)

                  style={[category.title, isActive && category.titleActive]}
                  // Style teks + style aktif
                >
                  {item.categoryName}
                  {/* Nama kategori */}
                </Text>
              </View>
            );
          })}
        </ScrollView>
      </View>

      <HealthList data={data} />
      {/* Komponen list, menerima data blog */}
      {/* Catatan: belum ada filtering berdasarkan kategori */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white(), 
    // Background utama putih
  },
  header: {
    paddingHorizontal: 24,
    justifyContent: "space-between", 
    // Judul kiri, icon kanan
    flexDirection: "row",
    alignItems: "center",
    height: 52,
    paddingTop: 8,
    paddingBottom: 4,
    backgroundColor: colors.white(),
  },
  title: {
    fontSize: 20,
    fontFamily: "Poppins-ExtraBold", 
    // Menggunakan custom font
    color: colors.green(),
  },
  listCategory: {
    paddingVertical: 10,
    // Jarak atas bawah kategori
  },
});

const category = StyleSheet.create({
  item: {
    marginRight: 24, 
    // Jarak antar kategori
    paddingBottom: 8,
    borderBottomWidth: 2,
    borderBottomColor: "transparent", 
    // Default tidak ada garis bawah
  },
  itemActive: {
    borderBottomColor: colors.green(), 
    // Jika aktif → garis bawah hijau
  },
  title: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 14,
    color: colors.grey(), 
    // Warna default abu-abu
  },
  titleActive: {
    color: colors.green(), 
    // Jika aktif → warna hijau
  },
});