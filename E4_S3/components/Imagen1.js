import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const Imagen1 = () => {
  return (
    <View style={styles.container}>
      <Image 
        source={require('../assets/Images/Aurora.jpg')} 
        style={styles.imagen}
        resizeMode="cover"
      />
      <Text style={styles.titulo}>Aurora Boreal</Text>
      <Text style={styles.descripcion}>
        La aurora boreal es un espectáculo de luces naturales en el cielo terrestre, 
        predominantemente visto en las regiones de alta latitud alrededor del Ártico.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 10,
    backgroundColor: '#f0f8ff',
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
    color: '#2c3e50',
  },
  descripcion: {
    fontSize: 14,
    textAlign: 'justify',
    margin: 10,
    color: '#34495e',
  },
});

export default Imagen1;