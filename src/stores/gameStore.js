import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { db } from "../firebase/config";
import { collection, onSnapshot, addDoc } from "firebase/firestore";

export const useGameStore = defineStore("games", () => {

  const games = ref([]);
  let unsubscribe = null;
  const ouvirGames = () => {
    if (unsubscribe) return;

    console.log("📡 Iniciando monitoramento de games...");
    unsubscribe = onSnapshot(collection(db, "games"),
      (snapshot) => {
        games.value = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        console.log(`${games.value.length} games carregados.`);
      },
      (error) => {
        console.error("Erro no monitoramento de games:", error);
        unsubscribe = null;
      }
    );
  };
  const adicionarGame = async ({ nome, descricao, plataforma, ano, preco, capa }, onStatus) => {
    try {
      if (onStatus) onStatus("Salvando informações no banco de dados...");
      await addDoc(collection(db, "games"), {
        nome,
        descricao,
        categoria: plataforma,
        plataforma,
        ano: Number(ano),
        preco: Number(preco),
        capa: capa || "",
        genero: "Variado",
        createdAt: new Date().toISOString()
      });

    } catch (e) {
      console.error("Erro interno no gameStore:", e);
      throw e;
    }
  };
  const categorias = [
    { id: "arcade", nome: "Arcade"},
    { id: "snes", nome: "Super Nintendo"},
    { id: "megadrive", nome: "Mega Drive"},
    { id: "ps1", nome: "PlayStation 1"},
    { id: "n64", nome: "Nintendo 64"},
    { id: "portaiteis", nome: "Portáteis"},
  ];
  const gamesByCategory = computed(() => {
    const grouped = {};
    games.value.forEach((game) => {
      if (!grouped[game.categoria]) {
        grouped[game.categoria] = [];
      }
      grouped[game.categoria].push(game);
    });
    return grouped;
  });
  const getGameById = (id) => {
    return games.value.find((game) => game.id === id);
  };

  const getGamesByCategory = (category) => {
    return games.value.filter((game) => game.categoria === category);
  };

  const searchGames = (query) => {
    const lowerQuery = query.toLowerCase();
    return games.value.filter(
      (game) =>
        game.nome.toLowerCase().includes(lowerQuery) ||
        game.categoria.toLowerCase().includes(lowerQuery) ||
        (game.genero && game.genero.toLowerCase().includes(lowerQuery)),
    );
  };

  return {
    games,
    categorias,
    gamesByCategory,
    ouvirGames,
    adicionarGame,
    getGameById,
    getGamesByCategory,
    searchGames,
  };
});
