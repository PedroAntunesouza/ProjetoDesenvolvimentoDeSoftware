<script setup>

import GameCard from "./GameCard.vue";

const props = defineProps({
  games: {
    type: Array,
    required: true,
  }
});

const emit = defineEmits(["comprar"]);

const comprarGame = (game) => {
  emit("comprar", game);
};
</script>

<template>
  <div class="game-catalog-container">
    <div class="catalog-header">
      <h2 class="catalog-title">
        <i class="fa-solid fa-gamepad"></i>
      </h2>
      <p class="catalog-description">
      </p>
    </div>
    <div class="game-grid">
      <GameCard
        v-for="game in props.games"
        :key="game.id"
        :game="game"
        @comprar="comprarGame"
      />
    </div>
    <div v-if="props.games.length === 0" class="no-games">
      <i class="fa-solid fa-box-open"></i>
      <h3>Nenhum Game Encontrado</h3>
      <p class="muted">Que tal voltar e selecionar outra categoria? 🎮</p>
    </div>
  </div>
</template>

<style scoped>
.game-catalog-container {
  width: 100%;
}

.catalog-header {
  margin-bottom: 32px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.catalog-title {
  font-size: 1.8em;
  margin: 0;
  color: var(--text-primary);
  text-transform: uppercase;
  letter-spacing: 2px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.catalog-title i {
  animation: wiggle 0.5s ease-in-out infinite;
}

@keyframes wiggle {
  0%,
  100% {
    transform: rotate(0deg);
  }
  25% {
    transform: rotate(-2deg);
  }
  75% {
    transform: rotate(2deg);
  }
}

.catalog-description {
  color: var(--text-secondary);
  font-size: 0.95em;
  margin: 0;
}

.game-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
  animation: fadeIn 0.4s ease-in;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.no-games {
  text-align: center;
  padding: 60px 40px;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
}

.no-games i {
  font-size: 4em;
  display: block;
  margin-bottom: 20px;
  color: var(--text-muted);
}

.no-games h3 {
  margin: 16px 0 8px 0;
  color: var(--text-primary);
  font-size: 1.5em;
}

.no-games p {
  margin: 0;
  font-size: 1em;
}
@media (max-width: 768px) {
  .catalog-title {
    font-size: 1.4em;
  }

  .game-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 12px;
  }

  .no-games {
    padding: 40px 20px;
  }

  .no-games i {
    font-size: 3em;
  }

  .no-games h3 {
    font-size: 1.2em;
  }
}

@media (max-width: 480px) {
  .catalog-title {
    font-size: 1.1em;
  }

  .catalog-description {
    font-size: 0.85em;
  }

  .game-grid {
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }

  .no-games {
    padding: 30px 16px;
  }

  .no-games i {
    font-size: 2.5em;
  }

  .no-games h3 {
    font-size: 1em;
  }
}
</style>
