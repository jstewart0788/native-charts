# Native Charts - Usage Examples

## Basic Chart Setup

### 1. Simple Line Chart

```tsx
import React, { useRef } from 'react';
import { View } from 'react-native';
import HighchartsWebView, { HighchartsWebViewRef } from '@/components/HighchartsWebView';

export default function SimpleLineChart() {
  const chartRef = useRef<HighchartsWebViewRef>(null);

  const options = {
    chart: { type: 'line' },
    title: { text: 'Temperature Trends' },
    xAxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
    },
    yAxis: {
      title: { text: 'Temperature (°C)' }
    },
    series: [{
      name: 'Temperature',
      data: [7, 9, 12, 18, 21, 25]
    }]
  };

  return (
    <View style={{ flex: 1 }}>
      <HighchartsWebView
        ref={chartRef}
        options={options}
        onChartReady={() => console.log('Ready!')}
      />
    </View>
  );
}
```

## Dynamic Data Updates

### 2. Update All Series Data

```tsx
import React, { useRef } from 'react';
import { View, Button } from 'react-native';
import HighchartsWebView, { HighchartsWebViewRef } from '@/components/HighchartsWebView';

export default function UpdateableChart() {
  const chartRef = useRef<HighchartsWebViewRef>(null);

  const updateRandomData = () => {
    // Update all series with random data
    const newData = [
      Array.from({ length: 6 }, () => Math.random() * 30),
      Array.from({ length: 6 }, () => Math.random() * 30),
    ];
    chartRef.current?.updateData(newData);
  };

  const options = {
    chart: { type: 'column' },
    title: { text: 'Sales Data' },
    series: [
      { name: 'Product A', data: [10, 20, 15, 25, 30, 20] },
      { name: 'Product B', data: [15, 25, 20, 30, 35, 25] }
    ]
  };

  return (
    <View style={{ flex: 1 }}>
      <HighchartsWebView ref={chartRef} options={options} />
      <Button title="Update Data" onPress={updateRandomData} />
    </View>
  );
}
```

### 3. Update Single Series

```tsx
const updateSpecificSeries = () => {
  // Update only the second series (index 1)
  chartRef.current?.updateData({
    seriesIndex: 1,
    data: [5, 10, 15, 20, 25, 30]
  });
};
```

## Real-time Data

### 4. Live Data Stream

```tsx
import React, { useRef, useEffect, useState } from 'react';
import { View, Button } from 'react-native';
import HighchartsWebView, { HighchartsWebViewRef } from '@/components/HighchartsWebView';

export default function LiveChart() {
  const chartRef = useRef<HighchartsWebViewRef>(null);
  const [isStreaming, setIsStreaming] = useState(false);

  useEffect(() => {
    if (!isStreaming) return;

    const interval = setInterval(() => {
      const point = {
        x: new Date().getTime(),
        y: Math.random() * 100
      };
      // Add point and shift (remove oldest) to maintain 20 points
      chartRef.current?.addPoint(0, point, true);
    }, 1000);

    return () => clearInterval(interval);
  }, [isStreaming]);

  const options = {
    chart: { type: 'spline' },
    title: { text: 'Live Sensor Data' },
    xAxis: { type: 'datetime' },
    yAxis: { title: { text: 'Value' } },
    series: [{
      name: 'Sensor',
      data: (() => {
        const data = [];
        const now = new Date().getTime();
        for (let i = -19; i <= 0; i++) {
          data.push({ x: now + i * 1000, y: Math.random() * 100 });
        }
        return data;
      })()
    }]
  };

  return (
    <View style={{ flex: 1 }}>
      <HighchartsWebView ref={chartRef} options={options} />
      <Button
        title={isStreaming ? 'Stop' : 'Start'}
        onPress={() => setIsStreaming(!isStreaming)}
      />
    </View>
  );
}
```

## Different Chart Types

### 5. Pie Chart with Custom Data

```tsx
const pieOptions = {
  chart: { type: 'pie' },
  title: { text: 'Market Share' },
  series: [{
    name: 'Share',
    data: [
      { name: 'Chrome', y: 65.2, sliced: true, selected: true },
      { name: 'Safari', y: 18.9 },
      { name: 'Firefox', y: 8.6 },
      { name: 'Edge', y: 5.1 },
      { name: 'Others', y: 2.2 }
    ]
  }]
};
```

### 6. Area Chart (Stacked)

```tsx
const areaOptions = {
  chart: { type: 'area' },
  title: { text: 'Traffic Sources' },
  plotOptions: {
    area: {
      stacking: 'normal'
    }
  },
  series: [
    { name: 'Direct', data: [1000, 1200, 1400, 1600, 1800] },
    { name: 'Social', data: [800, 900, 1000, 1100, 1200] },
    { name: 'Search', data: [600, 650, 700, 750, 800] }
  ]
};
```

