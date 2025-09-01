<script setup>
import { useCountriesStore } from '~/stores/countries';

const countriesStore = useCountriesStore();
countriesStore.loadCountries();
</script>

<template>
<h1>Countries</h1>
<ul>
  <li v-for="(item, key) in countriesStore.allCountries" :key="key">{{ item['pays-name'] }}</li>
</ul>
</template>