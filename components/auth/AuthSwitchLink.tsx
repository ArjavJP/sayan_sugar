import { Text, StyleSheet } from "react-native";
import { Link } from "expo-router";
import { COLORS } from "../../theme/color";

type Props = {
  text: string;
  linkText: string;
  href: string;
};

export default function AuthSwitchLink({ text, linkText, href }: Props) {
  return (
    <Text style={styles.switchText}>
      {text}{" "}
      <Link href={href as any} style={styles.link}>
        {linkText}
      </Link>
    </Text>
  );
}

const styles = StyleSheet.create({
  switchText: {
    marginTop: 14,
    color: COLORS.textMuted,
    fontSize: 13,
    textAlign: "center",
  },
  link: { color: COLORS.link, fontWeight: "700" },
});
