import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { HomeScreen } from "@screens/Home/Home";
import { ProfileScreen } from "@screens/Profile/Profile";
import { BottomRoutes } from "src/constants/routes";
import { BottomTabParamList } from "src/types/RootStackParamList";

const Tab = createBottomTabNavigator<BottomTabParamList>();

export default function BottomTab() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name={BottomRoutes.HOME} component={HomeScreen} />
      <Tab.Screen name={BottomRoutes.PROFILE} component={ProfileScreen} />
    </Tab.Navigator>
  );
}
