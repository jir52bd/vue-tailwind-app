<script setup>
  import {ref} from 'vue';

  const count = ref(0);

  function increment() {
    count.value++;
  }

  const obj = ref({
    nested: {
        increase:0
    },
    arr: ['foo','doo','too']
  });
  
  function incrementNested() {
    obj.value.nested.increase++;
    obj.value.nested.decrease = obj.value.nested.increase - 1;
    obj.value.arr.push(obj.value.nested.increase);
    obj.value.arr.push(obj.value.nested.decrease);
  }


</script>

<template>
    <div class="flex justify-center items-center">
        <div>
            <button @click="increment" class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                Clicked {{ count }} times
            </button>
            <button @click="incrementNested" class="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded ml-2">
                Clicked nested {{ obj.nested.increase }} times
            </button>
            <button @click="obj.nested.increase = 0; obj.nested.decrease = 0; obj.arr = ['foo','doo','too']" class="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded ml-2">
                Reset Nested
            </button>
            <button @click="incrementNested" class="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded ml-2">
                Decrease Nested {{ obj.nested.decrease }} times
            </button>
            <div class="mt-4">
                <p>Array contents:</p>
                <ul>
                    <li v-for="(item, index) in obj.arr" :key="index">{{ item }}</li>
                </ul>
            </div>
        </div>
    </div>
</template>