<script setup>
defineProps({
    totalArticles: Number,
    vueActive: String
});

defineEmits(['togglePanier', 'toggleAdmin', 'toggleCatalogue']);
</script>

<template>
  <header class="header">
    <div class="header-logo">
      <span class="logo-icon">🛍️</span>
      <span class="logo-text">ShopRace</span>
    </div>

    <nav class="navbar">
      <button
        class="nav-btn"
        :class="{ active: vueActive === 'catalogue' }"
        @click="$emit('toggleCatalogue')"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
          <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
        </svg> Accueil  
      </button>
      <button
        class="nav-btn"
        :class="{ active: vueActive === 'panier' }"
        @click="$emit('togglePanier')"
      >
        🛒 Panier
        <span class="badge" v-if="totalArticles > 0">{{ totalArticles }}</span>
      </button>
      <button
        class="nav-btn"
        :class="{ active: vueActive === 'admin' }"
        @click="$emit('toggleAdmin')"
      >
        ⚙️ Gestion
      </button>
    </nav>
  </header>
</template>

<style scoped>
.header {
  background: linear-gradient(135deg, #1a1a2e, #16213e);
  padding: 0 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 70px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-logo {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo-icon { font-size: 1.8rem; }

.logo-text {
  font-size: 1.5rem;
  font-weight: 800;
  background: linear-gradient(135deg, #e94560, #0f3460);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: 1px;
}

.navbar {
  display: flex;
  gap: 8px;
  background: rgba(255,255,255,0.05);
  padding: 6px;
  border-radius: 14px;
}

.nav-btn {
  background: transparent;
  color: rgba(255,255,255,0.6);
  border: none;
  padding: 10px 20px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: 600;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  position: relative;
}

.nav-btn:hover {
  background: rgba(255,255,255,0.1);
  color: white;
}

.nav-btn.active {
  background: linear-gradient(135deg, #e94560, #c0392b);
  color: white;
  box-shadow: 0 4px 15px rgba(233, 69, 96, 0.4);
}

.badge {
  background: white;
  color: #e94560;
  font-size: 0.75rem;
  font-weight: 800;
  padding: 2px 7px;
  border-radius: 20px;
  min-width: 20px;
  text-align: center;
}
</style>