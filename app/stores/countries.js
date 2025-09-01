import { defineStore } from "pinia";

export const useCountriesStore = defineStore("countries", {
  state: () => ({
    countries: ["France", "Allemagne", "Italie", "Espagne"],
  }),
  getters: {
    nbCountries: (state) => state.countries.length,
    allCountries: (state) => state.countries,
    oneCountry: (id) => state.countries[id],
  },
  actions: {
    async loadCountries() {
      const { data } = await useFetch(
        "https://ingrwf12.cepegra-frontend.xyz/cockpit1/api/content/items/pays"
      );
      this.countries = data.value;
    },
  },
});
