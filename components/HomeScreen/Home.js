import React from 'react';
import { View, Image, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Bus from "../assets/bus.jpg";

const Home = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Welcome to Smart Bus Tracker</Text>
      <Text style={styles.subHeader}>Track your buses in real time with ease</Text>

      <Image   source={{
          uri: "https://pakobserver.net/wp-content/uploads/2023/02/Peoples-Bus-Service--900x504.webp",
        }}
        
        
        style={styles.image} />

      <View style={styles.midButtons}>
        <TouchableOpacity
          style={styles.mainButton}
          onPress={() => navigation.navigate('BusList')}>
          <Text style={styles.mainButtonText}>🚌 Track Now</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.mainButton}>
          <Text style={styles.mainButtonText}>⭐ Recent Routes</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  header: {
    fontSize: 22,
    fontWeight: '700',
    color: '#004D40',
    marginTop: 40,
  },
  subHeader: {
    fontSize: 14,
    color: '#555',
    marginBottom: 20,
  },
  image: {
    width: '90%',
    height: 180,
    borderRadius: 12,
    marginBottom: 30,
  },
  midButtons: {
    alignItems: 'center',
    marginBottom: 40,
  },
  mainButton: {
    backgroundColor: '#009688',
    width: 220,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: 8,
    elevation: 3,
  },
  mainButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default Home;
