import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
  ImageBackground,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';

export default function App() {
  const [nome, setNome] = useState('');
  const [foto, setFoto] = useState(null);
  const [posts, setPosts] = useState([]);

  async function tirarFoto() {
    const permissao = await ImagePicker.requestCameraPermissionsAsync();

    if (!permissao.granted) {
      alert("Permissão negada");
      return;
    }

    const resultado = await ImagePicker.launchCameraAsync();

    if (!resultado.canceled) {
      setFoto(resultado.assets[0].uri);
    }
  }

  function postar() {
    if (nome === "" || foto === null) {
      alert("Digite o nome e tire uma foto!");
      return;
    }

    const novoPost = {
      id: Date.now().toString(),
      nome: nome,
      imagem: foto
    };

    setPosts([novoPost, ...posts]);

    setNome("");
    setFoto(null);
  }

  function renderizarItem({ item }) {
    return (
      <View style={styles.card}>
        <Text style={styles.usuario}>{item.nome}</Text>
        <Image source={{ uri: item.imagem }} style={styles.imagemFeed} />
      </View>
    )
  }

  return (
    <ImageBackground
      source={require('./assets/living.jpg')}
      style={styles.container}
      resizeMode="cover"
    >
      
      <View style={styles.overlay}>

        <Text style={styles.titulo}>🌊 Fotografia Subaquatica e Azul Profundo</Text>

        <TextInput
          style={styles.input}
          placeholder="Digite o seu nome"
          placeholderTextColor="#7faacb"
          value={nome}
          onChangeText={setNome}
        />

        <TouchableOpacity style={styles.botao} onPress={tirarFoto}>
          <Text style={styles.textoBotao}>📷 Tirar foto</Text>
        </TouchableOpacity>

        {
          foto && (
            <Image
              source={{ uri: foto }}
              style={styles.preview}
            />
          )
        }

        <TouchableOpacity
          style={styles.botaoPostar}
          onPress={postar}
        >
          <Text style={styles.textoBotao}>🌊 Postar</Text>
        </TouchableOpacity>

        <FlatList
          data={posts}
          keyExtractor={(item) => item.id}
          renderItem={renderizarItem}
        />

      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  overlay: {
    flex: 1,
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.5)', 
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 50,
    marginBottom: 20,
    color: '#4fc3f7',
  },

  input: {
    backgroundColor: '#033860',
    color: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },

  botao: {
    backgroundColor: '#01579b',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },

  textoBotao: {
    fontWeight: 'bold',
    color: '#fff',
  },

  preview: {
    width: "100%",
    height: 220,
    borderRadius: 10,
    marginBottom: 15,
  },

  botaoPostar: {
    backgroundColor: "#0288d1",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "rgba(1, 42, 68, 0.8)", 
    padding: 12,
    borderRadius: 12,
    marginBottom: 15,
  },

  usuario: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#81d4fa",
  },

  imagemFeed: {
    width: "100%",
    height: 250,
    borderRadius: 10,
  }
});