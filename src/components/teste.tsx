import React, { useCallback, useRef } from "react";
import { Text, StyleSheet } from "react-native";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import { BottomSheetModal, BottomSheetModalProvider, BottomSheetView as BottomSheetModalView } from "@gorhom/bottom-sheet";

const AppTeste = () => {
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);

  const handleSheetChanges = useCallback((index: number) => {
    console.log("handleSheetChanges", index);
  }, []);

  // Abre automaticamente ao montar
  React.useEffect(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  return (
    <BottomSheetModal
      ref={bottomSheetModalRef}
      index={0}
      snapPoints={["25%", "50%"]}
      onChange={handleSheetChanges}
    >
      <BottomSheetModalView style={styles.contentContainer}>
        <Text>Awesome 🎉</Text>
      </BottomSheetModalView>
    </BottomSheetModal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "grey",
  },
  contentContainer: {
    flex: 1,
    padding: 36,
    alignItems: "center",
  },
});

export default AppTeste;
