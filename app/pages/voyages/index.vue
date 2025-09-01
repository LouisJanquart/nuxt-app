<script setup>
const { data } = await useFetch('https://ingrwf12.cepegra-frontend.xyz/cockpit1/api/content/items/voyages')
const items = data.value
</script>

<template>
  <h1>Voyages</h1>
  {{ items.length }} voyages trouvés
  <ul class="listing">
    <li v-for="(item, key) in items" :key="key">
      <NuxtLink :to="`/voyages/${item._id}`">{{ item['voyages-label'] }}</NuxtLink>
    </li>
  </ul>
</template>