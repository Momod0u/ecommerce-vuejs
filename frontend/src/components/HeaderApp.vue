<script setup>
defineProps({
    totalArticles: Number
});
</script>

<template>
  <header class="header">
    <div class="header-logo">
      <span class="logo-icon">🛍️</span>
      <span class="logo-text">ShopVue</span>
    </div>
    <div class="header-info">
      <span class="info-panier">
        🛒 {{ totalArticles }} article(s) dans le panier
      </span>
    </div>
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

.info-panier {
  color: rgba(255,255,255,0.8);
  font-size: 0.95rem;
  font-weight: 600;
  background: rgba(255,255,255,0.1);
  padding: 8px 16px;
  border-radius: 20px;
}
</style>