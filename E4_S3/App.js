import React from 'react';
import { View, ScrollView, StyleSheet, Text } from 'react-native';
import Imagen1 from './components/Imagen1';
import Imagen2 from './components/Imagen2';
import Imagen3 from './components/Imagen3';

const App = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.tituloApp}>Maravillas Naturales del Mundo</Text>
      <ScrollView>
        <Imagen1 />
        <Imagen2 />
        <Imagen3 />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ecf0f1',
    paddingTop: 40,
  },
  tituloApp: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 10,
    color: '#2c3e50',
  },
});

export default App;