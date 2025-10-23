import { useState } from "react";
import { View, Text, Button } from "react-native";
import { Link } from "expo-router";

export default function Home() {

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 10 }}>
      <Text style={{ fontSize: 30, fontWeight: "black" }}>TELA INICIAL</Text>
      <Link href="/telaatividade" asChild>
        <Button title="Ir para a tela das atividades" />
      </Link>

      <Link href="/pokemon" asChild>
        <Button title="Ir para o pokemon" />
      </Link>

            <Link href="/cep" asChild>
        <Button title="Ir para o cep" />
      </Link>

    </View>
  );
}