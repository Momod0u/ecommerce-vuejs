<script setup>
defineProps({
    panier: Array,
    totalArticles: Number,
    prixTotal: String,
    numeroCommande: Number,
    erreurCommande: String
});

defineEmits(['supprimerDuPanier', 'validerCommande', 'retourCatalogue']);
</script>

<template>
  <div class="panier-container">
    <div class="panier-header">
      <h2>🛒 Mon Panier</h2>
      <span class="badge-total" v-if="totalArticles > 0">{{ totalArticles }}</span>
    </div>

    <!-- Message succès -->
    <div v-if="numeroCommande" class="succes-card">
      <div class="succes-icon">🎉</div>
      <h3>Commande validée !</h3>
      <p>Numéro : <strong>#{{ numeroCommande }}</strong></p>
      <button class="btn-retour" @click="$emit('retourCatalogue')">
        Continuer
      </button>
    </div>

    <div v-else>

      <!-- Panier vide -->
      <div v-if="panier.length === 0" class="panier-vide">
        <div class="vide-icon">🛒</div>
        <p>Votre panier est vide</p>
      </div>

      <!-- Liste articles -->
      <div v-else>
        <div class="panier-liste">
          <div class="panier-article" v-for="article in panier" :key="article.id">
            <div class="article-image">
              <img :src="article.image" :alt="article.nom" />
            </div>
            <div class="article-info">
              <h4>{{ article.nom }}</h4>
              <span class="article-prix">{{ article.prix }} €</span>
              <span class="article-qte">Qté : {{ article.quantite }}</span>
            </div>
            <button class="btn-retirer" @click="$emit('supprimerDuPanier', article.id)">
              ✕
            </button>
          </div>
        </div>

        <!-- Résumé -->
        <div class="panier-resume">
          <div class="resume-ligne">
            <span>Total articles</span>
            <strong>{{ totalArticles }}</strong>
          </div>
          <div class="resume-ligne total">
            <span>Prix total</span>
            <strong class="prix-total">{{ prixTotal }} €</strong>
          </div>
        </div>

        <!-- Erreur -->
        <div v-if="erreurCommande" class="erreur">
          ⚠️ {{ erreurCommande }}
        </div>

        <!-- Bouton valider -->
        <button class="btn-valider" @click="$emit('validerCommande')">
          ✅ Valider la commande
        </button>
      </div>

    </div>
  </div>
</template>

<style scoped>
.panier-container {
  padding: 24px;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.panier-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}

.panier-header h2 {
  font-size: 1.5rem;
  font-weight: 800;
  color: #1a1a2e;
}

.badge-total {
  background: #e94560;
  color: white;
  font-size: 0.8rem;
  font-weight: 800;
  padding: 2px 8px;
  border-radius: 20px;
}

/* Panier vide */
.panier-vide {
  text-align: center;
  padding: 48px 20px;
  color: #888;
}

.vide-icon {
  font-size: 3rem;
  margin-bottom: 12px;
}

/* Liste articles */
.panier-liste {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 16px;
  max-height: 45vh;
  overflow-y: auto;
}

.panier-article {
  background: #f8f9fa;
  border-radius: 12px;
  padding: 10px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.article-image {
  width: 50px;
  height: 50px;
  border-radius: 8px;
  overflow: hidden;
  background: #eee;
  flex-shrink: 0;
}

.article-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.article-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.article-info h4 {
  font-size: 0.85rem;
  font-weight: 700;
  color: #1a1a2e;
}

.article-prix {
  font-size: 0.85rem;
  font-weight: 700;
  color: #e94560;
}

.article-qte {
  font-size: 0.75rem;
  color: #888;
}

.btn-retirer {
  background: #fff0f3;
  color: #e94560;
  border: none;
  width: 30px;
  height: 30px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: 700;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.btn-retirer:hover {
  background: #e94560;
  color: white;
}

/* Résumé */
.panier-resume {
  background: #f8f9fa;
  border-radius: 12px;
  padding: 14px 16px;
  margin-bottom: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.resume-ligne {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.9rem;
  color: #555;
}

.resume-ligne.total {
  border-top: 1px solid #e0e0e0;
  padding-top: 8px;
  margin-top: 4px;
}

.prix-total {
  font-size: 1.2rem;
  color: #e94560;
}

/* Erreur */
.erreur {
  background: #fff0f3;
  color: #e94560;
  border-radius: 10px;
  padding: 10px 14px;
  margin-bottom: 12px;
  font-size: 0.85rem;
}

/* Bouton valider */
.btn-valider {
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, #e94560, #c0392b);
  color: white;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 700;
  transition: all 0.3s ease;
}

.btn-valider:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(233, 69, 96, 0.4);
}

/* Succès */
.succes-card {
  background: #d5f5e3;
  border-radius: 16px;
  padding: 24px;
  text-align: center;
  color: #1e8449;
}

.succes-icon {
  font-size: 3rem;
  margin-bottom: 12px;
}

.succes-card h3 {
  font-size: 1.3rem;
  font-weight: 800;
  margin-bottom: 8px;
}

.succes-card p {
  margin-bottom: 16px;
  font-size: 0.95rem;
}

.btn-retour {
  background: #27ae60;
  color: white;
  border: none;
  padding: 10px 24px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: 600;
}
</style>