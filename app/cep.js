import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet, Text, TextInput, View, TouchableOpacity } from "react-native";
import { useState } from "react";

async function getCep(cep) {
  const resposta = await fetch(`https://brasilapi.com.br/api/cep/v1/${cep}`);
  if (resposta.ok) {
    const payload = await resposta.json();
    return payload;
  }
  return null;
}

export default function Cep() {
  const [cep, setCep] = useState('');
  const [state, setState] = useState('');
  const [city, setCity] = useState('');
  const [cepPesquisar, setCepPesquisar] = useState('');

  async function carregarCep() {
    const cep = await getCep(cepPesquisar);
    if (cep) {
      setCep(cep.cep);
      setState(cep.state);
      setCity(cep.city);
    } else {
      setCep('');
      setState('');
      setCity('');
      alert("CEP não encontrado");
    }
  }

  return (
    <SafeAreaView style={estilos.container}>
      <Text style={estilos.titulo}>🔍 Buscador de CEP</Text>

      <TextInput
        placeholder="Digite o CEP"
        value={cepPesquisar}
        onChangeText={setCepPesquisar}
        keyboardType="numeric"
        style={estilos.input}
      />

      <TouchableOpacity style={estilos.botao} onPress={carregarCep}>
        <Text style={estilos.textoBotao}>Pesquisar</Text>
      </TouchableOpacity>

      <View style={estilos.resultado}>
        <Text style={estilos.label}>CEP:</Text>
        <Text style={estilos.valor}>{cep}</Text>

        <Text style={estilos.label}>Estado:</Text>
        <Text style={estilos.valor}>{state}</Text>

        <Text style={estilos.label}>Cidade:</Text>
        <Text style={estilos.valor}>{city}</Text>
      </View>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0F4FF",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#003399",
    marginBottom: 30,
    textAlign: "center",
  },
  input: {
    backgroundColor: "#FFFFFF",
    width: "80%",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#C0C0C0",
    fontSize: 16,
    marginBottom: 15,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  botao: {
    backgroundColor: "#0066FF",
    width: "60%",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 25,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  textoBotao: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  resultado: {
    width: "85%",
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  label: {
    color: "#555",
    fontSize: 14,
    marginTop: 10,
  },
  valor: {
    color: "#000",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
});
