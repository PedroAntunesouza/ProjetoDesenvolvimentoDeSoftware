<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from "vue";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";
import { auth, db } from "../firebase/config";
const compras = ref([]);
let unsubscribe = null;
const totalGasto = computed(() =>
  compras.value.reduce((sum, compra) => sum + compra.valor, 0),
);
const ouvirCompras = () => {
  const q = query(
    collection(db, "compras"),
    where("userId", "==", auth.currentUser.uid),
  );

  unsubscribe = onSnapshot(q, (snapshot) => {
    compras.value = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  });
};
onMounted(() => {
  if (auth.currentUser) {
    ouvirCompras();
  }
});

onBeforeUnmount(() => {
  if (unsubscribe) unsubscribe();
});
</script>

<template>
  <div class="dashboard-container">
    <section class="card profile-header">
      <div class="profile-info" style="justify-content: center; text-align: center;">
        <div class="profile-details">
          <h1 class="profile-name">Seu Perfil</h1>
          <p class="profile-email">{{ auth.currentUser?.email }}</p>
        </div>
      </div>
    </section>
    <section class="card">
      <h2><i class="fa-solid fa-history"></i> Histórico de Compras</h2>
      <div v-if="compras.length > 0" class="purchases-list">
        <div v-for="compra in compras" :key="compra.id" class="purchase-item">
          <div class="purchase-game">
            <h4>{{ compra.descricao }}</h4>
            <span class="purchase-date">{{ compra.data }}</span>
          </div>
          <div class="purchase-price">
            <span>R$</span>
            <strong>{{ compra.valor.toFixed(2) }}</strong>
          </div>
        </div>
        <div class="purchase-total">
          <span class="total-label">Total Gasto:</span>
          <span class="total-value">R$ {{ totalGasto.toFixed(2) }}</span>
        </div>
      </div>
      <div v-else class="no-purchases">
        <i class="fa-solid fa-inbox"></i>
        <p>Você ainda não fez nenhuma compra.</p>
        <p class="muted">Volte à loja e escolha seus games favoritos!</p>
      </div>
    </section>
    <section class="card cta-section">
      <h3 class="pixel-text">Pronto para mais diversão?</h3>
      <p>Volta para a loja e descubra novos games!</p>
      <router-link to="/" class="btn-back-to-store">
        <i class="fa-solid fa-arrow-left"></i> Voltar à Loja
      </router-link>
    </section>
  </div>
</template>

<style scoped>
.dashboard-container {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
}
.profile-header {
  background-color: var(--bg-card);
  border: none;
}

.profile-info {
  display: flex;
  align-items: center;
  gap: 24px;
}

.profile-avatar {
  font-size: 4em;
  color: var(--text-secondary);
}

.profile-details h1 {
  margin: 0;
  color: var(--text-primary);
}

.profile-email {
  margin: 4px 0;
  color: var(--text-secondary);
}

.profile-status {
  margin: 4px 0;
  color: var(--color-primary);
  font-weight: bold;
  display: flex;
  align-items: center;
  gap: 6px;
}
.stats-section {
  background-color: var(--bg-card);
  border: none;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 16px;
  margin-top: 16px;
}

.stat-card {
  background-color: var(--bg-light);
  border: 1px solid var(--border-color);
  padding: 16px;
  text-align: center;
}

.stat-value {
  font-size: 2em;
  color: var(--text-primary);
  font-weight: bold;
  margin-bottom: 8px;
}

.stat-label {
  color: var(--text-secondary);
  font-size: 0.85em;
  text-transform: uppercase;
  letter-spacing: 1px;
}
.purchase-form {
  margin-top: 16px;
}

.form-group {
  margin-bottom: 16px;
  display: grid;
  gap: 6px;
}

.form-group label {
  color: var(--text-primary);
  font-weight: bold;
  background-color: transparent;
}

.form-control {
  padding: 12px;
  border: 1px solid var(--border-color);
  background-color: var(--bg-light);
  color: var(--text-primary);
  transition: all 0.2s ease;
}

.form-control:focus {
  outline: none;
  border-color: var(--text-secondary);
}

.error-banner {
  background-color: #ffebee;
  border: 1px solid #f44336;
  color: #d32f2f;
  padding: 12px;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.9em;
}

.btn-save {
  background-color: var(--color-primary);
  border: none;
  color: var(--bg-dark);
  width: 100%;
  padding: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}
.purchases-list {
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.purchase-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background-color: var(--bg-light);
  border: 1px solid var(--border-color);
}

.purchase-game h4 {
  margin: 0;
  color: var(--text-primary);
}

.purchase-date {
  display: block;
  color: var(--text-muted);
  font-size: 0.8em;
  margin-top: 4px;
}

.purchase-price {
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--text-primary);
  font-weight: bold;
}

.purchase-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background-color: var(--bg-light);
  border: 1px solid var(--border-color);
  margin-top: 12px;
}

.total-label {
  color: var(--text-secondary);
  font-weight: bold;
  text-transform: uppercase;
}

.total-value {
  color: var(--text-primary);
  font-size: 1.3em;
}
.no-purchases {
  text-align: center;
  padding: 40px;
  color: var(--text-secondary);
}

.no-purchases i {
  font-size: 3em;
  display: block;
  margin-bottom: 16px;
  color: var(--text-muted);
}

.no-purchases p {
  margin: 8px 0;
}
.cta-section {
  background-color: var(--bg-card);
  border: none;
  text-align: center;
}

.cta-section h3 {
  margin-top: 0;
  color: var(--text-primary);
}

.btn-back-to-store {
  display: inline-block;
  background-color: var(--color-primary);
  border: none;
  color: var(--bg-dark);
  padding: 12px 24px;
  margin-top: 12px;
  font-weight: bold;
  text-transform: uppercase;
  cursor: pointer;
}
@media (max-width: 768px) {
  .profile-info {
    flex-direction: column;
    text-align: center;
  }

  .profile-avatar {
    font-size: 3em;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }

  .purchase-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .purchase-price {
    align-self: flex-end;
  }
}

@media (max-width: 480px) {
  .purchase-form {
    margin-top: 12px;
  }

  .stat-value {
    font-size: 1.5em;
  }
}
</style>
