# Native Charts - WebView Communication Protocol

This document explains how the `HighchartsWebView` component communicates between React Native and the embedded WebView.

## Architecture

```
┌─────────────────────────┐
│   React Native App      │
│  (HighchartsWebView)    │
└───────────┬─────────────┘
            │
            │ postMessage()
            ▼
┌─────────────────────────┐
│       WebView           │
│  (Highcharts HTML)      │
└─────────────────────────┘
```

## Message Flow

### React Native → WebView

Messages are sent from React Native to the WebView using `webViewRef.postMessage()`:

```typescript
webViewRef.current?.postMessage(
  JSON.stringify({
    type: 'messageType',
    ...data
  })
);
```

### WebView → React Native

Messages are sent from the WebView to React Native using `window.ReactNativeWebView.postMessage()`:

```javascript
window.ReactNativeWebView.postMessage(
  JSON.stringify({
    type: 'responseType',
    success: true,
    ...data
  })
);
```

## Message Types

### 1. Initialize Chart (`init`)

**Direction:** React Native → WebView

**Purpose:** Create a new chart with the provided options

**Payload:**
```typescript
{
  type: 'init',
  options: {
    chart: { type: 'line' },
    title: { text: 'My Chart' },
    series: [{ data: [1, 2, 3] }]
  }
}
```

**WebView Handler:**
```javascript
function updateChart(options) {
  if (chart) chart.destroy();
  chart = Highcharts.chart(options);
}
```

**Response:**
```typescript
{
  type: 'chartCreated',
  success: true
}
```

---

### 2. Update Data (`updateData`)

**Direction:** React Native → WebView

**Purpose:** Update chart data without recreating the chart

**Payload (All Series):**
```typescript
{
  type: 'updateData',
  data: [
    [1, 2, 3, 4, 5],      // Series 0
    [2, 4, 6, 8, 10]      // Series 1
  ]
}
```

**Payload (Single Series):**
```typescript
{
  type: 'updateData',
  data: {
    seriesIndex: 0,
    data: [5, 4, 3, 2, 1]
  }
}
```

**WebView Handler:**
```javascript
function updateChartData(data) {
  if (Array.isArray(data)) {
    // Update all series
    data.forEach((seriesData, index) => {
      chart.series[index].setData(seriesData, false);
    });
    chart.redraw();
  } else {
    // Update specific series
    chart.series[data.seriesIndex].setData(data.data, true);
  }
}
```

**Response:**
```typescript
{
  type: 'dataUpdated',
  success: true
}
```

---

### 3. Add Point (`addPoint`)

**Direction:** React Native → WebView

**Purpose:** Add a single data point to a specific series (useful for real-time updates)

**Payload:**
```typescript
{
  type: 'addPoint',
  seriesIndex: 0,
  point: {
    x: 1234567890,
    y: 42
  },
  shift: true  // Remove first point if true
}
```

**WebView Handler:**
```javascript
function addPoint(seriesIndex, point, shift = false) {
  chart.series[seriesIndex].addPoint(point, true, shift);
}
```

**Response:**
```typescript
{
  type: 'pointAdded',
  success: true
}
```

---

### 4. Update Options (`updateOptions`)

**Direction:** React Native → WebView

**Purpose:** Update the entire chart configuration

**Payload:**
```typescript
{
  type: 'updateOptions',
  options: {
    // New complete chart options
    chart: { type: 'bar' },
    title: { text: 'Updated Chart' },
    series: [{ data: [10, 20, 30] }]
  }
}
```

**WebView Handler:**
```javascript
function updateChart(options) {
  if (chart) chart.destroy();
  chart = Highcharts.chart(options);
}
```

**Response:**
```typescript
{
  type: 'chartCreated',
  success: true
}
```

---

### 5. Ready (`ready`)

**Direction:** WebView → React Native

**Purpose:** Notify React Native that the WebView is loaded and ready

**Payload:**
```typescript
{
  type: 'ready'
}
```

**Triggered:** When WebView finishes loading HTML and JavaScript

---

### 6. Error (`error`)

**Direction:** WebView → React Native

**Purpose:** Report errors that occur in the WebView

**Payload:**
```typescript
{
  type: 'error',
  message: 'Error description'
}
```

**React Native Handler:**
```typescript
onError?: (error: string) => void
```

---

## Implementation Details

### React Native Side

```typescript
// Send message
const sendMessage = (message: object) => {
  webViewRef.current?.postMessage(JSON.stringify(message));
};

// Receive message
const handleMessage = (event: WebViewMessageEvent) => {
  try {
    const message = JSON.parse(event.nativeEvent.data);

    switch (message.type) {
      case 'ready':
        setIsReady(true);
        break;
      case 'chartCreated':
        onChartReady?.();
        break;
      case 'error':
        onError?.(message.message);
        break;
    }
  } catch (error) {
    console.error('Error handling message:', error);
  }
};
```

