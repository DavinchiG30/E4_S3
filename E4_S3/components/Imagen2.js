import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const Imagen2 = () => {
  return (
    <View style={styles.container}>
      <Image 
        source={require('../assets/Images/Barrera.jpg')} 
        style={styles.imagen}
        resizeMode="cover"
      />
      <Text style={styles.titulo}>Gran Barrera de Coral</Text>
      <Text style={styles.descripcion}>
        La Gran Barrera de Coral es el sistema de arrecifes de coral más grande del mundo, 
        compuesto por más de 2,900 arrecifes individuales y 900 islas.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 10,
    backgroundColor: '#e0f7fa',
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 3,
  },
  imagen: {
    width: '100%',
    height: 200,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    margin: 10,
    color: '#00695c',
  },
  descripcion: {
    fontSize: 14,
    textAlign: 'justify',
    margin: 10,
    color: '#00796b',
  },
});

export default Imagen2;