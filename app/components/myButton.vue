<script setup>
const props = defineProps( {
  label: Number,
  default: 0
})
const valInit = ref(props.label)
const emits = defineEmits(['end'])
const test = () => {
  const decompte = setInterval(() => {
    valInit.value--
    if(valInit.value <= 0){
      emits('end')
      clearInterval(decompte)
    }
  }, 1000)
}
</script>

<template>
  <button @click="test" class="my-button">{{ valInit }}</button>
</template>

