<script setup>
import ProductHome from '../components/ProductHome.vue';
import { useThemeStore } from '../stores/theme';
const theme = useThemeStore();

const categories = [
    { id: 1, name: 'Category 1' },
    { id: 2, name: 'Category 2' },
    { id: 3, name: 'Category 3' },
];
</script>
<template>
<div class="text-black dark:text-white">
<h2 class="text-3xl font-bold mb-4">Welcome Home</h2>


<p class="text-lg">
    এটা একটি simple page যেখানে body content থাকবে।
</p>

<div class="mt-6 py-5 dark:bg-slate-700 dark:text-white">
   <div class="flex justify-center items-center">
         <div class="max-w-md text-center">
              <h3 class="text-2xl font-semibold mb-2">Stay Connected</h3>
              <p class="mb-4">
                Subscribe to our newsletter to get the latest updates.
              </p>
              <input 
                type="email" 
                placeholder="Enter your email" 
                class="w-full p-2 border border-gray-300 rounded mb-4 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
              />
              <button class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Subscribe
              </button>
         </div>
   </div>
</div>


</div>
<div class="grid grid-cols-3 gap-4 m-5 dark:bg-gray-700 p-5 rounded">


<div v-for="category in categories" :key="category.id" class="col-span-3 md:col-span-1">
    <div class="bg-neutral-primary-soft block max-w-sm p-6 border border-indigo-700 rounded-md shadow-sm shadow-indigo-100">
        <a href="#">
            <img class="rounded-base" src="../assets/img/2.jpg" alt="" />
        </a>
        <a href="#">
            <h5 class="mt-6 mb-2 text-2xl dark:text-gray-200 font-semibold tracking-tight text-heading">{{category.name}}</h5>
        </a>
        <p class="mb-6 text-body dark:text-gray-300">In today’s fast-paced digital landscape, fostering seamless collaboration among Developers and IT Operations.</p>
        <a href="#" class="inline-flex hover:shadow-sm hover:shadow-indigo-100 border-indigo-700 bg-indigo-800 items-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded-md text-sm px-4 py-2.5 focus:outline-none text-white">
            Read more
            <svg class="w-4 h-4 ms-1.5 rtl:rotate-180 -me-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 12H5m14 0-4 4m4-4-4-4"/></svg>
        </a>
    </div>
</div>


</div>
<ProductHome />



</template>