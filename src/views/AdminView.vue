<script setup>
import { ref } from 'vue';
import { useGameStore } from '../stores/gameStore';
import { useAuthStore } from '../stores/authStore';
import { useRouter } from 'vue-router';

const gameStore = useGameStore();
const authStore = useAuthStore();
const router = useRouter();

// Verifica segurança dupla no painel
if (authStore.user?.email !== 'admin@admin.com') {
  router.push('/');
}

const form = ref({
  nome: '',
  descricao: '',
  plataforma: '',
  ano: '',
  preco: ''
});

const uploadFile = ref(null);
const isLoading = ref(false);
const statusMsg = ref('');

const onFileChange = (e) => {
  const file = e.target.files[0];
  if (file && (file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/webp')) {
    uploadFile.value = file;
    statusMsg.value = 'Imagem selecionada com sucesso.';
  } else {
    statusMsg.value = 'Formato de imagem inválido. Use JPG ou PNG.';
    uploadFile.value = null;
    e.target.value = null;
  }
};
const compressImage = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 500; 
        const scaleSize = MAX_WIDTH / img.width;
        canvas.width = MAX_WIDTH;
        canvas.height = img.height * scaleSize;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.7)); 
      };
      img.onerror = (err) => {
        reject(new Error("Falha ao carregar a imagem para compressão. Tente outro arquivo."));
      };
    };
    reader.onerror = (error) => reject(error);
  });
};

