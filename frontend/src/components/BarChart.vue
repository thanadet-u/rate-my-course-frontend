<template>
  <div style="height: 250px;">
    <Bar :data="barChartData" :options="barChartOptions" />
  </div>
</template>

<script setup lang="ts">
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
} from 'chart.js'
import { computed, defineProps } from 'vue'

// Register the necessary components with ChartJS
ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

// Define props
const props = defineProps({
  averageWorkload: Number,
  averageClarity: Number,
  averageComplexity: Number,
})

// Define the bar chart data and options
const barChartData = computed(() => ({
  labels: ['Workload', 'Complexity', 'Clarity'],
  datasets: [
    {
      label: 'Difficulty statistic',
      backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
      data: [
        props.averageWorkload ?? 0,
        props.averageComplexity ?? 0,
        props.averageClarity ?? 0,
      ],
    },
  ],
}))

const barChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
  },
  scales: {
    y: {
      min: 0,
      max: 5.0,
      ticks: {
        stepSize: 0.5,
      }
    }
  }
}
</script>
