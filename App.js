import { NavigationContainer } from "@react-navigation/native";
import Router from "./src/navigation/Router";
import { fontType } from "./assets/theme";
import { useFonts } from "expo-font";
import { ActionSheetProvider } from "@expo/react-native-action-sheet";
import { BookmarkProvider } from "./src/data/BookmarkContext";
export default function App() {
  const [loaded] = useFonts(fontType);
  if (!loaded) {
    return null;
  }
  return (
    <ActionSheetProvider>
      <BookmarkProvider>
        <NavigationContainer>
          <Router />
        </NavigationContainer>
      </BookmarkProvider>
    </ActionSheetProvider>
  );
}
