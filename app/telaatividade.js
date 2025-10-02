import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity } from "react-native";
import { useState } from "react";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("atividades.db");

db.execSync(`
    PRAGMA journal_mode = WAL;
    DROP TABLE IF EXISTS atividades;
    CREATE TABLE IF NOT EXISTS atividades (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    atividade TEXT NOT NULL,
    duracaoMin REAL NOT NULL,
    categoria TEXT NOT NULL
    );
`);

function getAtividade() {
    return db.getAllSync("SELECT * FROM atividades");
}

function insertAtividade(atividade, duracaoMin, categoria) {
    db.runSync(
        "INSERT INTO atividades (atividade, duracaoMin, categoria) VALUES (?, ?, ?)",
        [atividade, duracaoMin, categoria]
    );
}

function deleteAtividade(id) {
    db.runSync("DELETE FROM atividades WHERE id = ?", [id]);
}

export default function SqliteAtividades() {
    const [atividade, setAtividade] = useState("");
    const [duracaoMin, setDuracaoMin] = useState("");
    const [categoria, setCategoria] = useState("");
    const [atividades, setAtividades] = useState(getAtividade());

    function salvarAtividade() {
        const ativ = atividade.trim();
        const durM = parseFloat(duracaoMin);
        const cat = categoria.trim();

        if (!ativ) {
            alert("A atividade não pode estar vazia.");
            return;
        }

        if (isNaN(durM) || durM <= 0) {
            alert("A duração deve ser um número maior que zero.");
            return;
        }

        if (!cat) {
            alert("A categoria não pode estar vazia.");
            return;
        }

        insertAtividade(ativ, durM, cat);
        setAtividade("");
        setDuracaoMin("");
        setCategoria("");
        carregarAtividade(); 
    }

    function carregarAtividade() {
        setAtividades(getAtividade());
    }

    function deletarAtividade(id) {
        deleteAtividade(id);
        carregarAtividade();
    }

    return (
        <SafeAreaView style={estilos.container}>
            <Text style={estilos.titulo}>Atividades</Text>

            <View style={estilos.linhaEntrada}>
                <TextInput
                    value={atividade}
                    onChangeText={setAtividade}
                    placeholder="Atividade"
                    style={estilos.campoTexto}
                />
            </View>

            <View style={estilos.linhaEntrada}>
                <TextInput
                    value={duracaoMin}
                    onChangeText={setDuracaoMin}
                    placeholder="Duração (min)"
                    keyboardType="numeric"
                    style={estilos.campoTexto}
                />
            </View>

            <View style={estilos.linhaEntrada}>
                <TextInput
                    value={categoria}
                    onChangeText={setCategoria}
                    placeholder="Categoria"
                    style={estilos.campoTexto}
                />
            </View>

            <View style={estilos.linhaEntrada}>
                <TouchableOpacity style={estilos.botao} onPress={salvarAtividade}>
                    <Text style={estilos.textoBotao}>Salvar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={estilos.botaoSecundario} onPress={carregarAtividade}>
                    <Text style={estilos.textoBotaoSecundario}>Carregar</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={atividades}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => (
                    <View style={estilos.item}>
                        <Text style={estilos.textoItem}>
                            {item.atividade} - {item.duracaoMin} min - {item.categoria}
                        </Text>
                        <TouchableOpacity
                            onPress={() => deletarAtividade(item.id)}
                            style={estilos.botaoExcluir}
                        >
                            <Text style={estilos.textoExcluir}>X</Text>
                        </TouchableOpacity>
                    </View>
                )}
            />

            <View style={estilos.rodape}>
                <TouchableOpacity style={estilos.botaoRodape} onPress={() => router.replace("/")}>
                    <Text style={estilos.textoBotao}>Início</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const estilos = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f2f2f2",
        padding: 20,
    },
    titulo: {
        fontSize: 24,
        fontWeight: "700",
        color: "#333",
        marginBottom: 20,
        textAlign: "center",
    },
    linhaEntrada: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 12,
        gap: 8,
    },
    campoTexto: {
        flex: 1,
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 10,
        fontSize: 16,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
    },
    botao: {
        backgroundColor: "#4CAF50",
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
        alignItems: "center",
        flex: 1,
    },
    textoBotao: {
        color: "#fff",
        fontWeight: "600",
        fontSize: 16,
    },
    botaoSecundario: {
        backgroundColor: "#2196F3",
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
        alignItems: "center",
        flex: 1,
    },
    textoBotaoSecundario: {
        color: "#fff",
        fontWeight: "600",
        fontSize: 16,
    },
    item: {
        backgroundColor: "#fff",
        borderRadius: 10,
        padding: 12,
        marginBottom: 10,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
    },
    textoItem: {
        fontSize: 16,
        color: "#333",
        flex: 1,
    },
    botaoExcluir: {
        backgroundColor: "#e53935",
        padding: 8,
        borderRadius: 8,
        marginLeft: 10,
    },
    textoExcluir: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 16,
    },
    rodape: {
        flexDirection: "row",
        justifyContent: "center",
        gap: 12,
        marginTop: 20,
    },
    botaoRodape: {
        backgroundColor: "#9C27B0",
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 10,
    },
});
