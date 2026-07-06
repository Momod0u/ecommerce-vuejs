<script setup>
import { ref, computed, onMounted } from 'vue';
import api from './services/api';
import HeaderApp from './components/HeaderApp.vue';
import CatalogueProduits from './components/CatalogueProduits.vue';
import PanierVue from './components/PanierVue.vue';
import AdminVue from './components/AdminVue.vue';

const produits = ref([]);
const panier = ref([]);
const numeroCommande = ref(null);
const erreurCommande = ref('');

const chargerProduits = async () => {
    const res = await api.get('/produits');
    produits.value = res.data;
}

onMounted(() => {
    chargerProduits();
});

const ajouterAuPanier = (produit) => {
    const articleExistant = panier.value.find(a => a.id === produit.id);
    if (articleExistant) {
        if (articleExistant.quantite < produit.stock) {
            articleExistant.quantite++;
            produit.stock--;
        }
    } else {
        panier.value.push({ ...produit, quantite: 1 });
        produit.stock--;
    }
}

const supprimerDuPanier = (id) => {
    const article = panier.value.find(a => a.id === id);
    const produit = produits.value.find(p => p.id === id);
    if (article.quantite > 1) {
        article.quantite--;
        produit.stock++;
    } else {
        panier.value = panier.value.filter(a => a.id !== id);
        produit.stock++;
    }
}

const totalArticles = computed(() => {
    return panier.value.reduce((acc, a) => acc + a.quantite, 0);
});

const prixTotal = computed(() => {
    return panier.value.reduce((acc, a) => acc + (a.prix * a.quantite), 0).toFixed(2);
});

const validerCommande = async () => {
    try {
        erreurCommande.value = '';
        const res = await api.post('/produits/commande', panier.value);
        numeroCommande.value = res.data.numeroCommande;
        panier.value = [];
        await chargerProduits();
    } catch (error) {
        erreurCommande.value = error.response.data.msg;
    }
}

const retourCatalogue = () => {
    numeroCommande.value = null;
}

const ajouterProduit = async (data) => {
    await api.post('/produits', data);
    await chargerProduits();
}

const modifierProduit = async (data) => {
    await api.put(`/produits/${data.id}`, data);
    await chargerProduits();
}

const supprimerProduit = async (id) => {
    await api.delete(`/produits/${id}`);
    await chargerProduits();
}
</script>

<template>
  <div class="app">

    <HeaderApp :totalArticles="totalArticles" />

    <!-- Layout principal -->
    <div class="layout">

      <!-- Gauche : Catalogue -->
      <div class="section-catalogue">
        <CatalogueProduits
          :produits="produits"
          @ajouterAuPanier="ajouterAuPanier"
        />
      </div>

      <!-- Droite : Panier -->
      <div class="section-panier">
        <PanierVue
          :panier="panier"
          :totalArticles="totalArticles"
          :prixTotal="prixTotal"
          :numeroCommande="numeroCommande"
          :erreurCommande="erreurCommande"
          @supprimerDuPanier="supprimerDuPanier"
          @validerCommande="validerCommande"
          @retourCatalogue="retourCatalogue"
        />
      </div>

    </div>

    <!-- Bas : Admin -->
    <div class="section-admin">
      <AdminVue
        :produits="produits"
        @ajouterProduit="ajouterProduit"
        @modifierProduit="modifierProduit"
        @supprimerProduit="supprimerProduit"
      />
    </div>

  </div>
</template>

<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  background: #f0f2f5;
  font-family: 'Segoe UI', Arial, sans-serif;
}
</style>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.layout {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 0;
  flex: 1;
}

.section-catalogue {
  border-right: 1px solid #e0e0e0;
  min-height: 60vh;
}

.section-panier {
  background: white;
  min-height: 60vh;
}

.section-admin {
  border-top: 2px solid #e0e0e0;
  background: #f8f9fa;
}
</style>