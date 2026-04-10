<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../firebase/config";

const router = useRouter();
const email = ref("");
const senha = ref("");
const erro = ref("");
const modo = ref("login");
const entrar = async () => {
  erro.value = "";

  if (!email.value || !senha.value) {
    erro.value = "Preencha email e senha!";
    return;
  }

  try {
    await signInWithEmailAndPassword(auth, email.value, senha.value);
    router.push("/dashboard");
  } catch (e) {
    erro.value = "Email ou senha incorretos. Tente novamente!";
  }
};
const registrar = async () => {
  erro.value = "";

  if (!email.value || !senha.value) {
    erro.value = "Preencha email e senha!";
    return;
  }

  try {
    await createUserWithEmailAndPassword(auth, email.value, senha.value);
    router.push("/dashboard");
  } catch (e) {
    erro.value = "Erro ao cadastrar. Email pode já estar em uso!";
  }
};
const toggleModo = () => {
  modo.value = modo.value === "login" ? "registrar" : "login";
  erro.value = "";
  email.value = "";
  senha.value = "";
};
</script>

<template>
  <div class="login-container">
    <section class="card login-card">
      <!-- HEADER -->
      <div class="login-header">
        <h1 class="login-title">
          <i class="fa-solid fa-key"></i>
          {{ modo === "login" ? "FAÇA LOGIN" : "CRIE CONTA" }}
        </h1>
        <p class="login-subtitle">
          {{
            modo === "login"
              ? "Entre no seu universo de games retrô"
              : "Junte-se à nossa comunidade arcade"
          }}
        </p>
      </div>
      <form
        @submit.prevent="modo === 'login' ? entrar() : registrar()"
        class="login-form"
      >
        <div class="field">
          <label for="email" class="field-label">
            <i class="fa-solid fa-envelope"></i> E-mail
          </label>
          <input
            id="email"
            v-model="email"
            type="email"
            placeholder="seu@email.com"
            class="input-field"
            required
          />
        </div>
        <div class="field">
          <label for="senha" class="field-label">
            <i class="fa-solid fa-lock"></i> Senha
          </label>
          <input
            id="senha"
            v-model="senha"
            type="password"
            placeholder=""
            class="input-field"
            required
          />
        </div>
        <div v-if="erro" class="error-message">
          <i class="fa-solid fa-circle-exclamation"></i>
          {{ erro }}
        </div>
        <div class="actions-login">
          <button class="btn-primary" type="submit">
            <i
              :class="
                modo === 'login'
                  ? 'fa-solid fa-sign-in-alt'
                  : 'fa-solid fa-user-plus'
              "
            ></i>
            {{ modo === "login" ? "Entrar" : "Cadastrar" }}
          </button>
        </div>
      </form>
      <div class="divider">
        <span>OU</span>
      </div>
      <div class="toggle-mode">
        <p class="toggle-text">
          {{ modo === "login" ? "Não tem conta?" : "Já tem conta?" }}
        </p>
        <button class="btn-secondary" type="button" @click="toggleModo">
          <i
            :class="
              modo === 'login'
                ? 'fa-solid fa-user-plus'
                : 'fa-solid fa-sign-in-alt'
            "
          ></i>
          {{ modo === "login" ? "Crear Conta" : "Fazer Login" }}
        </button>
      </div>
      <p class="login-footer">
        <i class="fa-solid fa-shield"></i>
        Seus dados são protegidos e seguros com Firebase
      </p>
    </section>
  </div>
</template>

<style scoped>
.login-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 300px);
  gap: 40px;
  padding: 40px 24px;
}

.login-card {
  max-width: 450px;
  width: 100%;
}
.login-header {
  text-align: center;
  margin-bottom: 32px;
}

