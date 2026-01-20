<script setup>
// import { useTheme } from './composables/useTheme'
// import { useTheme } from '../composables/useTheme';
import { useThemeStore } from '../stores/theme';
import { useCartStore } from '../stores/cart'

// const { isDark, setTheme } = useTheme()
const theme = useThemeStore()
const cart = useCartStore()
</script>


<template>
<nav class="flex justify-between items-center px-6 py-4
bg-gray-100 dark:bg-gray-900
text-black dark:text-white">


<div class="flex gap-4 items-center">
<RouterLink to="/" class="hover:underline">Home</RouterLink>
<RouterLink to="/products" class="hover:underline">Products</RouterLink>
<RouterLink to="/course" class="hover:underline">Courses</RouterLink>
<RouterLink to="/about" class="hover:underline">About</RouterLink>
<RouterLink to="/contact" class="hover:underline">Contact</RouterLink>
</div>

<div>
<RouterLink
  to="/cart"
  class="relative px-4 py-2 rounded bg-white dark:bg-gray-700 shadow mr-4"
>
  🛒 Cart
  <span
    v-if="cart.cartCount > 0"
    class="absolute -top-2 -right-2 bg-red-600 text-white text-xs px-2 rounded-full"
  >
    {{ cart.cartCount }}
  </span>
</RouterLink>

    <button
@click="theme.setTheme(!theme.isDark)"
class="px-4 py-2 rounded
bg-white dark:bg-gray-700 shadow"
>
{{ theme.isDark ? '🌙 Dark' : '☀️ Light' }}
</button>
</div>
</nav>
</template>