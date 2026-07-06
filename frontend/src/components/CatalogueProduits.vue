<script setup>
defineProps({
    produits: Array
});

defineEmits(['ajouterAuPanier']);
</script>

<template>
  <div class="catalogue-container">
    <div class="catalogue-header">
      <h2>Nos Produits</h2>
      <p>{{ produits.length }} articles disponibles</p>
    </div>

    <div class="catalogue">
      <div class="carte" v-for="produit in produits" :key="produit.id">

        <!-- Badge rupture -->
        <div class="badge-rupture" v-if="produit.stock === 0">Rupture</div>

        <!-- Image -->
        <div class="carte-image">
          <img :src="produit.image" :alt="produit.nom" />
        </div>

        <!-- Infos -->
        <div class="carte-body">
          <h3>{{ produit.nom }}</h3>
          <div class="carte-stock">
            <span class="stock-dot" :class="produit.stock > 5 ? 'vert' : produit.stock > 0 ? 'orange' : 'rouge'"></span>
            <span>{{ produit.stock > 0 ? `${produit.stock} en stock` : 'Rupture de stock' }}</span>
          </div>
        </div>

        <!-- Prix + Bouton -->
        <div class="carte-footer">
          <span class="prix">{{ produit.prix }} €</span>
          <button
            class="btn-ajouter"
            :disabled="produit.stock === 0"
            @click="$emit('ajouterAuPanier', produit)"
          >
            {{ produit.stock === 0 ? '❌' : '🛒 Ajouter' }}
          </button>
        </div>

      </div>
    </div>
  </div>
</template>

<style scoped>
.catalogue-container {
  padding: 24px;
}

.catalogue-header {
  margin-bottom: 20px;
}

.catalogue-header h2 {
  font-size: 1.5rem;
  font-weight: 800;
  color: #1a1a2e;
  margin-bottom: 4px;
}

.catalogue-header p {
  color: #888;
  font-size: 0.9rem;
}

.catalogue {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 16px;
}

.carte {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0,0,0,0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  position: relative;
  display: flex;
  flex-direction: column;
}

.carte:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.12);
}

.badge-rupture {
  position: absolute;
  top: 10px;
  right: 10px;
  background: #e94560;
  color: white;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 20px;
  z-index: 1;
}

.carte-image {
  width: 100%;
  height: 140px;
  background: linear-gradient(135deg, #f5f7fa, #e8ecf1);
  overflow: hidden;
}

.carte-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.carte-body {
  padding: 12px 14px 6px;
  flex: 1;
}

.carte-body h3 {
  font-size: 0.95rem;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 8px;
}

.carte-stock {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.8rem;
  color: #888;
}

.stock-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  display: inline-block;
}

.stock-dot.vert { background: #27ae60; }
.stock-dot.orange { background: #f39c12; }
.stock-dot.rouge { background: #e94560; }

.carte-footer {
  padding: 10px 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid #f0f0f0;
  margin-top: 8px;
}

.prix {
  font-size: 1.1rem;
  font-weight: 800;
  color: #e94560;
}

.btn-ajouter {
  padding: 8px 12px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: 600;
  transition: all 0.3s ease;
  background: linear-gradient(135deg, #27ae60, #1e8449);
  color: white;
}

.btn-ajouter:hover:not(:disabled) {
  transform: scale(1.05);
  box-shadow: 0 4px 15px rgba(39, 174, 96, 0.4);
}

.btn-ajouter:disabled {
  background: #ddd;
  color: #999;
  cursor: not-allowed;
}
</style>