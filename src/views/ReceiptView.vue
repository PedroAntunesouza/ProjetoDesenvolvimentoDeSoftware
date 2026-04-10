<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const items = ref([]);
const total = ref(0);
const email = ref("");

onMounted(() => {
  const receiptData = localStorage.getItem("currentReceipt");
  if (receiptData) {
    try {
      const parsed = JSON.parse(receiptData);
      items.value = parsed.items || [];
      total.value = parsed.total || 0;
      email.value = parsed.email || "Visitante";
    } catch(e) {
      items.value = [];
    }
  }
});

const goHome = () => {
  router.push('/');
};
</script>

<template>
  <div class="receipt-view">
    <div class="card receipt-card">
      <div class="receipt-header">
        <h1><i class="fa-solid fa-file-invoice-dollar"></i> Nota Fiscal</h1>
        <p class="muted">Obrigado pela sua compra no Retro Game Store!</p>
      </div>

      <div class="receipt-body">
        <div class="receipt-info">
          <strong>Comprador:</strong> {{ email }}
        </div>
        
        <div class="receipt-items-list">
          <h3>Itens Adquiridos</h3>
          <ul class="items-ul">
            <li v-for="(item, index) in items" :key="index" class="receipt-item">
              <span>{{ item.nome }}</span>
              <span>R$ {{ Number(item.preco).toFixed(2) }}</span>
            </li>
          </ul>
        </div>
        
        <div class="receipt-total">
          <h2>Total: R$ {{ Number(total).toFixed(2) }}</h2>
        </div>
      </div>

      <div class="receipt-footer">
        <button class="btn-primary" @click="goHome">
          <i class="fa-solid fa-house"></i> Voltar para a Loja
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.receipt-view {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px 20px;
  min-height: calc(100vh - 150px);
}

.receipt-card {
  max-width: 600px;
  width: 100%;
  padding: 32px;
  background-color: var(--bg-light);
  border: 1px solid var(--border-color);
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
}

.receipt-header {
  text-align: center;
  border-bottom: 2px dashed var(--border-color);
  padding-bottom: 20px;
  margin-bottom: 24px;
}

.receipt-header h1 {
  color: var(--text-primary);
  margin: 0 0 8px 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  text-transform: uppercase;
}

.receipt-body {
  margin-bottom: 32px;
}

.receipt-info {
  font-size: 1.1em;
  color: var(--text-primary);
  background-color: var(--bg-dark);
  padding: 12px 16px;
  border-radius: 4px;
  margin-bottom: 24px;
}

.receipt-items-list h3 {
  color: var(--text-primary);
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 8px;
  margin-bottom: 16px;
}

.items-ul {
  list-style-type: none;
  padding: 0;
  margin: 0;
}

.receipt-item {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid var(--border-color);
  color: var(--text-secondary);
}

.receipt-total {
  text-align: right;
  margin-top: 24px;
  color: var(--text-primary);
}

.receipt-footer {
  text-align: center;
}

.btn-primary {
  background-color: var(--color-primary);
  color: var(--bg-darker);
  border: none;
  padding: 12px 24px;
  font-size: 1.1em;
  font-weight: bold;
  cursor: pointer;
  text-transform: uppercase;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.btn-primary:hover {
  background-color: var(--color-secondary);
}
</style>
