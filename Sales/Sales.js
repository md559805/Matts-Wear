const ctx = document.getElementById('salesChart').getContext('2d');

// Example sales data
const labels = ['January', 'February', 'March', 'April'];
const data = {
  labels: labels,
  datasets: [
    {
      label: 'Units Sold',
      data: [1200, 1500, 1800, 2200],
      backgroundColor: 'rgba(54, 162, 235, 0.2)',
      borderColor: 'rgba(54, 162, 235, 1)',
      borderWidth: 2,
      fill: true,
    },
    {
      label: 'Revenue ($)',
      data: [24000, 30000, 36000, 44000],
      backgroundColor: 'rgba(75, 192, 192, 0.2)',
      borderColor: 'rgba(75, 192, 192, 1)',
      borderWidth: 2,
      fill: true,
    },
  ],
};

const config = {
  type: 'bar', // Bar chart for better sales comparison
  data: data,
  options: {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: 'top',
      },
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
      },
    },
  },
};

new Chart(ctx, config);
