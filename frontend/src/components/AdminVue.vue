<script setup>
import { ref } from 'vue';

defineProps({
  produits: Array
});

const emit = defineEmits(['ajouterProduit', 'modifierProduit', 'supprimerProduit']);

const formulaire = ref({ nom: '', stock: '', image: '' });
const produitEnEdition = ref(null);

const editerProduit = (produit) => {
  produitEnEdition.value = produit.id;
  formulaire.value = { nom: produit.nom, stock: produit.stock, image: produit.image };
}

const annulerEdition = () => {
  produitEnEdition.value = null;
  formulaire.value = { nom: '', stock: '', image: '' };
}

const soumettre = () => {
  if (produitEnEdition.value) {
    emit('modifierProduit', { id: produitEnEdition.value, ...formulaire.value });
    annulerEdition();
  } else {
    emit('ajouterProduit', { ...formulaire.value });
    formulaire.value = { nom: '', stock: '', image: '' };
  }
}
</script>

<template>
  <main>
    <h2>Administration des Produits</h2>

    <div class="formulaire">
      <h3>{{ produitEnEdition ? 'Modifier le produit' : 'Ajouter un produit' }}</h3>
      <input v-model="formulaire.nom" placeholder="Nom du produit" />
      <input v-model="formulaire.stock" type="number" placeholder="Stock" />
      <input v-model="formulaire.image" placeholder="Image (nom du fichier)" />
      <div class="formulaire-actions">
        <button class="btn-valider" @click="soumettre">
          {{ produitEnEdition ? 'Modifier' : 'Ajouter' }}
        </button>
        <button v-if="produitEnEdition" class="btn-retour" @click="annulerEdition">
          Annuler
        </button>
      </div>
    </div>

    <div class="admin-liste">
      <div class="admin-article" v-for="produit in produits" :key="produit.id">
        <span class="article-nom">{{ produit.nom }}</span>
        <span class="article-quantite">Stock : {{ produit.stock }}</span>
        <div class="admin-btns">
          <button class="btn-editer" @click="editerProduit(produit)">✏️ Modifier</button>
          <button class="btn-supprimer" @click="$emit('supprimerProduit', produit.id)">🗑️ Supprimer</button>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
main {
  padding: 32px;
}

main h2 {
  margin-bottom: 24px;
  color: #2c3e50;
}

.formulaire {
  background: white;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 500px;
}

.formulaire h3 {
  color: #2c3e50;
  margin-bottom: 8px;
}

.formulaire input {
  padding: 10px 14px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
}

.formulaire-actions {
  display: flex;
  gap: 12px;
}

.admin-liste {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.admin-article {
  background: white;
  border-radius: 10px;
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
}

.admin-btns {
  display: flex;
  gap: 10px;
}

.btn-editer {
  background: #f39c12;
  color: white;
  border: none;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
}

.btn-supprimer {
  background: #e74c3c;
  color: white;
  border: none;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
}

.btn-valider {
  background: #2980b9;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
}

.btn-retour {
  background: #7f8c8d;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
}
</style>