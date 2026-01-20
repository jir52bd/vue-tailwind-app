<script setup>
import html2pdf from 'html2pdf.js'

const exportPDF = () => {
  const element = document.getElementById('PrintBack')

  html2pdf()
    .from(element)
    .set({
      filename: 'kirti-id-card.pdf',

      margin: 0,

      jsPDF: {
        unit: 'in',
        format: [2.375, 3.725], // 👈 Front + Back height
        orientation: 'portrait'
      },

      html2canvas: {
        scale: 3,
        useCORS: true
      }
    })
    .save()
}
</script>

<template>
  <button
    @click="exportPDF"
    class="w-full bg-yellow-600 text-white py-2 rounded mt-2"
  >
    Export Back Page PDF
  </button>
</template>
