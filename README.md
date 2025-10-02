foi feita a instalação de alguns pacotes para o funcionamento do aplicativo:
- npx expo install expo-sqlite (Banco de dados)
- npx expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants expo-status-bar (navegação entre paginas)
- npx expo install react-native-safe-area-context (area segura da tela)

import utilizados:
telaatividades(
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity } from "react-native";
import { useState } from "react";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import * as SQLite from "expo-sqlite";
)
index(
import { useState } from "react";
import { View, Text, Button } from "react-native";
import { Link } from "expo-router";
)

_layout(
  import { Stack } from "expo-router";
)

comandos utilizados:

