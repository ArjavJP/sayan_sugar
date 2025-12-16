import { useRouter } from "expo-router";
import AuthLayout from "../../components/auth/AuthLayout";
import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";
import AuthSwitchLink from "../../components/auth/AuthSwitchLink";

export default function LoginScreen() {
  const router = useRouter();

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to continue">
      <AuthInput label="Email" placeholder="you@example.com" keyboardType="email-address" />
      <AuthInput label="Password" placeholder="••••••••" secureTextEntry />

      <AuthButton title="Login" onPress={() => router.replace("/home")} />

      <AuthSwitchLink
        text="Don't have an account?"
        linkText="Register"
        href="/register"
      />
    </AuthLayout>
  );
}
