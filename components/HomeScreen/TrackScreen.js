import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Image, ActivityIndicator, Alert } from "react-native";
import MapView, { Marker } from "react-native-maps";
import Bus from "../assets/bus.jpg"; // make sure path is correct

const TrackScreen = ({ route }) => {
  const { busId, number, routeName } = route.params;
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const BASE_URL = "https://trackerbacend-d7mg.vercel.app";

  useEffect(() => {
    let interval;

    const fetchLocation = async () => {
      try {
        const res = await fetch(`${BASE_URL}/get-location/${number}`);
        const data = await res.json();
        if (data.latitude && data.longitude && data.timestamp) {
          setLocation(data);
        } else {
          setLocation(null);
        }
      } catch (err) {
        console.error(err);
        Alert.alert("Error", "Failed to fetch bus location.");
      } finally {
        setLoading(false);
      }
    };

    fetchLocation();
    interval = setInterval(fetchLocation, 5000);

    return () => clearInterval(interval);
  }, [busId]);

  return (
    <View style={styles.container}>
      {/* Map on top */}
      {loading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#009688" />
          <Text>Loading Bus Location...</Text>
        </View>
      ) : location ? (
        <MapView
          style={styles.map}
          region={{
            latitude: location.latitude,
            longitude: location.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        >
          <Marker
            coordinate={{ latitude: location.latitude, longitude: location.longitude }}
            title={`Bus ${number}`}
            description={routeName}
          />
        </MapView>
      ) : (
        <View style={styles.loader}>
          <Text>No location available for this bus yet.</Text>
        </View>
      )}

      {/* Bus Info below */}
      <View style={styles.infoContainer}>
        <Image source={Bus} style={styles.busImage} />
        <Text style={styles.busNumber}>🚌 Bus {number}</Text>
        <Text style={styles.routeText}>{routeName}</Text>
        {location && (
          <Text style={styles.timeText}>
            Last Updated: {new Date(location.timestamp).toLocaleTimeString()}
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
  map: { flex: 1 },
  infoContainer: {
    padding: 15,
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fff",
  },
  busImage: { width: 80, height: 80, marginBottom: 8, borderRadius: 10 },
  busNumber: { fontSize: 18, fontWeight: "bold", color: "#00695C" },
  routeText: { fontSize: 16, color: "#004D40", marginTop: 2 },
  timeText: { fontSize: 13, color: "#666", marginTop: 5 },
});

export default TrackScreen;