const handleAddGame = async () => {
  if (!form.value.nome || !form.value.preco || !form.value.plataforma) {
    statusMsg.value = 'Preencha os campos obrigatórios: Nome, Console e Preço.';
    return;
  }

  try {
    isLoading.value = true;
    statusMsg.value = 'Processando imagem e salvando dados...';

    let base64Image = "";
    if (uploadFile.value) {
      statusMsg.value = 'Otimizando imagem (Versão Gratuita)...';
      base64Image = await compressImage(uploadFile.value);
    }
    await gameStore.adicionarGame({
      nome: form.value.nome,
      descricao: form.value.descricao,
      plataforma: form.value.plataforma,
      ano: form.value.ano,
      preco: form.value.preco,
      capa: base64Image
    }, (msg) => {
      statusMsg.value = msg;
    });

    statusMsg.value = 'Jogo criado com sucesso e adicionado ao catálogo!';
    
    form.value = { nome: '', descricao: '', plataforma: '', ano: '', preco: '' };
    uploadFile.value = null;
    if (document.getElementById('capa-upload')) {
      document.getElementById('capa-upload').value = '';
    }

  } catch (error) {
    console.error("Erro detalhado:", error);
    if (error.code === 'storage/unauthorized' || error.code === 'permission-denied') {
      statusMsg.value = 'Erro de Permissão: Verifique se as Regras (Rules) do Firestore e Storage no seu Firebase Console permitem gravação.';
    } else if (error.message && error.message.includes('bucket')) {
      statusMsg.value = 'Erro de Configuração: Verifique se o Storage está ativado no seu Firebase Console.';
    } else {
      statusMsg.value = 'Erro ao criar jogo: ' + (error.message || 'Erro desconhecido');
    }
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div class="admin-view">
    <div class="card admin-card">
      <div class="admin-header">
        <h1><i class="fa-solid fa-screwdriver-wrench"></i> Painel Secreto do Admin</h1>
        <p class="muted">Gerencie a loja inserindo novos games no Firebase.</p>
      </div>

      <form @submit.prevent="handleAddGame" class="admin-form">
        <div class="form-group row-flex">
          <div class="full-w">
            <label>Nome do Jogo *</label>
            <input 
              v-model="form.nome" 
              type="text" 
              placeholder="Ex: Sonic The Hedgehog" 
              class="form-control"
              required 
            />
          </div>
        </div>
        <div class="form-group">
          <label>Sinopse do Jogo</label>
          <textarea 
            v-model="form.descricao" 
            placeholder="Pequena descrição da história..." 
            class="form-control"
            rows="3"
          ></textarea>
        </div>

        <div class="form-group grid-row">
          <div>
            <label>Console (Tag) *</label>
            <select v-model="form.plataforma" class="form-control" required>
              <option value="" disabled selected>Selecione</option>
              <option v-for="cat in gameStore.categorias" :key="cat.id" :value="cat.nome">
                {{ cat.nome }}
              </option>
              <option value="Diversos">Outro</option>
            </select>
          </div>
          <div>
            <label>Ano de Lançamento</label>
            <input 
              v-model="form.ano" 
              type="number" 
              placeholder="Ex: 1991" 
              class="form-control" 
            />
          </div>
          <div>
            <label>Preço Sugerido (R$) *</label>
            <input 
              v-model="form.preco" 
              type="number" 
              step="0.01"
              placeholder="Ex: 119.99" 
              class="form-control"
              required 
            />
          </div>
        </div>
        <div class="form-group upload-section">
          <label><i class="fa-solid fa-image"></i> Fazer Upload da Capa</label>
          <input 
            id="capa-upload"
            type="file" 
            accept="image/png, image/jpeg, image/webp" 
            @change="onFileChange" 
            class="form-control file-input"
          />
          <p class="muted">Tamanho livre, a loja vai dimensionar pelo padrão automático.</p>
        </div>
        <div v-if="statusMsg" class="status-banner" :class="{ 'error': statusMsg.includes('❌') || statusMsg.includes('inválido') }">
          {{ statusMsg }}
        </div>

        <button type="submit" class="btn-primary submit-btn" :disabled="isLoading">
          <i class="fa-solid" :class="isLoading ? 'fa-spinner fa-spin' : 'fa-check'"></i>
          {{ isLoading ? 'Processando envio...' : 'Adicionar ao Catálogo Público' }}
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.admin-view {
  display: flex;
  justify-content: center;
  padding: 60px 20px;
  background-color: var(--bg-dark);
  min-height: calc(100vh - 160px);
}

.admin-card {
  max-width: 800px;
  width: 100%;
  padding: 40px;
  background-color: var(--bg-light);
  border-radius: 8px;
  border: 1px solid var(--border-color);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
}

.admin-header {
  text-align: center;
  margin-bottom: 40px;
  padding-bottom: 20px;
  border-bottom: 2px dashed var(--border-color);
}

.admin-header h1 {
  font-size: 1.8em;
  color: var(--text-primary);
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.admin-form {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.form-group label {
  display: block;
  font-weight: 600;
  margin-bottom: 8px;
  color: var(--text-primary);
  font-size: 0.9em;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.form-control {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid var(--border-color);
  background-color: var(--bg-dark);
  color: var(--text-primary);
  border-radius: 4px;
  font-size: 1em;
  transition: all 0.2s ease;
}

.form-control:focus {
  outline: none;
  border-color: var(--color-primary);
  background-color: var(--bg-darker);
  box-shadow: 0 0 0 3px rgba(100, 180, 255, 0.1);
}

textarea.form-control {
  resize: vertical;
  min-height: 100px;
}

.grid-row {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr;
  gap: 20px;
}

.upload-section {
  background-color: var(--bg-dark);
  padding: 24px;
  border-radius: 6px;
  border: 2px dashed var(--border-color);
  margin-top: 8px;
  transition: border-color 0.2s;
}

.upload-section:hover {
  border-color: var(--color-primary);
}

.file-input {
  background-color: transparent !important;
  color: var(--text-primary);
  border: none !important;
  padding: 10px 0 !important;
  cursor: pointer;
}

.status-banner {
  margin-top: 8px;
  padding: 16px;
  background-color: var(--bg-dark);
  border-radius: 4px;
  border-left: 5px solid var(--color-primary);
  color: var(--text-primary);
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
}

.status-banner.error {
  border-left-color: var(--color-danger);
  background-color: rgba(255, 0, 0, 0.05);
}

.submit-btn {
  width: 100%;
  margin-top: 10px;
  font-size: 1.1em;
  padding: 16px;
  font-weight: bold;
  letter-spacing: 1px;
}

@media (max-width: 768px) {
  .grid-row {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}
</style>
