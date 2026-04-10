<script setup>
import { ref, computed } from "vue";
import { useGameStore } from "../stores/gameStore";
import GameCatalog from "../components/GameCatalog.vue";

const gameStore = useGameStore();
const selectedCategory = ref(null);
const displayedGames = computed(() => {
  if (!selectedCategory.value) {
    return gameStore.games;
  }
  return gameStore.getGamesByCategory(selectedCategory.value);
});

defineProps({
  games: Array,
});

const emit = defineEmits(["comprar"]);

const comprarGame = (game) => {
  emit("comprar", game);
};
</script>

<template>
  <div class="home-view">
    <section class="card categories-section">
      <div class="categories-header">
        <h2><i class="fa-solid fa-list"></i> Procure por Plataforma</h2>
      </div>

      <div class="categories-grid">
        <button
          v-for="cat in gameStore.categorias"
          :key="cat.id"
          class="category-btn"
          :class="{ active: selectedCategory === cat.nome }"
          @click="
            selectedCategory = selectedCategory === cat.nome ? null : cat.nome
          "
        >
          <span class="cat-icon">{{ cat.icon }}</span>
          <span class="cat-name">{{ cat.nome }}</span>
        </button>
      </div>
    </section>
    <section class="card">
      <GameCatalog :games="displayedGames" @comprar="comprarGame" />
    </section>
  </div>
</template>

<style scoped>
.home-view {
  width: 100%;
}

.featured-section {
  margin-bottom: 40px;
}

.featured-header {
  margin-bottom: 24px;
}

.featured-header h2 {
  margin-bottom: 8px;
}

.featured {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.categories-section {
  margin-bottom: 40px;
}
.call-to-action {
  background: linear-gradient(
    135deg,
    rgba(255, 0, 255, 0.1),
    rgba(0, 255, 255, 0.1)
  );
  border: 2px dashed var(--color-secondary);
  padding: 32px;
  text-align: center;
  margin-top: 40px;
  border-radius: 0;
}

.call-to-action h3 {
  margin-top: 0;
  color: var(--color-primary);
  text-shadow: var(--shadow-neon-green);
  font-size: 1.3em;
}

.call-to-action p {
  color: var(--text-secondary);
  font-size: 1em;
  margin: 12px 0;
}

.btn-subscribe {
  background: linear-gradient(135deg, var(--color-accent), #0088ff);
  border-color: var(--color-accent);
  color: #fff;
  margin-top: 16px;
}

.btn-subscribe:hover {
  box-shadow: var(--shadow-neon-cyan);
}
@media (max-width: 768px) {
  .featured {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  }

  .call-to-action {
    padding: 20px;
  }

  .pixel-text {
    font-size: 0.6em;
  }
}

@media (max-width: 480px) {
  .featured {
    grid-template-columns: 1fr;
  }
}
</style>
