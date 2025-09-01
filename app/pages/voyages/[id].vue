<script setup>
const route = useRoute()
const id = route.params.id
const { data } = await useFetch(`https://ingrwf12.cepegra-frontend.xyz/cockpit1/api/content/item/voyages/${id}`)
const items = data.value
</script>

<template>
  <div>
  <h1>{{ items['voyages-label'] }}</h1>
  <p>{{ items['voyages-description'] }}</p>
  <p>Prix : {{ items['voyages-prix'] }} €</p>
  </div>
</template>