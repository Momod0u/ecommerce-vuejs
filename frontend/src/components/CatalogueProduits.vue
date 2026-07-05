<script setup>
defineProps({
    produits: Array
});

defineEmits(['ajouterAuPanier']);
</script>

<template>
  <main>
    <h2>Nos Produits</h2>
    <div class="catalogue">
      <div class="carte" v-for="produit in produits" :key="produit.id">
        <img :src="produit.image" :alt="produit.nom" />
        <h3>{{ produit.nom }}</h3>
        <p class="stock">Stock : {{ produit.stock }}</p>
        <button
          class="btn-ajouter"
          :disabled="produit.stock === 0"
          @click="$emit('ajouterAuPanier', produit)"
        >
          {{ produit.stock === 0 ? 'Rupture de stock' : 'Ajouter au panier' }}
        </button>
      </div>
    </div>
  </main>
</template>

<style scoped>
main { padding: 32px; }
main h2 { margin-bottom: 24px; color: #2c3e50; }
.catalogue {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 24px;
}
.carte {
  background: white;
  border-radius: 12px;
  padding: 16px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
.carte img {
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 12px;
  background: #ddd;
}
.carte h3 { margin-bottom: 8px; color: #2c3e50; }
.stock { color: #7f8c8d; margin-bottom: 12px; font-size: 0.9rem; }
.btn-ajouter {
  background: #27ae60;
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 8px;
  cursor: pointer;
  width: 100%;
  font-size: 0.95rem;
}
.btn-ajouter:disabled { background: #bdc3c7; cursor: not-allowed; }
</style>