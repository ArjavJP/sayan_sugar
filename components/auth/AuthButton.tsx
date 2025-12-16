import { Pressable, Text, StyleSheet } from "react-native";
import { COLORS } from "../../theme/color";

type Props = {
  title: string;
  onPress: () => void;
};

export default function AuthButton({ title, onPress }: Props) {
  return (
    <Pressable style={styles.btn} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    height: 52,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 16,
  },
  text: { color: COLORS.text, fontSize: 16, fontWeight: "700" },
});
