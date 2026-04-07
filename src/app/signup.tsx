import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { Link } from "expo-router";
import { Image, ScrollView, StyleSheet, Text, View, KeyboardAvoidingView, Platform } from "react-native";

export default function SignUp() {
  return (
    <KeyboardAvoidingView contentContainerStyle={{ flexGrow: 1 }} behavior={Platform.select({ ios: "padding", android: "height" })}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <View style={styles.container}>
            <Image source={require("@/assets/img-02.png")} style={styles.img} />

            <Text style={styles.title}>Cadastrar</Text>
            <Text style={styles.subtitle}>Crie sua conta para continuar.</Text>

            <View style={styles.form}>
              <Input placeholder="Nome" />
              <Input placeholder="E-mail" keyboardType="email-address" />
              <Input placeholder="Senha" secureTextEntry />
              <Input placeholder="Confirmar Senha" secureTextEntry />
              <Button label="Cadastrar" />
            </View>

            <Text style={styles.footerText}>
              Já tem uma conta?{" "}
              <Link href="/" style={styles.footerLink}>
                Faça login aqui.
              </Link>
            </Text>

          </View>
        </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fdfdfd",
    padding: 32,
  },
  img: {
    width: "100%",
    height: 330,
    resizeMode: "contain",
    marginTop: 82,
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: 900,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginTop: 5,
  },
  form: {
    marginTop: 24,
    gap: 12,
  },
  footerText: {
    textAlign: "center",
    marginTop: 24,
    color: "#666",
  },
  footerLink: {
    color: "#007bff",
    fontWeight: 600,
  },
});
