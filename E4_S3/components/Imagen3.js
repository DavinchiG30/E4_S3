import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const Imagen3 = () => {
  return (
    <View style={styles.container}>
      <Image 
        source={require('../assets/Images/Coral.jpg')}
        style={styles.imagen}
        resizeMode="cover"
      />
      <Text style={styles.titulo}>Salar de Uyuni</Text>
      <Text style={styles.descripcion}>
        El Salar de Uyuni en Bolivia es el mayor desierto de sal continuo y alto del mundo, 
        con una superficie de 10,582 km². Es una de las principales atracciones turísticas de Bolivia.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 10,
    backgroundColor: '#fff3e0',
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
    color: '#e65100',
  },
  descripcion: {
    fontSize: 14,
    textAlign: 'justify',
    margin: 10,
    color: '#ef6c00',
  },
});

export default Imagen3;