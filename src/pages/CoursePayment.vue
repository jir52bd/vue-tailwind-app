<script setup lang="ts">
    import { useRoute } from 'vue-router';
    const route = useRoute();
    const courseId = Number(route.params.id);

    const courses = [
        { id: 1, title: 'Computer Science Eng', price: '$500' },
        { id: 2, title: 'Mechanical Eng', price: '$600' },
        { id: 3, title: 'Civil Eng', price: '$450' },
        { id: 4, title: 'Electrical Eng', price: '$700' },
        { id: 5, title: 'Chemical Eng', price: '$650' },
        { id: 6, title: 'Biotechnology Eng', price: '$800' },
    ];
    const course = courses.find(c => c.id === courseId);
    

</script>

<template>
    <div>
        <h1 class="text-3xl font-bold mb-6">Course Payment</h1>
        <div class="bg-white dark:bg-gray-800 p-6 rounded shadow">
            <div class="flex dark:text-gray-300">
                <div class="mr-6 w-1/2">
                    <label class="block mb-2">Card Number</label>
                    <input type="text" class="w-full p-2 border rounded" placeholder="1234 5678 9012 3456" />   
                </div>
                <div class="w-1/2">
                    <p class="text-2xl mb-4">Course: {{ course?.title }}</p>
                    <p class="text-2xl mb-4">Price: {{ course?.price }}</p>  
                </div>
                
            </div>
            <RouterLink to="/course">
                <button  class="px-4 py-2 bg-green-600 text-white rounded">Proceed to Payment</button>
            </RouterLink>
        </div>  
    </div>
</template>