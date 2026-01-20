<script setup lang="ts">
import { useRoute } from 'vue-router'
import { useCartStore } from '../stores/cart'

const route = useRoute()
const productId = Number(route.params.id)

const products = [
  {
    id: 1,
    name: 'Basic Tee',
    color: 'Black',
    price: '$35',
    imageSrc: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-01-related-product-01.jpg',
  },
  {
    id: 2,
    name: 'Artwork Tee',
    color: 'White',
    price: '$35',
    imageSrc: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-01-related-product-04.jpg',
  },
  {
    id: 3,
    name: 'Basic Tee',
    color: 'Navy',
    price: '$35',
    imageSrc: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-01-related-product-02.jpg',
  },
  {
    id: 4,
    name: 'Artwork Tee',
    color: 'Gray',
    price: '$35',
    imageSrc: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-01-related-product-03.jpg',
  },
  
]

const product = products.find(p => p.id === productId)


const cart = useCartStore()

const addToCart = () => {
  if (product) {
    cart.addToCart(product)
  }
}

</script>

<template>
  <div class="mt-10 text-center">
    <div v-if="product" class="bg-white dark:bg-gray-700 rounded-md shadow-md p-6 inline-block">
      <div class="grid grid-cols-2 gap-4 mb-4">
        <div>
          <img :src="product.imageSrc" class="aspect-square w-full rounded-md bg-gray-200 object-cover group-hover:opacity-75 lg:aspect-auto lg:h-80" />  
        </div>
        <div class="text-gray-300 p-3">
          <h1 class="text-2xl font-bold">{{ product.name }}</h1>
          <p class="mt-2">Price: {{ product.price }}</p>
          <p class="mt-2">Color: {{ product.color }}</p>
          <p>ID: {{ product.id }}</p>
          <div>
            <button @click="addToCart" class="mt-4 px-4 py-2 bg-sky-600 text-white rounded hover:bg-blue-700">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
      
    </div>

    <div v-else>
      ❌ Product not found
    </div>
  </div>
</template>
