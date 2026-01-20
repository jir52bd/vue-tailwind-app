<script setup lang="ts">
 import { ref } from 'vue';
 import {RouterLink, useRoute} from 'vue-router';

    import img1 from '../assets/img/1.jpg';
    import img2 from '../assets/img/2.jpg';
    

 const route = useRoute();
 const courseId = Number(route.params.id);

 const courses = ref([
     { id: 1, title: 'Computer Science Eng', image: img1, price: '$500' },
     { id: 2, title: 'Mechanical Eng', image: img2, price: '$600' },
     { id: 3, title: 'Civil Eng', image: img1, price: '$450' },
     { id: 4, title: 'Electrical Eng', image: img2, price: '$700' },
     { id: 5, title: 'Chemical Eng', image: img1, price: '$650' },
     { id: 6, title: 'Biotechnology Eng', image: img1, price: '$800' },
 ]);

 const course = courses.value.find(c => c.id === courseId);

 console.log(course);

</script>

<template>
    <div class="mt-10 grid grid-cols-3 gap-2">
        <div class="max-w-full col-span-2 p-2 dark:bg-gray-900 rounded shadow text-gray-300 dark:text-gray-300">
            <img :src="course?.image" :alt="course?.title" class="h-72 w-auto" />
            <h1 class="text-3xl text-gray-300font-bold mb-6">{{ course?.title }}</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit consectetur nobis dolor natus officiis sapiente repudiandae temporibus officia necessitatibus cupiditate iusto iure, dolore nesciunt similique?</p>
        </div>
        <div class="w-full mx-auto p-6 text-gray-300 dark:bg-gray-900 rounded shadow">
            <p class="text-2xl">Course Price:</p>
            <p class="text-3xl font-bold mb-6">{{ course?.price }}</p>
            <router-link :to="{ name: 'course-payment', params: { id: course?.id } }">
                <button class="mt-4 px-4 py-2 bg-blue-600 text-white rounded">Enroll Now</button>
            </router-link>
        </div>
    </div>
</template>