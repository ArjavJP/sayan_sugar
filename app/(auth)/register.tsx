import { useRouter } from "expo-router";
import AuthLayout from "../../components/auth/AuthLayout";
import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";
import AuthSwitchLink from "../../components/auth/AuthSwitchLink";

export default function RegisterScreen() {
  const router = useRouter();

  return (
    <AuthLayout title="Create account" subtitle="Register to get started">
      <AuthInput label="Full name" placeholder="John Doe" autoCapitalize="words" />
      <AuthInput label="Email" placeholder="you@example.com" keyboardType="email-address" />
      <AuthInput label="Password" placeholder="Create a password" secureTextEntry />
      <AuthInput label="Confirm password" placeholder="Repeat password" secureTextEntry />

      <AuthButton title="Register" onPress={() => router.replace("/login")} />

      <AuthSwitchLink text="Already have an account?" linkText="Login" href="/login" />
    </AuthLayout>
  );
}
