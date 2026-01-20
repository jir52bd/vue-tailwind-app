<script setup lang="ts">
import { reactive } from 'vue'
import { useCartStore } from '../stores/cart'
import { useRouter } from 'vue-router'

const cart = useCartStore()
const router = useRouter()

// 🧾 Customer form data
const form = reactive({
  name: '',
  phone: '',
  address: '',
  paymentMethod: 'cash',
})

// Empty cart guard
if (cart.items.length === 0) {
  router.push('/cart')
}

//  Place order
const placeOrder = () => {
  if (!form.name || !form.phone || !form.address) {
    alert('Please fill all required fields')
    return
  }

  const order = {
    customer: { ...form },
    items: cart.items,
    total: cart.cartTotal,
    createdAt: new Date(),
  }

  console.log('ORDER DATA:', order)

  //  Clear cart
  cart.clearCart()

  alert('Order placed successfully!')
  router.push('/')
}
</script>


<template>
  <div class="max-w-5xl mx-auto mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">

    <!-- Left: Customer Info -->
    <div class="bg-white dark:bg-gray-900 p-6 rounded shadow">
      <h2 class="text-xl font-bold mb-4 dark:text-gray-300">Billing Details</h2>
      <p class="text-gray-700 dark:text-gray-300">Name:</p>
      <input v-model="form.name" placeholder="Full Name" class="input focus:ring-blue-500 focus:border-blue-500 w-full" />
      <p class="text-gray-700 dark:text-gray-300">Phone:</p>
      <input v-model="form.phone" placeholder="Phone Number" class="input focus:ring-blue-500 focus:border-blue-500 w-full" />
      <p class="text-gray-700 dark:text-gray-300">Address:</p>
      <textarea v-model="form.address" placeholder="Address" class="input focus:ring-blue-500 focus:border-blue-500 w-full" />
      <div class="mt-4">
        <label class="block mb-1 dark:text-gray-300">Payment Method</label>
        <select v-model="form.paymentMethod" class="input">
          <option value="cash">Cash on Delivery</option>
          <option value="card">Card (Demo)</option>
        </select>
      </div>
    </div>

    <!-- Right: Order Summary -->
    <div class="bg-white dark:bg-gray-900 dark:text-gray-200 p-6 rounded shadow">
      <h2 class="text-xl font-bold mb-4">Order Summary</h2>

      <div
        v-for="item in cart.items"
        :key="item.id"
        class="flex justify-between border-b py-2"
      >
        <span>{{ item.name }} × {{ item.quantity }}</span>
        <span>${{ item.price * item.quantity }}</span>
      </div>

      <div class="flex justify-between mt-4 font-bold text-lg">
        <span>Total</span>
        <span>${{ cart.cartTotal }}</span>
      </div>

      <button
        @click="placeOrder"
        class="mt-6 w-full px-4 py-2 bg-blue-600 text-white rounded"
      >
        Place Order
      </button>
    </div>

  </div>
</template>
