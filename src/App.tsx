import { StatusBar } from "expo-status-bar";

import {
  FlatList,
  StyleSheet,
  Text,
  View,
  Image,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";

import { useEffect, useState } from "react";
import { Pokemon } from "./types/pokemon";
import { getPokemon } from "./services/api";
import { CardPokemon } from "./components/Card-Pokemon";

export default function App() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [nextUrl, setNextUrl] = useState<string | null>(
    "https://pokeapi.co/api/v2/pokemon?limit=20",
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadMore();
  }, []);

  const loadMore = async () => {
    if (loading || !nextUrl) return;

    setLoading(true);

    try {
      const { pokemons: newPokemons, next } = await getPokemon(nextUrl);

      setPokemons((prev) => {
        const existingIds = new Set(prev.map((p) => p.id));

        const filtered = newPokemons.filter((p) => !existingIds.has(p.id));

        return [...prev, ...filtered];
      });
      setNextUrl(next);
    } catch (error) {
      console.log(error);
    }

    setLoading(false);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <View style={styles.title}>
          <Image
          source={require("../assets/pokebola (1).png")}
          style={{ width: 40, height: 40}}
        />
          <Text style={styles.textTitle}>Pokémons</Text>
        </View>

        <FlatList
          data={pokemons}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }: { item: Pokemon }) => (
            <CardPokemon data={item} />
          )}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            loading ? <ActivityIndicator size="large" /> : null
          }
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    flexDirection:"row",
    backgroundColor: "red",
    alignItems: "center",
    height: 65,
    paddingLeft: 4
  },
  textTitle: {
    marginLeft: 10,
    fontWeight: "bold",
    fontSize: 25,
    color: "white",
  },
});
