import { ScrollView, View, StyleSheet } from "react-native"; // Import komponen dasar untuk layout dan styling
import HealthItem from "./HealthItem"; // Import komponen item (untuk menampilkan 1 data health/blog)
export default function HealthList({ data }) { // Komponen menerima props "data" (array berisi list artikel)

  return (
    <ScrollView>
      <View style={styles.container}>
        {data.map((item) => ( // Loop setiap data untuk ditampilkan
          <>
            <HealthItem key={item.id} item={item} />
            {/* Render komponen HealthItem, item dikirim sebagai props */}
          </>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16, // Jarak dalam container (semua sisi)
    gap: 16, // Jarak antar item (fitur baru React Native, tidak semua versi support)
  },
});