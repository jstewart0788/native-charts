import type { HighchartsOptions } from './HighchartsWebView';

/**
 * Line Chart Example
 * Perfect for showing trends over time
 */
export const lineChartOptions: HighchartsOptions = {
  chart: {
    type: 'line',
  },
  title: {
    text: 'Monthly Temperature Trends',
  },
  xAxis: {
    categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  },
  yAxis: {
    title: {
      text: 'Temperature (°C)',
    },
  },
  series: [
    {
      name: 'New York',
      data: [0, 2, 5, 11, 17, 22, 25, 24, 20, 14, 8, 2],
    },
    {
      name: 'London',
      data: [5, 5, 6, 9, 12, 15, 17, 17, 14, 11, 8, 6],
    },
    {
      name: 'Tokyo',
      data: [5, 6, 9, 14, 18, 22, 26, 27, 23, 18, 12, 7],
    },
  ],
  plotOptions: {
    line: {
      dataLabels: {
        enabled: false,
      },
      enableMouseTracking: true,
    },
  },
};

/**
 * Bar Chart Example
 * Great for comparing values across categories
 */
export const barChartOptions: HighchartsOptions = {
  chart: {
    type: 'bar',
  },
  title: {
    text: 'Quarterly Sales by Region',
  },
  xAxis: {
    categories: ['Q1', 'Q2', 'Q3', 'Q4'],
  },
  yAxis: {
    min: 0,
    title: {
      text: 'Sales (thousands)',
    },
  },
  legend: {
    reversed: true,
  },
  plotOptions: {
    series: {
      stacking: 'normal',
    },
  },
  series: [
    {
      name: 'North America',
      data: [107, 122, 135, 148],
    },
    {
      name: 'Europe',
      data: [92, 98, 104, 110],
    },
    {
      name: 'Asia',
      data: [78, 85, 95, 108],
    },
  ],
};

/**
 * Pie Chart Example
 * Ideal for showing proportions of a whole
 */
export const pieChartOptions: HighchartsOptions = {
  chart: {
    type: 'pie',
  },
  title: {
    text: 'Market Share Distribution',
  },
  tooltip: {
    pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>',
  },
  accessibility: {
    point: {
      valueSuffix: '%',
    },
  },
  plotOptions: {
    pie: {
      allowPointSelect: true,
      cursor: 'pointer',
      dataLabels: {
        enabled: true,
        format: '<b>{point.name}</b>: {point.percentage:.1f} %',
      },
    },
  },
  series: [
    {
      name: 'Share',
      colorByPoint: true,
      data: [
        {
          name: 'Product A',
          y: 35.5,
          sliced: true,
          selected: true,
        },
        {
          name: 'Product B',
          y: 28.2,
        },
        {
          name: 'Product C',
          y: 20.8,
        },
        {
          name: 'Product D',
          y: 10.3,
        },
        {
          name: 'Product E',
          y: 5.2,
        },
      ],
    },
  ],
};

/**
 * Column Chart Example
 * Similar to bar charts but vertical orientation
 */
export const columnChartOptions: HighchartsOptions = {
  chart: {
    type: 'column',
  },
  title: {
    text: 'Monthly Revenue Comparison',
  },
  xAxis: {
    categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  },
  yAxis: {
    min: 0,
    title: {
      text: 'Revenue ($)',
    },
  },
  tooltip: {
    headerFormat: '<span style="font-size:10px">{point.key}</span><table>',
    pointFormat:
      '<tr><td style="color:{series.color};padding:0">{series.name}: </td>' +
      '<td style="padding:0"><b>${point.y:.0f}</b></td></tr>',
    footerFormat: '</table>',
    shared: true,
    useHTML: true,
  },
  plotOptions: {
    column: {
      pointPadding: 0.2,
      borderWidth: 0,
    },
  },
  series: [
    {
      name: '2023',
      data: [49000, 71000, 106000, 129000, 144000, 176000],
    },
    {
      name: '2024',
      data: [83000, 78000, 98000, 93000, 106000, 184000],
    },
  ],
};

/**
 * Area Chart Example
 * Shows volume/magnitude over time
 */
export const areaChartOptions: HighchartsOptions = {
  chart: {
    type: 'area',
  },
  title: {
    text: 'Website Traffic Sources',
  },
  xAxis: {
    categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    tickmarkPlacement: 'on',
  },
  yAxis: {
    title: {
      text: 'Visitors',
    },
  },
  tooltip: {
    split: true,
  },
  plotOptions: {
    area: {
      stacking: 'normal',
      lineColor: '#666666',
      lineWidth: 1,
      marker: {
        lineWidth: 1,
        lineColor: '#666666',
      },
    },
  },
  series: [
    {
      name: 'Direct',
      data: [1250, 1320, 1480, 1560, 1720, 1890, 1650],
    },
    {
      name: 'Social Media',
      data: [820, 890, 950, 1020, 1150, 1280, 1100],
    },
    {
      name: 'Search',
      data: [450, 520, 580, 650, 720, 780, 680],
    },
  ],
};

/**
 * Spline Chart Example
 * Smooth line chart for continuous data
 */
export const splineChartOptions: HighchartsOptions = {
  chart: {
    type: 'spline',
  },
  title: {
    text: 'Heart Rate Monitor',
  },
  xAxis: {
    categories: ['0s', '5s', '10s', '15s', '20s', '25s', '30s', '35s', '40s', '45s', '50s', '55s', '60s'],
  },
  yAxis: {
    title: {
      text: 'BPM',
    },
    min: 60,
    max: 120,
  },
  tooltip: {
    valueSuffix: ' BPM',
  },
  plotOptions: {
    spline: {
      lineWidth: 3,
      marker: {
        enabled: true,
        radius: 4,
      },
    },
  },
  series: [
    {
      name: 'Heart Rate',
      data: [72, 75, 78, 82, 88, 95, 98, 100, 97, 92, 85, 78, 75],
      color: '#ff4444',
    },
  ],
};

/**
 * Realtime Chart Example - Base configuration
 * Shows how to set up a chart for live data updates
 */
export const realtimeChartOptions: HighchartsOptions = {
  chart: {
    type: 'spline',
  },
  title: {
    text: 'Live Data Stream',
  },
  xAxis: {
    type: 'datetime',
    tickPixelInterval: 150,
  },
  yAxis: {
    title: {
      text: 'Value',
    },
  },
  tooltip: {
    headerFormat: '<b>{series.name}</b><br/>',
    pointFormat: '{point.x:%Y-%m-%d %H:%M:%S}<br/>{point.y:.2f}',
  },
  legend: {
    enabled: true,
  },
  series: [
    {
      name: 'Random Data',
      data: (() => {
        const data = [];
        const time = new Date().getTime();
        for (let i = -19; i <= 0; i++) {
          data.push({
            x: time + i * 1000,
            y: Math.random() * 100,
          });
        }
        return data;
      })(),
    },
  ],
};
