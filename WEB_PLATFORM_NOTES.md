# Native Charts - Web Platform Notes

## Overview

The `HighchartsWebView` component uses different rendering approaches for web vs mobile:

- **Mobile (iOS/Android)**: WebView with inline HTML + Highcharts from CDN
- **Web**: Direct `@highcharts/react` integration with dynamic imports

## Key Differences

### Mobile Platforms
```
React Native → WebView → HTML → Highcharts.js → Chart
                ↑           ↓
            postMessage Communication
```

### Web Platform
```
React → HighchartsReact Component → Highcharts.js → Chart
        ↑ Direct method calls (no messaging)
```

## Implementation Details

### Dynamic Import Strategy

On web, Highcharts is loaded dynamically to avoid build issues:

```typescript
useEffect(() => {
  if (Platform.OS === 'web') {
    Promise.all([
      import('highcharts'),
      import('@highcharts/react')
    ]).then(([HighchartsModule, HighchartsReactModule]) => {
      setHighchartsLib(HighchartsModule.default);
      setHighchartsReactLib(HighchartsReactModule.default);
    });
  }
}, []);
```

### Why Dynamic Imports?

1. **Expo Metro Bundler Compatibility**: Static `require()` can cause issues with Expo's bundler
2. **Code Splitting**: Only loads Highcharts when needed
3. **Platform-Specific**: Won't attempt to load on mobile platforms

## Chart Updates on Web

Updates are synchronous and direct on web:

```typescript
// No message passing needed
if (Platform.OS === 'web') {
  const chart = chartRef.current.chart;
  chart.series[0].setData(newData, true);
}
```

## Performance Characteristics

### Web
- **Initialization**: Fast (direct component mount)
- **Updates**: Instant (direct method calls)
- **Memory**: Lower overhead (no WebView)
- **Responsiveness**: Immediate

### Mobile
- **Initialization**: Slight delay (WebView load)
- **Updates**: ~10-50ms delay (message passing)
- **Memory**: Higher overhead (WebView process)
- **Responsiveness**: Good but not instant

## Troubleshooting Web Issues

### Charts Not Rendering

**Issue**: Charts appear blank on web

**Possible Causes**:
1. Dynamic imports failing
2. Module resolution issues
3. Browser console showing errors

**Solutions**:
```bash
# Clear cache and restart
rm -rf .expo node_modules/.cache
npm install
npm run web
```

### Check Browser Console

Open browser dev tools (F12) and check for:
- Import errors
- Highcharts initialization errors
- React rendering errors

### Module Not Found Errors

If you see `Cannot find module 'highcharts'`:

```bash
# Ensure packages are installed
npm install highcharts @highcharts/react
```

### TypeScript Errors

If TypeScript complains about imports:

```typescript
// Add to tsconfig.json
{
  "compilerOptions": {
    "moduleResolution": "node",
    "esModuleInterop": true
  }
}
```

## Testing on Web

### Local Development

```bash
npm run web
# Open http://localhost:8081
```

### Production Build

```bash
npx expo export:web
npx serve web-build
```

## Browser Compatibility

### Supported Browsers
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### Known Issues
- ⚠️ IE11: Not supported (no dynamic imports)
- ⚠️ Safari < 14: May have issues with dynamic imports

## Web-Specific Features

### Direct DOM Access

On web, you have direct access to the Highcharts chart instance:

```typescript
const chartRef = useRef<HighchartsWebViewRef>(null);

// Access the underlying chart (web only)
if (Platform.OS === 'web' && chartRef.current) {
  const chart = (chartRef.current as any).chart;
  console.log(chart.container); // Direct DOM node
}
```

### CSS Styling

Web platform supports standard CSS:

```typescript
<HighchartsWebView
  style={{
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    borderRadius: 8,
    // Standard CSS properties work
  }}
  options={chartOptions}
/>
```

### Event Handling

Web has full event support:

```typescript
const options = {
  chart: { type: 'line' },
  plotOptions: {
    series: {
      cursor: 'pointer',
      point: {
        events: {
          click: function() {
            // This.x, this.y available
            alert('Point clicked: ' + this.y);
          }
        }
      }
    }
  },
  series: [{ data: [1, 2, 3, 4, 5] }]
};
```

## Optimization Tips for Web

### 1. Disable Animations for Many Charts

```typescript
const options = {
  chart: {
    animation: false // Faster rendering
  },
  plotOptions: {
    series: {
      animation: false
    }
  }
};
```

### 2. Use Boost Module for Large Datasets

```typescript
// In web-specific code
import Highcharts from 'highcharts';
import HighchartsBoost from 'highcharts/modules/boost';

HighchartsBoost(Highcharts);

const options = {
  boost: {
    useGPUTranslations: true,
    usePreallocated: true
  },
  series: [{
    data: largeDataArray, // 10,000+ points
    boostThreshold: 5000
  }]
};
```

### 3. Lazy Load Charts

```typescript
import { lazy, Suspense } from 'react';

const HighchartsWebView = lazy(() => import('@/components/HighchartsWebView'));

function App() {
  return (
    <Suspense fallback={<div>Loading chart...</div>}>
      <HighchartsWebView options={chartOptions} />
    </Suspense>
  );
}
```

## Debugging

### Enable Verbose Logging

```typescript
useEffect(() => {
  if (Platform.OS === 'web') {
    console.log('Loading Highcharts...');
    import('highcharts')
      .then(module => {
        console.log('Highcharts loaded:', module);
        setHighchartsLib(module.default);
      })
      .catch(err => {
        console.error('Failed to load Highcharts:', err);
      });
  }
}, []);
```

### Check Chart Initialization

```typescript
<HighchartsWebView
  options={chartOptions}
  onChartReady={() => {
    console.log('✅ Chart ready on web');
  }}
  onError={(err) => {
    console.error('❌ Chart error:', err);
  }}
/>
```

## Common Patterns

### Responsive Charts

```typescript
const options = {
  chart: {
    type: 'line',
    height: '400px', // Fixed height
    width: null, // Auto width
  },
  // ...
};

// Or use container sizing
<View style={{ width: '100%', height: 400 }}>
  <HighchartsWebView options={options} />
</View>
```

### Multiple Charts Dashboard

```typescript
function Dashboard() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
      <HighchartsWebView options={chart1} />
      <HighchartsWebView options={chart2} />
      <HighchartsWebView options={chart3} />
      <HighchartsWebView options={chart4} />
    </div>
  );
}
```

## Web-Only Highcharts Modules

You can import additional Highcharts modules on web:

```typescript
if (Platform.OS === 'web') {
  import('highcharts').then(Highcharts => {
    import('highcharts/modules/exporting').then(Exporting => {
      Exporting.default(Highcharts.default);
    });
    import('highcharts/modules/export-data').then(ExportData => {
      ExportData.default(Highcharts.default);
    });
  });
}
```

## Summary

The web platform provides:
- ✅ Better performance (no WebView overhead)
- ✅ Instant updates (no message passing)
- ✅ Full Highcharts API access
- ✅ Standard CSS styling
- ✅ Direct event handling
- ⚠️ Requires dynamic imports for Expo compatibility
- ⚠️ Different debugging approach (browser console)

For most use cases, the unified API works identically across platforms. Platform-specific differences are handled internally.
