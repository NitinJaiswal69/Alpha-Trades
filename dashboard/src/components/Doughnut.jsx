import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        color: '#64748b',
        boxWidth: 10,
        font: { size: 11 },
      },
    },
  },
};

export function DoughnutChart({ data }) {
  return <Doughnut data={data} options={options} />;
}
