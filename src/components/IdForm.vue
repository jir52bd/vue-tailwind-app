<script setup>
import { useIdStore } from '../stores/idStore'
const store = useIdStore()

const onPhotoChange = (e) => {
  const file = e.target.files[0]
  if (file) {
    store.user.photo = URL.createObjectURL(file)
  }
}
</script>

<template>
  <div class="bg-white p-4 rounded shadow border border-gray-600">
    <p class="text-2xl py-2">Kirti ID Card Generator</p>
    <label for="name">Name</label>
    <input v-model="store.user.name" placeholder="Name" class="input" />
    <label for="designation">Designation</label>
    <input v-model="store.user.designation" placeholder="Designation" class="input" />
    <label for="phone">Phone</label>
    <input v-model="store.user.phone" placeholder="Phone" class="input" />
    <label for="email">Email</label>
    <input v-model="store.user.email" placeholder="Email" class="input" />
    <label for="idNo">ID No</label>
    <input v-model="store.user.idNo" placeholder="ID No" class="input" />
    <label for="bloodGroup">Blood Group</label>
    <input v-model="store.user.bloodGroup" placeholder="Blood Group" class="input" />
    <label for="photo">Photo</label>
    <input type="file" @change="onPhotoChange" />
  </div>
</template>

<style scoped>
.input {
  @apply w-full border p-2 mb-2 rounded;
}
</style>
