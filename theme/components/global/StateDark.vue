<script setup>
import { useData } from 'vitepress'
const { isDark } = useData()

</script>

<template>
  <button class="p-2 text-xl" @click="isDark = !isDark" aria-label="Toggle dark mode"
    v-tooltip.right="'Toggle dark mode'">
    <div class="i-hugeicons-moon-02" v-show="isDark"></div>
    <div class="i-hugeicons-sun-02" v-show="!isDark"></div>
  </button>
</template>
