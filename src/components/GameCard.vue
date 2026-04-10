<script setup>
import { ref } from 'vue'

const props = defineProps({
  game: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(["comprar"]);

const getFallbackImage = (title) => {
  const label = encodeURIComponent(`${title} Retro`);
  return `https://via.placeholder.com/280x200/1a1f3a/00ff00?text=${label}`;
};

const imageSrc = ref(props.game.capa || getFallbackImage(props.game.nome));

const handleComprar = () => {
  emit("comprar", props.game);
};

const handleImageError = (event) => {
  event.target.src = getFallbackImage(props.game.nome);
};

</script>

<template>
  <article class="game-card">
    <div class="game-image">
      <img
        :src="imageSrc"
        @error="handleImageError"
        :alt="props.game.nome"
        :title="props.game.nome"
        class="card-img"
      />
    </div>
    <div class="game-info">
      <h3 class="game-title">{{ props.game.nome }}</h3>
      <p class="game-description">
        {{ props.game.descricao || "Jogo clássico dos anos 80/90" }}
      </p>
      <div class="game-meta">
        <span class="meta-item platform">
          <i class="fa-solid fa-gamepad"></i>
          <span class="meta-label">{{
            props.game.plataforma || "Diversas"
          }}</span>
        </span>

        <span class="meta-item year">
          <i class="fa-solid fa-calendar"></i>
          <span class="meta-label">{{ props.game.ano || "19XX" }}</span>
        </span>

        <span class="meta-item genre">
          <i class="fa-solid fa-tag"></i>
          <span class="meta-label">{{ props.game.genero || "Ação" }}</span>
        </span>
      </div>

      <div class="game-footer">
        <span class="price">
          <i class="fa-solid fa-coins"></i>
          R$ {{ (props.game.preco || 19.99).toFixed(2) }}
        </span>

        <button
          class="buy-btn"
          @click="handleComprar"
          title="Adicionar ao carrinho"
        >
          <i class="fa-solid fa-cart-plus"></i>
          <span>Comprar</span>
        </button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.game-card {
  border: 1px solid var(--border-color);
  background-color: var(--bg-light);
  overflow: hidden;
  transition: all 0.3s ease;
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.game-card:hover {
  border-color: var(--color-primary);
  transform: translateY(-4px) scale(1.02);
}
.game-image {
  width: 100%;
  height: 200px;
  overflow: hidden;
  background-color: var(--bg-dark);
  position: relative;
  border-bottom: 1px solid var(--border-color);
}

.card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}
.game-info {
  padding: 16px;
  display: flex;
  flex-direction: column;
  flex: 1;
  position: relative;
}

.game-title {
  margin: 0 0 8px 0;
  font-size: 1.1em;
  color: var(--text-primary);
  text-transform: uppercase;
  letter-spacing: 1px;
  line-height: 1.2;
  min-height: 2.2em;
}

.game-description {
  margin: 0 0 12px 0;
  color: var(--text-secondary);
  font-size: 0.85em;
  line-height: 1.4;
  flex: 1;
  text-align: justify;
}
.game-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
  font-size: 0.7em;
}

.meta-item {
  color: var(--text-secondary);
  padding: 4px 8px;
  border: 1px solid var(--border-color);
  background-color: var(--bg-card);
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border-radius: 2px;
  text-transform: uppercase;
  transition: all 0.2s ease;
}

.meta-item i {
  color: var(--text-primary);
}

.meta-label {
  letter-spacing: 0.5px;
}
.game-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px dashed var(--border-color);
  gap: 8px;
}

.price {
  color: var(--text-primary);
  font-size: 1.1em;
  font-weight: bold;
  display: flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
}

.buy-btn {
  background-color: var(--color-primary);
  border: none;
  color: var(--bg-darker);
  padding: 8px 12px;
  font-size: 0.85em;
  display: flex;
  align-items: center;
  gap: 4px;
  margin: 0;
  flex-shrink: 0;
  cursor: pointer;
}

.buy-btn:hover {
  background-color: var(--color-secondary);
}
@media (max-width: 768px) {
  .game-title {
    font-size: 1em;
  }

  .game-description {
    font-size: 0.8em;
  }
}

@media (max-width: 480px) {
  .game-meta {
    gap: 4px;
  }

  .meta-item {
    font-size: 0.65em;
    padding: 3px 6px;
  }

  .buy-btn span {
    display: none;
  }
}
</style>
