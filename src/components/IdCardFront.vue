<template>
  <div class="id-card bg-white rounded border-y-4 border-[#db2728] shadow m-0 p-3 relative">
    <img src="../assets/img/kirti-logo.png" class="h-12 absolute top-2 left-2" />
    <div class="text-center text-lg text-[#db2728] font-bold mt-10 pt-2">
        Kirti Holdings Limited
    </div>
    <div class="text-center mt-6">
      <img :src="user.photo" class="w-24 h-24 rounded-full mx-auto ring-4 ring-[#db2728]" />
      <h2 class="font-bold text-md f mt-3">{{ user.name }}</h2>
      <p class="text-md font-semibold">{{ user.designation }}</p>
      <p class="text-xs mt-1">ID: {{ user.idNo }}</p>
      <!-- <p class="text-sm">Phone: {{ user.phone }}</p> -->
      <p class="text-xs">Blood Group: {{ user.bloodGroup }}</p>
    </div>
  </div>
</template>

<script setup>
import { useIdStore } from '../stores/idStore'
const { user } = useIdStore()
</script>
