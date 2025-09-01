<template>
  <div class="page">
    <header>
      <nav>
        <nuxt-link to="/">Home</nuxt-link>
        <nuxt-link to="/about">About</nuxt-link>
        <nuxt-link to="/voyages">Voyages</nuxt-link>
        <nuxt-link to="/countries">Countries</nuxt-link>
      </nav>
    </header>
    <main>
      <slot></slot>
    </main>
  </div>
</template>