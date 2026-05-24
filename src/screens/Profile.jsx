import React, { useState, useCallback } from "react";

import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  RefreshControl,
  Alert,
  Modal,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { LogOut, Plus } from "lucide-react-native";
import { useNavigation, useFocusEffect } from "@react-navigation/native";

import colors from "../../assets/theme/colors";
import { formatDate } from "../utils/formatDate";
import { supabase } from "../libs/supabase";

export default function Profile() {
  const navigation = useNavigation();

  const [profileData, setProfileData] = useState(null);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [showLogoutModal, setShowLogoutModal] = useState(false);

  // ================= PROFILE =================
  const getDataProfile = async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const { data, error } = await supabase
          .from("users")
          .select("*")
          .eq("id", user.id)
          .single();

        if (error) throw error;

        setProfileData(data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // ================= ARTICLES =================
  const getArticles = async () => {
    try {
      const { data, error } = await supabase
        .from("blogs")
        .select("*");

      if (error) throw error;

      setArticles(data.reverse());
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  // ================= REFRESH =================
  const onRefresh = useCallback(() => {
    setRefreshing(true);

    setTimeout(() => {
      getArticles();
      getDataProfile();
      setRefreshing(false);
    }, 1000);
  }, []);

  // ================= FOCUS =================
  useFocusEffect(
    useCallback(() => {
      getArticles();
      getDataProfile();
    }, [])
  );

  // ================= LOGOUT =================
  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;

      setShowLogoutModal(false);

      navigation.reset({
        index: 0,
        routes: [{ name: "Login" }],
      });
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Gagal logout");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <Text style={styles.header}>Profile</Text>

      {/* PROFILE CARD */}
      <View style={styles.card}>
        <View style={styles.row}>
          <Image
            source={{
              uri:
                profileData?.photo_url ||
                "https://picsum.photos/200",
            }}
            style={styles.avatar}
          />

          <View style={{ flex: 1 }}>
            <Text style={styles.name}>
              {profileData?.full_name || "User"}
            </Text>

            <Text style={styles.email}>
              {profileData?.email || "-"}
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => setShowLogoutModal(true)}
          >
            <LogOut size={22} color="red" />
          </TouchableOpacity>
        </View>
      </View>

      {/* SECTION */}
      <Text style={styles.section}>My Blogs</Text>

      {/* LIST */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        }
      >
        <View style={styles.articleContainer}>
          {loading ? (
            <ActivityIndicator size="large" color={colors.green()} />
          ) : (
            articles.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.articleCard}
                onPress={() =>
                  navigation.navigate("Detail", { item })
                }
              >
                <Image
                  source={{
                    uri: item.image || "https://picsum.photos/300/300",
                  }}
                  style={styles.articleImage}
                />

                <View style={styles.articleContent}>
                  <Text style={styles.category}>
                    {item.category}
                  </Text>

                  <Text numberOfLines={2} style={styles.articleTitle}>
                    {item.title}
                  </Text>

                  <Text style={styles.date}>
                    {formatDate(item.createdAt)}
                  </Text>
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>

      {/* FLOAT BUTTON */}
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => navigation.navigate("AddPost")}
      >
        <Plus size={26} color="#FFF" />
      </TouchableOpacity>

      {/* ================= LOGOUT MODAL ================= */}
      <Modal
        transparent
        animationType="fade"
        visible={showLogoutModal}
        onRequestClose={() => setShowLogoutModal(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.modal}>

            <Text style={styles.modalTitle}>
              Logout
            </Text>

            <Text style={styles.modalText}>
              Apakah kamu yakin ingin keluar dari akun ini?
            </Text>

            <TouchableOpacity
              style={styles.logoutBtn}
              onPress={handleLogout}
            >
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setShowLogoutModal(false)}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>

          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F7FB",
    paddingHorizontal: 20,
    marginBottom: -40,
  },

  header: {
    fontSize: 22,
    fontFamily: "Poppins-ExtraBold",
    color: colors.green(),
    marginVertical: 12,
  },

  card: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 18,

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  avatar: {
    width: 55,
    height: 55,
    borderRadius: 14,
    backgroundColor: "#EEE",
  },

  name: {
    fontSize: 15,
    fontFamily: "Poppins-Bold",
    color: "#0F0F0F",
  },

  email: {
    fontSize: 12,
    fontFamily: "Poppins-Regular",
    color: "#777",
  },

  section: {
    fontSize: 15,
    fontFamily: "Poppins-Bold",
    color: colors.green(),
    marginBottom: 12,
  },

  articleContainer: {
    gap: 12,
  },

  articleCard: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    borderRadius: 14,
    padding: 10,

    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },

  articleImage: {
    width: 85,
    height: 85,
    borderRadius: 12,
    backgroundColor: "#EEE",
  },

  articleContent: {
    flex: 1,
    paddingHorizontal: 10,
    justifyContent: "center",
    gap: 4,
  },

  category: {
    fontSize: 11,
    color: colors.green(),
    fontFamily: "Poppins-SemiBold",
  },

  articleTitle: {
    fontSize: 13,
    fontFamily: "Poppins-Bold",
    color: "#0F0F0F",
  },

  date: {
    fontSize: 10,
    color: "#888",
    fontFamily: "Poppins-Regular",
  },

  floatingButton: {
    position: "absolute",
    bottom: 65,
    right: 20,

    width: 58,
    height: 58,
    borderRadius: 18,

    backgroundColor: colors.green(),
    justifyContent: "center",
    alignItems: "center",

    elevation: 6,
  },
overlay: {
  flex: 1,
  backgroundColor: "rgba(0,0,0,0.5)",
  justifyContent: "center",
  alignItems: "center",
},

modal: {
  width: "80%",
  backgroundColor: "#FFF",
  borderRadius: 16,
  padding: 20,
  alignItems: "center",
  gap: 10,
},

modalTitle: {
  fontSize: 16,
  fontFamily: "Poppins-Bold",
  color: "#0F0F0F",
},

modalText: {
  fontSize: 12,
  color: "#666",
  textAlign: "center",
  fontFamily: "Poppins-Regular",
},

logoutBtn: {
  backgroundColor: "red",
  paddingVertical: 10,
  paddingHorizontal: 30,
  borderRadius: 10,
  marginTop: 10,
},

logoutText: {
  color: "#FFF",
  fontFamily: "Poppins-SemiBold",
},

cancelText: {
  marginTop: 10,
  color: "#555",
  fontFamily: "Poppins-Medium",
},
});