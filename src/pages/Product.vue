<script setup lang="ts">
import ProductHome from '../components/ProductHome.vue'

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
</script>

<template>
  <!-- ✅ props দিয়ে data পাঠানো -->
  <ProductHome :products="products" />
</template>
