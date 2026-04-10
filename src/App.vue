<script setup>
import { computed, ref, watch, onMounted } from "vue";
import { useAuthStore } from "./stores/authStore";
import { useRouter } from "vue-router";
import { useGameStore } from "./stores/gameStore";
import { db } from "./firebase/config";
import { collection, addDoc } from "firebase/firestore";

const authStore = useAuthStore();
const router = useRouter();
const gameStore = useGameStore();

const userEmail = computed(() => authStore.user?.email || "Visitante");
const isAuthenticated = computed(() => !!authStore.user);
const isCartOpen = ref(false);
const cart = ref([]);
const loadCart = (user) => {
  if (user) {
    const saved = localStorage.getItem(`cart_${user.uid}`);
    if (saved) {
      try {
        cart.value = JSON.parse(saved);
      } catch (e) {
        cart.value = [];
      }
    } else {
      cart.value = [];
    }
  } else {
    cart.value = [];
  }
};
onMounted(() => {
  loadCart(authStore.user);
  gameStore.ouvirGames();
});
watch(() => authStore.user, (newUser) => loadCart(newUser));

watch(cart, (newCart) => {
  if (authStore.user) {
    localStorage.setItem(`cart_${authStore.user.uid}`, JSON.stringify(newCart));
  }
}, { deep: true });
const adicionarAoCarrinho = (game) => {
  if (!isAuthenticated.value) {
    alert("Faça login para comprar!");
    return false;
  }
  cart.value.push(game);
  alert(`${game.nome} adicionado ao carrinho!`);
  return true;
};
const cartTotal = computed(() =>
  cart.value.reduce((sum, game) => sum + game.preco, 0),
);
const finalizarCompra = () => {
  if (cart.value.length === 0) {
    alert("Seu carrinho está vazio!");
    return;
  }

  const user = authStore.user;
  const finalItems = cart.value.map(game => ({ nome: game.nome, preco: game.preco }));
  const finalTotal = cartTotal.value;
  const userEmail = user?.email || "Visitante";
  cart.value = [];
  localStorage.setItem("currentReceipt", JSON.stringify({
    items: finalItems,
    total: finalTotal,
    email: userEmail
  }));
  router.push("/receipt");
  if (user) {
    const desc = finalItems.length === 1 
      ? finalItems[0].nome 
      : `${finalItems.length} games (Pacote)`;

    try {
      addDoc(collection(db, "compras"), {
        descricao: desc,
        valor: Number(finalTotal),
        userId: user.uid,
        data: new Date().toLocaleDateString("pt-BR"),
      });
    } catch (e) {
      console.error("Erro ao salvar no histórico", e);
    }
  }
};
const comprarGame = (game) => {
  adicionarAoCarrinho(game);
};
</script>

<template>
  <div class="layout">
    <header class="topbar">
      <div class="topbar-left">
        <h2><i class="fa-solid fa-gamepad"></i> Retro Game Store</h2>
      </div>

      <div class="topbar-right">
        <span class="user-info">
          <i class="fa-solid fa-user"></i>
          <span v-if="isAuthenticated">{{ userEmail }}</span>
          <span v-else>Visitante</span>
        </span>

        <button
          class="cart-btn"
          @click="finalizarCompra"
          :title="`Carrinho (${cart.length})`"
        >
          <i class="fa-solid fa-shopping-cart"></i>
          <span class="cart-count" v-if="cart.length > 0">{{
            cart.length
          }}</span>
          <span class="cart-total" v-if="cart.length > 0"
            >R$ {{ cartTotal.toFixed(2) }}</span
          >
        </button>
      </div>
    </header>
    <nav class="menu">
      <router-link to="/" class="menu-item">
        <i class="fa-solid fa-home"></i> Loja
      </router-link>

      <router-link to="/login" class="menu-item" v-if="!isAuthenticated">
        <i class="fa-solid fa-right-to-bracket"></i> Login
      </router-link>

      <router-link to="/dashboard" class="menu-item" v-if="isAuthenticated">
        <i class="fa-solid fa-user-circle"></i> Minha Conta
      </router-link>

      <router-link to="/admin" class="menu-item" v-if="userEmail === 'admin@admin.com'">
        <i class="fa-solid fa-screwdriver-wrench"></i> Painel Admin
      </router-link>

      <button
        v-if="isAuthenticated"
        class="menu-item logout-btn"
        @click="authStore.logout()"
      >
        <i class="fa-solid fa-sign-out-alt"></i> Sair
      </button>

    </nav>
    <main>
      <router-view :games="gameStore.games" @comprar="comprarGame" />
    </main>
    <footer>
      <div class="footer-bottom">
        <p class="pixel-text"> GAME OVER NEVER </p>
        <p>&copy; Desenvolvido para atividade de desenvolvimento de software</p>
        <p>Reviva o melhor dos videogames clássicos</p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.topbar-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.tagline {
  margin: 0;
  font-size: 0.8em;
  color: var(--color-accent);
  text-shadow: 0 0 5px var(--color-accent);
  letter-spacing: 2px;
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--text-secondary);
  font-size: 0.9em;
  text-shadow: 0 0 3px var(--color-accent);
}

.cart-btn {
  position: relative;
  padding: 8px 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.9em;
}

.cart-count {
  position: absolute;
  top: -8px;
  right: -8px;
  background-color: var(--color-danger);
  color: var(--text-primary);
  border-radius: 50%;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8em;
  font-weight: bold;
}

.cart-total {
  font-size: 0.8em;
  color: var(--color-warning);
  font-weight: bold;
}
.search-bar {
  background-color: var(--bg-card);
  padding: 12px 24px;
  border-bottom: 1px solid var(--border-color);
}

.search-container {
  max-width: 1200px;
  margin: 0 auto;
}

.search-input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid var(--border-color);
  background-color: var(--bg-light);
  color: var(--text-primary);
  font-size: 0.95em;
  text-transform: uppercase;
  letter-spacing: 1px;
  transition: all 0.2s ease;
}

.search-input:focus {
  outline: none;
  border-color: var(--color-primary);
  background-color: var(--bg-darker);
}

.search-input::placeholder {
  color: var(--text-muted);
}
.menu-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.logout-btn {
  background: linear-gradient(135deg, var(--color-danger), #ff0044);
  border-color: var(--color-danger);
  color: #fff;
}

.logout-btn:hover {
  box-shadow: 0 0 10px var(--color-danger);
}
main {
  flex: 1;
}
@media (max-width: 768px) {
  .topbar {
    flex-direction: column;
    align-items: flex-start;
  }

  .topbar-right {
    width: 100%;
    justify-content: space-between;
  }

  .tagline {
    font-size: 0.7em;
  }
}

@media (max-width: 480px) {
  .search-bar {
    padding: 8px 12px;
  }

  .cart-btn {
    padding: 6px 12px;
    font-size: 0.8em;
  }

  .cart-total {
    display: none;
  }
}
</style>
