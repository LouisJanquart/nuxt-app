<script setup>
const end = () => {
  console.log('Countdown finished');
}
</script>

<template>
  <h1>About</h1>
  <my-button :label="5" @end="end" />
</template>