.login-title {
  font-size: 2em;
  color: var(--color-primary);
  text-shadow: var(--shadow-neon-green);
  margin: 0 0 8px 0;
  text-transform: uppercase;
  letter-spacing: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.login-subtitle {
  color: var(--text-secondary);
  font-size: 0.95em;
  margin: 0;
  text-shadow: 0 0 3px var(--color-accent);
}
.login-form {
  margin-bottom: 24px;
}

.field-label {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--text-primary);
  font-weight: bold;
  text-transform: uppercase;
  font-size: 0.9em;
  letter-spacing: 1px;
  margin-bottom: 8px;
}

.hint {
  font-size: 0.8em;
  color: var(--text-muted);
  font-weight: normal;
  text-transform: none;
  letter-spacing: 0;
}

.input-field {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid var(--color-accent);
  background: rgba(0, 255, 204, 0.05);
  color: var(--text-secondary);
  font-size: 1em;
  font-family: "Courier New", monospace;
  transition: all 0.2s ease;
  margin-bottom: 16px;
}

.input-field:focus {
  outline: none;
  box-shadow:
    0 0 15px var(--color-accent),
    inset 0 0 10px rgba(0, 255, 204, 0.1);
  background: rgba(0, 255, 204, 0.1);
}

.input-field::placeholder {
  color: var(--text-muted);
}
.error-message {
  background: rgba(255, 0, 85, 0.1);
  border: 2px solid var(--color-danger);
  color: #ff6688;
  padding: 12px;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.9em;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 0 8px rgba(255, 0, 85, 0.3);
}

.error-message i {
  color: var(--color-danger);
  font-size: 1.1em;
}
.actions-login {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
}

.btn-primary {
  flex: 1;
  background: linear-gradient(135deg, var(--color-primary), #00cc00);
  border-color: var(--color-primary);
  color: var(--bg-darker);
  padding: 14px;
  font-size: 1em;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 1px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.btn-primary:hover {
  box-shadow: var(--shadow-neon-green);
  transform: scale(1.05);
}

.btn-secondary {
  flex: 1;
  background: linear-gradient(135deg, var(--color-secondary), #cc00ff);
  border-color: var(--color-secondary);
  color: #fff;
  padding: 10px 16px;
  font-size: 0.9em;
}

.btn-secondary:hover {
  box-shadow: var(--shadow-neon-purple);
}
.divider {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 24px 0;
  color: var(--text-muted);
  font-size: 0.85em;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.divider::before,
.divider::after {
  content: "";
  flex: 1;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    var(--color-secondary),
    transparent
  );
}
.toggle-mode {
  text-align: center;
  padding: 16px;
  background: rgba(255, 0, 255, 0.05);
  border: 1px dashed var(--color-secondary);
}

.toggle-text {
  margin: 0 0 12px 0;
  color: var(--text-secondary);
  font-size: 0.9em;
}
.login-footer {
  text-align: center;
  margin: 24px 0 0 0;
  font-size: 0.8em;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}
.arcade-decoration {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.pixel-line {
  width: 120px;
  height: 2px;
  background: repeating-linear-gradient(
    90deg,
    var(--color-primary),
    var(--color-primary) 8px,
    transparent 8px,
    transparent 16px
  );
  box-shadow: var(--shadow-neon-green);
}

.arcade-text {
  font-family: "Press Start 2P", cursive;
  font-size: 0.75em;
  color: var(--color-secondary);
  text-shadow: var(--shadow-neon-purple);
  text-align: center;
  letter-spacing: 2px;
}
@media (max-width: 768px) {
  .login-container {
    flex-direction: column;
    gap: 24px;
    min-height: auto;
  }

  .login-title {
    font-size: 1.5em;
  }

  .arcade-decoration {
    display: none;
  }
}

@media (max-width: 480px) {
  .login-container {
    padding: 20px 12px;
  }

  .login-card {
    padding: 16px !important;
  }

  .login-title {
    font-size: 1.2em;
  }

  .login-subtitle {
    font-size: 0.85em;
  }

  .field-label {
    font-size: 0.85em;
  }

  .input-field {
    padding: 10px 12px;
    font-size: 0.95em;
  }
}
</style>
