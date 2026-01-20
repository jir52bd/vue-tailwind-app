<script setup lang="ts">
    import { ref } from 'vue';
    import img1 from '../assets/img/2.jpg';
    import img2 from '../assets/img/2.jpg';
    import img3 from '../assets/img/2.jpg';
    import img4 from '../assets/img/2.jpg';
    import img5 from '../assets/img/2.jpg';
    import img6 from '../assets/img/2.jpg';
    const courses = ref([
        { id: 1, title: 'Computer Science Eng', image: img1 },
        { id: 2, title: 'Computer Science Eng', image: img2 },
        { id: 3, title: 'Computer Science Eng', image: img3 },
        { id: 4, title: 'Computer Science Eng', image: img4 },
        { id: 5, title: 'Computer Science Eng', image: img5 },
        { id: 6, title: 'Computer Science Eng', image: img5 },
    ]);

</script>

<template>
    <div class="mt-10 max-w-5xl mx-auto p-6 text-gray-300 dark:bg-gray-900 rounded shadow">
    <h1 class="text-3xl text-gray-300font-bold mb-6">Course Page</h1>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit consectetur nobis dolor natus officiis sapiente repudiandae temporibus officia necessitatibus cupiditate iusto iure, dolore nesciunt similique?</p>
        <div class="grid grid-cols-4 gap-4">
            <div v-for="course in courses" :key="course.id" class="flex flex-col justify-center items-center py-2 border border-gray-400 shadow-sm">
                <img :src="course.image" :alt="course.title" />
                <p>{{ course.title }}  </p>
                <router-link :to="{ name: 'course-detail', params: { id: course.id } }">
                    <button class="mt-4 px-4 py-2 bg-blue-600 text-white rounded">Enroll Now</button>
                </router-link>
            </div>

           
        </div>
    </div>
</template>