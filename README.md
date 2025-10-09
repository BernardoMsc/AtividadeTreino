# 📱 Aplicativo de Registro de Atividades com Expo + SQLite

Este é um aplicativo mobile desenvolvido em **React Native com Expo**, que utiliza **SQLite** como banco de dados local para armazenar e gerenciar atividades, suas durações e categorias. A navegação entre telas é feita com **expo-router**.

---

## ✅ Funcionalidades Concluídas

- Inserir atividades com validação
- Listar todas as atividades com `FlatList`
- Editar e cancelar edição
- Excluir uma ou todas as atividades
- Contador de registros com `SELECT COUNT(*)`
- Navegação entre telas com `expo-router`

---

## ⚙️ Pacotes Instalados

### 📦 Banco de Dados
```bash
npx expo install expo-sqlite
📦 Navegação entre Páginas

npx expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants expo-status-bar
🧠 Imports Utilizados
📄 telaatividades.js
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity } from "react-native";
import { useState } from "react";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import * as SQLite from "expo-sqlite";
📄 index.js
import { useState } from "react";
import { View, Text, Button } from "react-native";
import { Link } from "expo-router";
📄 _layout.js
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }} />
  );
}
🧱 Estrutura da Tabela (SQLite)
PRAGMA journal_mode = WAL;

DROP TABLE IF EXISTS atividades;

CREATE TABLE IF NOT EXISTS atividades (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    atividade TEXT NOT NULL,
    duracaoMin REAL NOT NULL,
    categoria TEXT NOT NULL
);
PRAGMA journal_mode = WAL;: melhora desempenho e integridade.

DROP TABLE IF EXISTS: garante que a tabela anterior seja descartada.

CREATE TABLE: define a estrutura de dados persistente.

🔁 Funções CRUD
📖 Buscar todas as atividades
function getAtividade() {
    return db.getAllSync("SELECT * FROM atividades");
}
➕ Inserir atividade
function insertAtividade(atividade, duracaoMin, categoria) {
    db.runSync(
        "INSERT INTO atividades (atividade, duracaoMin, categoria) VALUES (?, ?, ?)",
        [atividade, duracaoMin, categoria]
    );
}
❌ Excluir uma atividade
function deleteAtividade(id) {
    db.runSync("DELETE FROM atividades WHERE id = ?", [id]);
}
🧼 Excluir todas as atividades
function deleteAll() {
    db.runSync("DELETE FROM atividades");
}
📝 Atualizar atividade
function updateAtividade(id, atividade, duracaoMin, categoria) {
    db.runSync(
        "UPDATE atividades SET atividade = ?, duracaoMin = ?, categoria = ? WHERE id = ?",
        [atividade, duracaoMin, categoria, id]
    );
}
🔍 Buscar por ID
function getAtividadeById(id) {
    const [atividade] = db.getAllSync("SELECT * FROM atividades WHERE id = ?", [id]);
    return atividade;
}
🔢 Contador de atividades
function getTotalAtividades() {
    const [resultado] = db.getAllSync("SELECT COUNT(*) as total FROM atividades");
    return resultado.total;
}
📲 Estados Locais (React State)
const [atividade, setAtividade] = useState("");
const [duracaoMin, setDuracaoMin] = useState("");
const [categoria, setCategoria] = useState("");
const [atividades, setAtividades] = useState(getAtividade());
const [editandoId, setEditandoId] = useState(null);
const [totalAtividades, setTotalAtividades] = useState(0);
Esses estados controlam os valores dos inputs e a lista de atividades atualizada do banco de dados.

💾 Validação ao Salvar
if (!ativ) return alert("A atividade não pode estar vazia.");
if (isNaN(durM) || durM <= 0) return alert("A duração deve ser um número maior que zero.");
if (!cat) return alert("A categoria não pode estar vazia.");
📋 Exemplo de Interface (FlatList)
<FlatList
  data={atividades}
  keyExtractor={(item) => String(item.id)}
  renderItem={({ item }) => (
    <View style={estilos.item}>
      <Text style={estilos.textoItem}>
        {item.atividade} - {item.duracaoMin} min - {item.categoria}
      </Text>
      <TouchableOpacity onPress={() => deletarAtividade(item.id)} style={estilos.botaoExcluir}>
        <Text style={estilos.textoExcluir}>X</Text>
      </TouchableOpacity>
    </View>
  )}
/>
🌐 Navegação com expo-router
<TouchableOpacity style={estilos.botaoRodape} onPress={() => router.replace("/")}>
  <Text style={estilos.textoBotao}>Início</Text>
</TouchableOpacity>
router.replace("/"): redireciona para a tela inicial sem empilhar a navegação.

🗃️ Configuração do app.json
{
  "name": "treino0110",
  "slug": "treino0110",
  "plugins": [
    "expo-sqlite",
    "expo-router"
  ]
}
📁 package.json
{
  "dependencies": {
    "@expo/metro-runtime": "~6.1.2",
    "expo": "^54.0.10",
    "expo-constants": "~18.0.9",
    "expo-linking": "~8.0.8",
    "expo-router": "~6.0.8",
    "expo-sqlite": "~16.0.8",
    "expo-status-bar": "~3.0.8",
    "react": "19.1.0",
    "react-dom": "19.1.0",
    "react-native": "0.81.4",
    "react-native-safe-area-context": "~5.6.0",
    "react-native-screens": "~4.16.0",
    "react-native-web": "^0.21.0"
  },
  "devDependencies": {
    "@babel/core": "^7.19.3"
  },
  "scripts": {
    "start": "expo start",
    "android": "expo start --android",
    "ios": "expo start --ios",
    "web": "expo start --web"
  },
  "main": "expo-router/entry",
  "private": true,
  "version": "1.0.0",
  "name": "exemplo"
}
🧑‍💻 Exemplo da Tela Inicial (index.js)
export default function Home() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 10 }}>
      <Text style={{ fontSize: 30, fontWeight: "black" }}>TELA INICIAL</Text>
      <Link href="/telaatividade" asChild>
        <Button title="Ir para a tela das atividades" />
      </Link>
    </View>
  );
}
🧪 Como Rodar o Projeto
Instale as dependências:
npm install
Inicie com o Expo:

npx expo start
🔄 Enviar para o GitHub
bash
Copiar código
git add .
git commit -m "Descrição do commit"
git push
