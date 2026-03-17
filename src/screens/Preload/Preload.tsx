import { Spinner } from "@components/Spinner";
import { View } from "react-native";

export const PreloadScreen = () => {
  return (
    <View className="flex-1 bg-[#ffffff] justify-center items-center">
      <Spinner size={50} thickness={3} />
    </View>
  );
};
