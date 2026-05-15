import { View, Text, StyleSheet } from 'react-native';

export default function Header({ titulo }) {
  return (
    <View style={estilos.container}>
      <Text style={estilos.titulo}>
        {titulo}
      </Text>

      <Text style={estilos.subtitulo}>
        Organize seus estudos
      </Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    backgroundColor: '#2563eb',
    paddingVertical: 28,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#fff'
  },

  subtitulo: {
    fontSize: 15,
    color: '#dbeafe',
    marginTop: 6
  }
});