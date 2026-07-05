<script setup>
defineProps({
    panier: Array,
    totalArticles: Number,
    numeroCommande: Number,
    erreurCommande: String
});

defineEmits(['supprimerDuPanier', 'validerCommande', 'retourCatalogue']);
</script>

<template>
  <main>
    <h2>Mon Panier</h2>

    <!-- Message de succès -->
    <div v-if="numeroCommande" class="succes">
      <h3>✅ Commande validée !</h3>
      <p>Numéro de commande : <strong>{{ numeroCommande }}</strong></p>
      <button class="btn-retour" @click="$emit('retourCatalogue')">
        Retour au catalogue
      </button>
    </div>

    <div v-else>
      <div v-if="panier.length === 0" class="panier-vide">
        <p>Votre panier est vide.</p>
        <button class="btn-retour" @click="$emit('retourCatalogue')">
          Retour au catalogue
        </button>
      </div>
      <div v-else>
        <div class="panier-liste">
          <div class="panier-article" v-for="article in panier" :key="article.id">
            <span class="article-nom">{{ article.nom }}</span>
            <span class="article-quantite">Qté : {{ article.quantite }}</span>
            <button class="btn-supprimer" @click="$emit('supprimerDuPanier', article.id)">
              ✕ Retirer
            </button>
          </div>
        </div>
        <div class="panier-total">
          <p>Total articles : <strong>{{ totalArticles }}</strong></p>
        </div>
        <div v-if="erreurCommande" class="erreur">
          ⚠️ {{ erreurCommande }}
        </div>
        <div class="panier-actions">
          <button class="btn-retour" @click="$emit('retourCatalogue')">
            Retour au catalogue
          </button>
          <button class="btn-valider" @click="$emit('validerCommande')">
            Valider la commande
          </button>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
main { padding: 32px; }
main h2 { margin-bottom: 24px; color: #2c3e50; }
.panier-vide { text-align: center; margin-top: 48px; color: #7f8c8d; }
.panier-liste { display: flex; flex-direction: column; gap: 12px; margin-bottom: 24px; }
.panier-article {
  background: white;
  border-radius: 10px;
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 6px rgba(0,0,0,0.08);
}
.article-nom { font-weight: bold; color: #2c3e50; }
.article-quantite { color: #7f8c8d; }
.btn-supprimer {
  background: #e74c3c;
  color: white;
  border: none;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
}
.panier-total {
  background: white;
  border-radius: 10px;
  padding: 16px 24px;
  margin-bottom: 24px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.08);
  font-size: 1.1rem;
}
.panier-actions { display: flex; gap: 16px; }
.btn-retour {
  background: #7f8c8d;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
}
.btn-valider {
  background: #2980b9;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
}
.succes {
  background: #d5f5e3;
  border-radius: 10px;
  padding: 24px;
  text-align: center;
  color: #1e8449;
}
.succes h3 { font-size: 1.4rem; margin-bottom: 12px; }
.succes p { margin-bottom: 20px; font-size: 1.1rem; }
.erreur {
  background: #fadbd8;
  color: #c0392b;
  border-radius: 8px;
  padding: 12px 16px;
  margin-bottom: 16px;
}
</style>