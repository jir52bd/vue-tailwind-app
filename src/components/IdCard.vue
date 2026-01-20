<script setup>
import { ref } from 'vue'

const name = ref('')
const post = ref('')
const phone = ref('')
const address = ref('')
const image = ref(null)
const imagePreview = ref(null)

const onImageChange = (e) => {
  const file = e.target.files[0]
  if (file) {
    image.value = file
    imagePreview.value = URL.createObjectURL(file)
  }
}

const printCard = () => {
  window.print()
}
</script>

<template>
  <div class="min-h-screen bg-gray-100 p-6">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

      <!-- Form -->
      <div class="bg-white p-6 rounded-xl shadow">
        <h2 class="text-xl font-bold mb-4">ID Card Info</h2>
        <label for="name">Name</label>
        <input v-model="name" placeholder="Name" class="input" />
        <label for="post">Post</label>
        <input v-model="post" placeholder="Post" class="input" />
        <label for="phone">Phone</label>
        <input v-model="phone" placeholder="Phone" class="input" />
        <label for="address">Address</label>
        <input v-model="address" placeholder="Address" class="input" />
        <label for="image">Photo</label>
        <input type="file" @change="onImageChange" class="mt-2" />

        <button
          @click="printCard"
          class="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Print ID Card
        </button>
      </div>

      <!-- ID Card Preview -->
      <div class="flex justify-center">
        <div
          id="printArea"
          class="w-80 bg-white rounded-xl shadow p-4 text-center"
        >
          <img
            v-if="imagePreview"
            :src="imagePreview"
            class="w-24 h-24 rounded-full mx-auto object-cover border"
          />

          <h3 class="text-lg font-bold mt-2">{{ name || 'Your Name' }}</h3>
          <p class="text-sm text-gray-600">{{ post || 'Post' }}</p>

          <div class="text-sm mt-2">
            <p>📞 {{ phone || 'Phone' }}</p>
            <p>📍 {{ address || 'Address' }}</p>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
.input {
  @apply w-full border rounded px-3 py-2 mb-2 focus:outline-none focus:ring;
}

/* Print only ID Card */
@media print {
  body * {
    visibility: hidden;
  }

  #printArea,
  #printArea * {
    visibility: visible;
  }

  #printArea {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
  }
}
</style>
