<template>
  <div class="p-4 space-y-4">
    <div class="grid grid-cols-2 gap-2">
        <IdForm />

        <!-- 👇 PRINT AREA -->
        <div class="grid grid-cols-2 gap-1">
            <div
            id="printArea"
            class="flex flex-col items-center gap-6 bg-white p-4"
            >
            <IdCardFront />
            </div>
            <div
            id="PrintBack" 
            class="page-break flex flex-col items-center gap-6 bg-white pt-0">
                <IdCardBack />
            </div>
        </div>
        <div>
            <PrintButton />
            <PrintBackButton />
        </div>
    </div>
    
    <!-- <PrintButton /> -->
  </div>
</template>

<script setup>
import IdForm from '../components/IdForm.vue'
import IdCardFront from '../components/IdCardFront.vue'
import IdCardBack from '../components/IdCardBack.vue'
import PrintButton from '../components/PrintButton.vue'
import PrintBackButton from '../components/PrintBackButton.vue';
</script>
