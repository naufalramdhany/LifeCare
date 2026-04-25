import {
  StyleSheet,
  Text,
  View,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { profile } from "../data/profile";
import { Settings, Bell, Shield, Info, LogOut } from "lucide-react-native";
import colors from "../../assets/theme/colors";


export default function Profile() {
  return (
    <SafeAreaView style={styles.container}>
      
      {/* HEADER */}
      <Text style={styles.header}>Profile</Text>

      {/* CARD PROFILE */}
      <View style={styles.card}>
        <View style={styles.row}>
          <Image source={{ uri: profile.image }} style={styles.avatar} />

          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{profile.name}</Text>
            <Text style={styles.email}>{profile.email}</Text>
          </View>

          <Settings size={20} color="#0F0F0F" />
        </View>
      </View>

      {/* PREFERENCES */}
{/* ACCOUNT & PERSONALIZATION */}
<Text style={styles.section}>Account & Personalization</Text>

<View style={styles.menu}>
  <MenuItem 
    icon={<Bell size={18} />} 
    title="Daily Reminders" 
    sub="Manage alerts & healthy habits" 
  />
  
  <MenuItem 
    icon={<Shield size={18} />} 
    title="Data Protection" 
    sub="Control your personal data" 
  />
  
  <MenuItem 
    icon={<Settings size={18} />} 
    title="App Customization" 
    sub="Theme, layout, and preferences" 
  />
</View>

{/* HELP & INFORMATION */}
<Text style={styles.section}>Help & Information</Text>

<View style={styles.menu}>
  <MenuItem 
    icon={<Info size={18} />} 
    title="User Guide" 
    sub="Learn how to use the app" 
  />
  
  <MenuItem 
    icon={<Info size={18} />} 
    title="About LifeCare" 
    sub="App version and details" 
  />
</View>

      {/* LOGOUT */}
      <View style={styles.logout}>
        <LogOut size={18} color="#E74C3C" />
        <Text style={styles.logoutText}>Log Out</Text>
      </View>

    </SafeAreaView>
  );
}
const MenuItem = ({ icon, title, sub }) => {
  return (
    <View style={styles.menuItem}>
      <View style={styles.icon}>{icon}</View>

      <View style={{ flex: 1 }}>
        <Text style={styles.menuTitle}>{title}</Text>
        <Text style={styles.menuSub}>{sub}</Text>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
    paddingHorizontal: 24,
  },

  header: {
    fontSize: 22,
    fontFamily: "Poppins-ExtraBold",
    color: "#0F0F0F",
    marginVertical: 10,
  },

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
    fontFamily: "Poppins-Bold",
    color: "#0F0F0F",
  },

  email: {
    fontSize: 12,
    fontFamily: "Poppins-Regular",
    color: "#7887A5",
  },

  section: {
    fontSize: 14,
    fontFamily: "Poppins-SemiBold",
    color: colors.green(),
    marginBottom: 10,
  },

  menu: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    marginBottom: 20,
  elevation: 4,

  shadowColor: "#000",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 6,
  },

  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F2F5",
    gap: 12,
  },

  icon: {
    width: 35,
    height: 35,
    borderRadius: 10,
    backgroundColor: "#F0F2F5",
    justifyContent: "center",
    alignItems: "center",
  },

  menuTitle: {
    fontSize: 13,
    fontFamily: "Poppins-SemiBold",
    color: "#0F0F0F",
  },

  menuSub: {
    fontSize: 11,
    fontFamily: "Poppins-Regular",
    color: "#7887A5",
  },

  logout: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 10,
  },

  logoutText: {
    fontSize: 14,
    fontFamily: "Poppins-SemiBold",
    color: "#E74C3C",
  },
});