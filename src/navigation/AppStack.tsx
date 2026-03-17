import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AppRoutes } from "src/constants/routes";
import { RootStackParamList } from "src/types/RootStackParamList";
import BottomTab from "./BottomTab";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen name={AppRoutes.BOTTOM_TABS} component={BottomTab} />
    </Stack.Navigator>
  );
}
