# Native Charts

A React Native and React Native Web compatible Highcharts implementation using WebView.

## Features

- **Cross-Platform**: Works seamlessly on React Native (iOS/Android) and React Native Web
- **WebView Communication**: Easy-to-use API for updating chart data via WebView messaging
- **Multiple Chart Types**: Line, Bar, Pie, Column, Area, Spline, and more
- **Real-time Updates**: Support for live data streaming and real-time chart updates
- **TypeScript Support**: Full TypeScript types included

## Installation

The required dependencies are already installed:

```bash
npm install
```

## Usage

### Basic Example

```tsx
import React, { useRef } from 'react';
import HighchartsWebView, { HighchartsWebViewRef } from '@/components/HighchartsWebView';

function MyChart() {
  const chartRef = useRef<HighchartsWebViewRef>(null);

  const chartOptions = {
    chart: {
      type: 'line',
    },
    title: {
      text: 'My Chart',
    },
    series: [
      {
        name: 'Data Series',
        data: [1, 2, 3, 4, 5],
      },
    ],
  };

  return (
    <HighchartsWebView
      ref={chartRef}
      options={chartOptions}
      onChartReady={() => console.log('Chart ready!')}
      onError={(error) => console.error('Chart error:', error)}
    />
  );
}
```

### Updating Chart Data

The `HighchartsWebView` component exposes methods via ref to update chart data:

#### Update All Series Data

```tsx
// Update all series with new data
const newData = [
  [1, 2, 3, 4, 5],  // Series 0
  [2, 4, 6, 8, 10], // Series 1
];
chartRef.current?.updateData(newData);
```

#### Update Single Series

```tsx
// Update specific series by index
const newData = {
  seriesIndex: 0,
  data: [5, 4, 3, 2, 1],
};
chartRef.current?.updateData(newData);
```

#### Add Single Point (Real-time)

```tsx
// Add a point to a specific series
// The third parameter (shift) removes the first point if true
const newPoint = {
  x: new Date().getTime(),
  y: Math.random() * 100,
};
chartRef.current?.addPoint(0, newPoint, true);
```

#### Update Chart Options

```tsx
// Update entire chart configuration
chartRef.current?.updateOptions(newChartOptions);
```

### Real-time Data Updates

For live data streaming:

```tsx
React.useEffect(() => {
  const interval = setInterval(() => {
    const newPoint = {
      x: new Date().getTime(),
      y: Math.random() * 100,
    };
    chartRef.current?.addPoint(0, newPoint, true);
  }, 1000);

  return () => clearInterval(interval);
}, []);
```

## Available Chart Types

The repository includes examples for:

- **Line Chart** - Trends over time
- **Bar Chart** - Horizontal comparisons
- **Pie Chart** - Proportions and percentages
- **Column Chart** - Vertical comparisons
- **Area Chart** - Volume over time
- **Spline Chart** - Smooth curves
- **Real-time Chart** - Live data streaming

All examples are available in `components/chartExamples.ts`.

## API Reference

### HighchartsWebView Props

| Prop | Type | Description |
|------|------|-------------|
| `options` | `HighchartsOptions` | Highcharts configuration object |
| `onChartReady` | `() => void` | Callback when chart is initialized |
| `onError` | `(error: string) => void` | Callback for errors |
| `style` | `ViewStyle` | Custom styles for the container |

### HighchartsWebView Methods (via ref)

| Method | Parameters | Description |
|--------|------------|-------------|
| `updateData` | `data: any[][] \| { seriesIndex: number; data: any[] }` | Update chart data |
| `addPoint` | `seriesIndex: number, point: any, shift?: boolean` | Add single data point |
| `updateOptions` | `options: HighchartsOptions` | Update chart configuration |

## WebView Communication

The component uses `postMessage` to communicate between React Native and the WebView:

### Messages from React Native → WebView

- `init` - Initialize chart with options
- `updateData` - Update chart data
- `addPoint` - Add single point to series
- `updateOptions` - Update chart options

### Messages from WebView → React Native

- `ready` - WebView is loaded and ready
- `chartCreated` - Chart has been created
- `dataUpdated` - Data has been updated
- `pointAdded` - Point has been added
- `error` - An error occurred

## Running the App

```bash
# Start the development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on Web
npm run web
```

## Project Structure

```
native-charts/
├── app/
│   ├── index.tsx                 # Main demo app
│   └── _layout.tsx              # App layout
├── components/
│   ├── HighchartsWebView.tsx    # Main component
│   ├── chartExamples.ts         # Example configurations
│   └── highcharts-template.html # HTML template (reference)
├── types/
│   └── highcharts.d.ts          # TypeScript definitions
└── package.json
```

## TypeScript Support

Full TypeScript types are provided in `types/highcharts.d.ts`. The main types include:

- `HighchartsConfig` - Complete chart configuration
- `HighchartsOptions` - Chart options interface
- `SeriesOptions` - Series configuration
- `WebViewMessage` - Message types for communication

## Platform Differences

### React Native (iOS/Android)
- Uses WebView with inline HTML
- Loads Highcharts from CDN
- Communication via `postMessage`

### React Native Web
- Uses `@highcharts/react` wrapper with dynamic imports
- Direct DOM manipulation
- No WebView overhead
- Instant updates with no message passing delay

> **Note:** For detailed web platform information, troubleshooting, and optimization tips, see [WEB_PLATFORM_NOTES.md](./WEB_PLATFORM_NOTES.md)

## Tips and Best Practices

1. **Performance**: For real-time updates, use `addPoint` with `shift: true` to limit data points
2. **Animations**: Disable animations for better performance on mobile: `chart: { animation: false }`
3. **Background**: Use transparent background for better integration: `chart: { backgroundColor: 'transparent' }`
4. **Memory**: Clear intervals in cleanup functions to prevent memory leaks
5. **Error Handling**: Always provide `onError` callback to catch issues

## Troubleshooting

### Charts not displaying
- **Mobile**: Check that WebView has internet access (for CDN)
- **Mobile**: Verify `javaScriptEnabled={true}` on WebView
- **Web**: Check browser console for import/module errors
- **Web**: Clear cache with `rm -rf .expo node_modules/.cache` and restart
- Check console for JavaScript errors

### Data not updating
- Ensure chart ref is attached: `ref={chartRef}`
- Verify chart is ready before calling methods
- Check data format matches series structure

### TypeScript errors
- Import types from `@/components/HighchartsWebView`
- Use provided type definitions in `types/highcharts.d.ts`

## License

MIT

## Contributing

Feel free to submit issues and enhancement requests!
