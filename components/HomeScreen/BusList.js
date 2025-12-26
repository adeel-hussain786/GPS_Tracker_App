import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';

const BusList = ({navigation}) => {
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const BASE_URL = 'https://trackerbacend-d7mg.vercel.app';

  useEffect(() => {
    const fetchBuses = async () => {
      try {
        const res = await fetch(`${BASE_URL}/buses`);
        const data = await res.json();
        setBuses(
          data ? Object.keys(data).map(key => ({id: key, ...data[key]})) : [],
        );
      } catch (err) {
        console.error(err);
        Alert.alert('Error', 'Failed to load buses.');
        setBuses([]);
      } finally {
        setLoading(false);
      }
    };
    fetchBuses();
  }, []);

  const renderItem = ({item}) => (
    <View style={styles.card}>
      <Text style={styles.busNumber}>🚌 Bus {item.number}</Text>
      <Text style={styles.route}>{item.route}</Text>
      <TouchableOpacity
        style={styles.trackButton}
        onPress={() => navigation.navigate('TrackScreen', {
          busId: item.id,
           number: item.number,
      routeName: item.route,})}>
        <Text style={styles.trackText}>Track</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Available Buses</Text>
      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#009688" />
          <Text>Loading Buses...</Text>
        </View>
      ) : buses.length === 0 ? (
        <View style={styles.loaderContainer}>
          <Text>No buses available.</Text>
        </View>
      ) : (
        <FlatList
          data={buses}
          keyExtractor={item => item.id}
          renderItem={renderItem}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#E0F2F1', padding: 20},
  loaderContainer: {marginTop: 20, alignItems: 'center'},
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#004D40',
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    borderLeftWidth: 6,
    borderLeftColor: '#009688',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  busNumber: {fontSize: 18, fontWeight: 'bold', color: '#00695C'},
  route: {fontSize: 16, color: '#004D40'},
  trackButton: {
    backgroundColor: '#009688',
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 5,
  },
  trackText: {color: '#fff', fontWeight: 'bold'},
});

export default BusList;
