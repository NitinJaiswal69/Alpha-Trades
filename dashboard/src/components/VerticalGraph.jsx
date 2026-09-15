import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';


ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top',
      labels: {
        color: '#64748b',
        boxWidth: 10,
        font: { size: 11 },
      },
    },
    title: {
      display: true,
      text: 'Holdings',
    },
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { color: '#64748b' },
    },
    y: {
      border: { display: false },
      grid: { color: '#e5eaf2' },
      ticks: { color: '#64748b' },
    },
  },
};



export function VerticalGraph({ data }) {
  return <Bar options={options} data={data} />;
}
