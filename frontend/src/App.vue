<script setup>
import { ref, computed, onMounted } from 'vue';
import api from './services/api';
import HeaderApp from './components/HeaderApp.vue';
import CatalogueProduits from './components/CatalogueProduits.vue';
import PanierVue from './components/PanierVue.vue';
import AdminVue from './components/AdminVue.vue';

const produits = ref([]);
const panier = ref([]);
const vueActive = ref('catalogue');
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
    vueActive.value = 'catalogue';
    numeroCommande.value = null;
}

const toggleCatalogue = () => { vueActive.value = 'catalogue'; }
const togglePanier = () => { vueActive.value = 'panier'; }
const toggleAdmin = () => { vueActive.value = 'admin'; }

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

    <HeaderApp
      :totalArticles="totalArticles"
      :vueActive="vueActive"
      @toggleCatalogue="toggleCatalogue"
      @togglePanier="togglePanier"
      @toggleAdmin="toggleAdmin"
    />

    <Transition name="fade" mode="out-in">

      <AdminVue
        v-if="vueActive === 'admin'"
        key="admin"
        :produits="produits"
        @ajouterProduit="ajouterProduit"
        @modifierProduit="modifierProduit"
        @supprimerProduit="supprimerProduit"
      />

      <CatalogueProduits
        v-else-if="vueActive === 'catalogue'"
        key="catalogue"
        :produits="produits"
        @ajouterAuPanier="ajouterAuPanier"
      />

      <PanierVue
        v-else
        key="panier"
        :panier="panier"
        :totalArticles="totalArticles"
        :numeroCommande="numeroCommande"
        :erreurCommande="erreurCommande"
        @supprimerDuPanier="supprimerDuPanier"
        @validerCommande="validerCommande"
        @retourCatalogue="retourCatalogue"
      />

    </Transition>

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
}

.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>