import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { PreloadScreen } from "@screens/Preload/Preload";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import AppStack from "./AppStack";
import { AuthStack } from "./AuthStack";
import { useEffect, useState } from "react";

const Stack = createNativeStackNavigator();

const AppNavigation = () => {
  const [initialLoading, setInitialLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setInitialLoading(false);
      setIsLoggedIn(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: "fade" }}>
      {initialLoading ? (
        <Stack.Screen name="Preload" component={PreloadScreen} />
      ) : isLoggedIn ? (
        <Stack.Screen name="AppStack" component={AppStack} />
      ) : (
        <Stack.Screen name="AuthStack" component={AuthStack} />
      )}
    </Stack.Navigator>
  );
};

export function Routes() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <BottomSheetModalProvider>
        <NavigationContainer>
          <AppNavigation />
        </NavigationContainer>
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  );
}
