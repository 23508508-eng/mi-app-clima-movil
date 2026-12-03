import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

export default function HomeScreen() {
  const [ciudad, setCiudad] = useState("");
  const [temperatura, setTemperatura] = useState(null);
  const [viento, setViento] = useState(null);
  const [nombreCiudad, setNombreCiudad] = useState("");

  const buscarClima = async () => {
    if (!ciudad) {
      alert("Por favor, ingrese el nombre de la ciudad.");
      return;
    }
    const urlGeocodificacion = `https://geocoding-api.open-meteo.com/v1/search?name=${ciudad}&count=1&language=es&format=json`;
    // Aquí iría la lógica para obtener los datos del clima
    fetch(urlGeocodificacion)
      .then((response) => response.json())
      .then((datos) => {
        if (datos.results && datos.results.length === 0) {
          console.log("DATOS RECIBIDOS:", datos);
          alert("Ciudad no encontrada. Por favor, intente nuevamente.");
          return;
        }

        const latitud = datos.results[0].latitude;
        const longitud = datos.results[0].longitude;
        const nombre = datos.results[0].name;

        const urlClima = `https://api.open-meteo.com/v1/forecast?latitude=${latitud}&longitude=${longitud}&current_weather=true&temperature_unit=celsius&windspeed_unit=kmh&timezone=auto`;

        return fetch(urlClima)
          .then((res) => res.json())
          .then((datosClima) => {
            setNombreCiudad(nombre);
            setTemperatura(datosClima.current_weather.temperature);
            setViento(datosClima.current_weather.windspeed);
          });
      })
      .catch((error) => {
        console.error("Error al obtener los datos del clima:", error);
        alert(
          "Ocurrió un error al obtener los datos del clima. Por favor, intente nuevamente.",
        );
      });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Clima en mi Ciudad</Text>

      <TextInput
        style={styles.input}
        placeholder="Ingrese el nombre de la ciudad"
        value={ciudad}
        onChangeText={setCiudad}
      />

      <Button title="Buscar Clima" onPress={buscarClima} />

      <View style={styles.card}>
        {temperatura !== null ? (
          <>
            <Text style={styles.title}>Clima en {nombreCiudad}</Text>
            <Text style={styles.cardText}>Temperatura: {temperatura} °C</Text>
            <Text style={styles.cardText}>Viento: {viento} km/h</Text>
          </>
        ) : (
          <Text style={styles.cardText}>
            Aquí se mostrará la información del clima
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f4f8",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    height: 50,
    borderColor: "#ccc",
    borderWidth: 1,
    width: "100%",
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: "white",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
    width: "100%",
    marginTop: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardText: {
    fontSize: 18,
    color: "#666",
  },
});
