import {
  View,
  Image,
  Text,
  StyleSheet,
  Button,
  Modal,
  Pressable,
  ImageBackground,
} from "react-native";
import { Pokemon } from "../types/pokemon";
import { Card } from "react-native-paper";
import { getTypeColor } from "../utils/get-type-color";
import { useState } from "react";

type Props = {
  data: Pokemon;
};

export const CardPokemon = ({ data }: Props) => {
  const [modal, setModal] = useState(false);

  const closeModal = () => {
    setModal(false);
  };

  return (
    <Card style={styles.container}>
      <ImageBackground
        source={require("../../assets/pokebola.png")}
        style={styles.imageBackground}
        resizeMode="cover"
      ></ImageBackground>
      <Text style={styles.text}>
        {data.name.charAt(0).toUpperCase() + data.name.slice(1)}
      </Text>

      <View style={styles.view}>
        <Image
          source={{ uri: data.image }}
          style={{ width: 150, height: 150 }}
        />
        <View style={styles.containerDetails}>
          <View style={styles.containerType}>
            {data.types.map((type) => (
              <Text
                key={type}
                style={[styles.type, { backgroundColor: getTypeColor(type) }]}
              >
                {type}
              </Text>
            ))}
          </View>
          <View style={styles.stats}>
            <Button title="ver stats" onPress={(open) => setModal(true)} />
          </View>
        </View>
      </View>

      {modal && (
        <Modal
          style={styles.modal}
          visible={true}
          transparent
          animationType="fade"
        >
          <Pressable style={styles.overlay} onPress={closeModal}>
            <Pressable style={styles.modal}>
              <View style={styles.statsView}>
                <Text
                  style={{ fontSize: 20, fontWeight: "bold", color: "#4078C0", textAlign:"center" }}
                >
                  {data.name.charAt(0).toUpperCase() + data.name.slice(1)}
                </Text>
                {data.stats.map((stats) => (
                  <Text key={stats.name} style={styles.statsText}>
                    {stats.name}: {stats.value}
                  </Text>
                ))}
              </View>
            </Pressable>
          </Pressable>
        </Modal>
      )}
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    marginHorizontal: 10,
    height: 250,
    borderWidth: 3,
    borderColor: "#FF0000",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  imageBackground: {
    ...StyleSheet.absoluteFillObject,
    width: 180,
    height: 180,
    top: "30%",
    transform: [{ translateY: -50 }],
  },
  view: {
    gap: 20,
    flexDirection: "row",
    justifyContent: "center",
    marginHorizontal: 5,
  },
  text: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#4078C0",
    marginLeft: 20,
    marginTop: -30,
    marginBottom: 20,
  },
  containerDetails: {
    justifyContent: "center",
    alignItems: "center",
    gap: 15,
    marginLeft: 5,
  },
  containerType: {
    flexDirection: "row",
  },
  type: {
    flexDirection: "column",
    width: 80,
    justifyContent: "center",
    textAlign: "center",
    marginLeft: 5,
    marginTop: 10,
    fontSize: 18,
    paddingVertical: 3,
    borderRadius: 8,
    overflow: "hidden",
  },
  stats: {
    width: 150,
  },
  statsView: {
    gap: 15,
  },
  statsText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  modal: {
    width: "85%",
    height: 300,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
});