### WebView Side

```javascript
// Listen for messages
window.addEventListener('message', function(event) {
  try {
    const message = JSON.parse(event.data);

    switch (message.type) {
      case 'init':
        updateChart(message.options);
        break;
      case 'updateData':
        updateChartData(message.data);
        break;
      case 'addPoint':
        addPoint(message.seriesIndex, message.point, message.shift);
        break;
    }
  } catch (error) {
    sendError(error.message);
  }
});

// Android compatibility
document.addEventListener('message', function(event) {
  window.dispatchEvent(new MessageEvent('message', { data: event.data }));
});

// Send message back
function sendMessage(message) {
  if (window.ReactNativeWebView) {
    window.ReactNativeWebView.postMessage(JSON.stringify(message));
  }
}
```

## Sequence Diagrams

### Chart Initialization

```
React Native          WebView
     |                  |
     |   'init'         |
     |----------------->|
     |                  | Create chart
     |                  |
     |  'chartCreated'  |
     |<-----------------|
     |                  |
```

### Data Update

```
React Native          WebView
     |                  |
     | 'updateData'     |
     |----------------->|
     |                  | Update series
     |                  | Redraw chart
     |                  |
     | 'dataUpdated'    |
     |<-----------------|
     |                  |
```

### Real-time Point Addition

```
React Native          WebView
     |                  |
     |  'addPoint'      |
     |----------------->|
     |                  | Add to series
     |                  | Shift if needed
     |                  |
     |  'pointAdded'    |
     |<-----------------|
     |                  |
```

### Error Handling

```
React Native          WebView
     |                  |
     |  'updateData'    |
     |----------------->|
     |                  | Error occurs
     |                  |
     |    'error'       |
     |<-----------------|
     | onError callback |
     |                  |
```

## Platform Differences

### iOS/Android (WebView)
- Uses `postMessage` for bidirectional communication
- HTML with Highcharts loaded from CDN
- Slight delay for initialization
- Message serialization/deserialization overhead

### Web (Direct React)
- No WebView, uses `@highcharts/react` directly
- Direct method calls on chart instance
- No message passing overhead
- Instant updates

## Best Practices

1. **Always wait for 'ready'** before sending messages
2. **Handle errors** to prevent silent failures
3. **Use TypeScript types** for message payloads
4. **Serialize data properly** - use `JSON.stringify()`
5. **Avoid sending large payloads** - update incrementally when possible
6. **Debounce rapid updates** - batch updates when possible

## Debugging

### Enable Logging

**React Native:**
```typescript
const handleMessage = (event: WebViewMessageEvent) => {
  console.log('Received:', event.nativeEvent.data);
  // ... rest of handler
};
```

**WebView:**
```javascript
window.addEventListener('message', function(event) {
  console.log('Received:', event.data);
  // ... rest of handler
});
```

### Common Issues

1. **Messages not received**
   - Check that WebView has `javaScriptEnabled={true}`
   - Verify message is valid JSON
   - Ensure Android listener is set up (`document.addEventListener`)

2. **Chart not updating**
   - Wait for 'ready' message before sending updates
   - Check that series index exists
   - Verify data format matches series structure

3. **Memory leaks**
   - Clear intervals in cleanup functions
   - Use `shift: true` when adding points to limit data
   - Destroy chart before creating new one

## Security Considerations

1. **Validate messages** - Always parse and validate incoming messages
2. **Sanitize data** - Don't trust data from external sources
3. **Use HTTPS** - Load Highcharts from HTTPS CDN only
4. **Limit origins** - Use `originWhitelist` prop on WebView
5. **Error boundaries** - Wrap components in error boundaries

## Performance Tips

1. **Batch updates** - Update multiple series at once
2. **Disable animations** - Set `animation: false` for faster updates
3. **Use turboThreshold** - Increase for large datasets
4. **Debounce rapid updates** - Avoid overwhelming the WebView
5. **Optimize data structure** - Send minimal data required

## Example: Custom Message Type

If you need to add a custom message type:

**React Native:**
```typescript
const customAction = () => {
  webViewRef.current?.postMessage(JSON.stringify({
    type: 'customAction',
    payload: { foo: 'bar' }
  }));
};
```

**WebView:**
```javascript
case 'customAction':
  handleCustomAction(message.payload);

  window.ReactNativeWebView.postMessage(JSON.stringify({
    type: 'customActionComplete',
    success: true
  }));
  break;
```

**React Native Handler:**
```typescript
case 'customActionComplete':
  console.log('Custom action completed!');
  break;
```
