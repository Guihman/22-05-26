import {Text, View, FlatList, StyleSheet, Image, SafeAreaView } from 'react-native';
import Header from './componentes/Header';
import tarefas from './dados/tarefas';

function ItemTarefa({ item }) {
  return (
    <View style={estilos.card}>
      <Image source={{ uri: item.photo }} style={estilos.foto} />

      <View style={estilos.conteudo}>
        <View style={estilos.linha}>
          <Text style={estilos.titulo}>{item.title}</Text>

          <Text style={estilos.status}>
            {item.status}
          </Text>
        </View>

        <Text style={estilos.desc}>
          {item.description}
        </Text>
      </View>
    </View>
  );
}

export default function Index() {
  return (
    <SafeAreaView style={estilos.container}>
      <Header titulo="Senai Tasks" />

      <FlatList
        data={tarefas}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <ItemTarefa item={item} />
        )}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6'
  },

  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 18,
    overflow: 'hidden',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3
    },
    shadowOpacity: 0.1,
    shadowRadius: 6,

    elevation: 5
  },

  foto: {
    width: '100%',
    height: 180
  },

  conteudo: {
    padding: 16
  },

  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827'
  },

  status: {
    backgroundColor: '#2563eb',
    color: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    fontSize: 12,
    fontWeight: 'bold'
  },

  desc: {
    marginTop: 10,
    fontSize: 15,
    color: '#6b7280',
    lineHeight: 22
  }
});