## Advanced Features

### 7. Multiple Charts in One Screen

```tsx
import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import HighchartsWebView from '@/components/HighchartsWebView';

export default function Dashboard() {
  return (
    <ScrollView>
      <View style={{ height: 300, marginBottom: 20 }}>
        <Text>Sales</Text>
        <HighchartsWebView options={salesChartOptions} />
      </View>

      <View style={{ height: 300, marginBottom: 20 }}>
        <Text>Traffic</Text>
        <HighchartsWebView options={trafficChartOptions} />
      </View>

      <View style={{ height: 300, marginBottom: 20 }}>
        <Text>Revenue</Text>
        <HighchartsWebView options={revenueChartOptions} />
      </View>
    </ScrollView>
  );
}
```

### 8. Custom Styling

```tsx
const styledOptions = {
  chart: {
    type: 'line',
    backgroundColor: '#1a1a1a',
    style: {
      fontFamily: 'Arial'
    }
  },
  title: {
    text: 'Dark Theme Chart',
    style: {
      color: '#ffffff'
    }
  },
  xAxis: {
    gridLineColor: '#333',
    labels: { style: { color: '#ccc' } }
  },
  yAxis: {
    gridLineColor: '#333',
    labels: { style: { color: '#ccc' } },
    title: { style: { color: '#ccc' } }
  },
  legend: {
    itemStyle: { color: '#ccc' }
  },
  series: [{
    name: 'Data',
    data: [1, 2, 3, 4, 5],
    color: '#00ff00'
  }]
};
```

### 9. API Integration

```tsx
import React, { useRef, useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import HighchartsWebView, { HighchartsWebViewRef } from '@/components/HighchartsWebView';

export default function APIChart() {
  const chartRef = useRef<HighchartsWebViewRef>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDataAndUpdate();
  }, []);

  const fetchDataAndUpdate = async () => {
    try {
      const response = await fetch('https://api.example.com/data');
      const data = await response.json();

      // Update chart with API data
      chartRef.current?.updateData([data.values]);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    }
  };

  const options = {
    chart: { type: 'line' },
    title: { text: 'API Data' },
    series: [{ name: 'Values', data: [] }]
  };

  return (
    <View style={{ flex: 1 }}>
      {loading && <ActivityIndicator />}
      <HighchartsWebView
        ref={chartRef}
        options={options}
        onChartReady={() => console.log('Chart loaded')}
        onError={(err) => console.error('Chart error:', err)}
      />
    </View>
  );
}
```

### 10. Interactive Chart with Point Selection

```tsx
const interactiveOptions = {
  chart: { type: 'scatter' },
  title: { text: 'Click Points to Select' },
  plotOptions: {
    series: {
      allowPointSelect: true,
      cursor: 'pointer',
      point: {
        events: {
          select: function() {
            console.log('Selected:', this.x, this.y);
          }
        }
      }
    }
  },
  series: [{
    name: 'Data Points',
    data: [
      [1, 5], [2, 8], [3, 6], [4, 9], [5, 7]
    ]
  }]
};
```

## Performance Optimization

### 11. Large Dataset with Turbo Threshold

```tsx
const largeDatasetOptions = {
  chart: { type: 'line' },
  title: { text: 'Large Dataset' },
  plotOptions: {
    series: {
      turboThreshold: 5000, // Allow up to 5000 points
      animation: false // Disable for better performance
    }
  },
  series: [{
    name: 'Big Data',
    data: Array.from({ length: 5000 }, (_, i) => [i, Math.random() * 100])
  }]
};
```

## Error Handling

### 12. Chart with Error Handling

```tsx
export default function SafeChart() {
  const [error, setError] = useState<string | null>(null);

  const handleError = (err: string) => {
    setError(err);
    console.error('Chart error:', err);
  };

  if (error) {
    return <Text>Error loading chart: {error}</Text>;
  }

  return (
    <HighchartsWebView
      options={chartOptions}
      onError={handleError}
      onChartReady={() => setError(null)}
    />
  );
}
```

## Tips

1. **Always use refs** when you need to update data dynamically
2. **Use `shift: true`** in `addPoint()` to prevent memory issues with streaming data
3. **Disable animations** (`animation: false`) for better mobile performance
4. **Set turboThreshold** higher for large datasets
5. **Use proper cleanup** in useEffect for intervals and subscriptions
6. **Handle errors** with the `onError` callback
7. **Test on both iOS and Android** as WebView behavior can differ
