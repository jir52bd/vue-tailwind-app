<script setup lang="ts">
import { useCartStore } from '../stores/cart'

const cart = useCartStore()
</script>

<template>
  <div class="max-w-4xl mx-auto mt-10 p-6 bg-white border text-white dark:bg-gray-800 rounded shadow">

    <h1 class="text-2xl font-bold mb-6">Your Cart</h1>

    <!-- Empty cart -->
    <div v-if="cart.items.length === 0" class="text-center text-gray-500">
      🛒 Your cart is empty
    </div>

    <!-- Cart items -->
    <div v-else>
      <div
        v-for="item in cart.items"
        :key="item.id"
        class="flex items-center justify-between border-b py-4"
      >
        <div class="flex items-center gap-4">
          <img :src="item.imageSrc" class="w-20 h-20 rounded object-cover" />

          <div>
            <h2 class="font-semibold">{{ item.name }}</h2>
            <p class="text-sm text-gray-500">Color: {{ item.color }}</p>
            <p class="text-sm">Price: ${{ item.price }}</p>
          </div>
        </div>

        <div class="flex items-center gap-4">
          <span>Qty: {{ item.quantity }}</span>

          <button
            @click="cart.removeFromCart(item.id)"
            class="text-red-600 hover:underline"
          >
            Remove
          </button>
        </div>
      </div>

      <!-- Total -->
      <div class="flex justify-between mt-6 text-lg font-bold">
        <span>Total</span>
        <span>${{ cart.cartTotal }}</span>
      </div>

      <div class="mt-6 text-right">
        <!-- <button class="px-6 py-2 bg-green-600 text-white rounded">
          Checkout
        </button> -->
        <RouterLink to="/checkout" class="px-6 py-2 bg-green-600 text-white rounded">
          Proceed to Checkout
        </RouterLink>
      </div>
    </div>

  </div>
</template>
