import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { LoginScreen } from "@screens/Login/Login";
import { RegisterScreen } from "@screens/Register/Register";
import { AuthRoutes } from "src/constants/routes";
import { AuthStackParamList } from "src/types/RootStackParamList";

const Stack = createNativeStackNavigator<AuthStackParamList>();

export function AuthStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen name={AuthRoutes.SIGN_IN} component={LoginScreen} />
      <Stack.Screen name={AuthRoutes.SIGN_UP} component={RegisterScreen} />
    </Stack.Navigator>
  );
}
