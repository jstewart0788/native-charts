import React, { useRef, useEffect, useState } from 'react';
import { Platform, StyleSheet, View, Text, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';
import type { WebViewMessageEvent } from 'react-native-webview';

export interface HighchartsOptions {
  chart?: {
    type?: string;
    [key: string]: any;
  };
  title?: {
    text?: string;
  };
  xAxis?: any;
  yAxis?: any;
  series?: Array<{
    name?: string;
    data: any[];
    [key: string]: any;
  }>;
  [key: string]: any;
}

export interface HighchartsWebViewProps {
  options: HighchartsOptions;
  onChartReady?: () => void;
  onError?: (error: string) => void;
  style?: any;
}

export interface HighchartsWebViewRef {
  updateData: (data: any[][] | { seriesIndex: number; data: any[] }) => void;
  addPoint: (seriesIndex: number, point: any, shift?: boolean) => void;
  updateOptions: (options: HighchartsOptions) => void;
}

const HighchartsWebView = React.forwardRef<HighchartsWebViewRef, HighchartsWebViewProps>(
  ({ options, onChartReady, onError, style }, ref) => {
    const webViewRef = useRef<WebView>(null);
    const [isReady, setIsReady] = useState(false);
    const chartRef = useRef<any>(null);
    const [HighchartsLib, setHighchartsLib] = useState<any>(null);
    const [HighchartsReactLib, setHighchartsReactLib] = useState<any>(null);

    // Load Highcharts libraries for web
    useEffect(() => {
      if (Platform.OS === 'web') {
        console.log('Loading Highcharts for web...');
        Promise.all([
          import('highcharts'),
          import('highcharts-react-official')
        ]).then(([HighchartsModule, HighchartsReactModule]) => {
          console.log('Highcharts loaded:', HighchartsModule);
          console.log('HighchartsReact loaded:', HighchartsReactModule);

          // highcharts-react-official has default export
          setHighchartsLib(HighchartsModule.default);
          setHighchartsReactLib(HighchartsReactModule.default);

          console.log('Set Highcharts:', HighchartsModule.default);
          console.log('Set HighchartsReact:', HighchartsReactModule.default);
        }).catch((error) => {
          console.error('Failed to load Highcharts for web:', error);
          onError?.('Failed to load Highcharts');
        });
      }
    }, []);

    // Expose methods via ref
    React.useImperativeHandle(ref, () => ({
      updateData: (data: any[][] | { seriesIndex: number; data: any[] }) => {
        if (Platform.OS === 'web') {
          // Update chart directly on web
          if (chartRef.current) {
            const chart = chartRef.current.chart;
            if (Array.isArray(data)) {
              data.forEach((seriesData, index) => {
                if (chart.series[index]) {
                  chart.series[index].setData(seriesData, false);
                }
              });
              chart.redraw();
            } else {
              const { seriesIndex, data: seriesData } = data;
              if (chart.series[seriesIndex]) {
                chart.series[seriesIndex].setData(seriesData, true);
              }
            }
          }
        } else {
          // Send message to WebView on mobile
          webViewRef.current?.postMessage(
            JSON.stringify({
              type: 'updateData',
              data,
            })
          );
        }
      },
      addPoint: (seriesIndex: number, point: any, shift: boolean = false) => {
        if (Platform.OS === 'web') {
          if (chartRef.current) {
            const chart = chartRef.current.chart;
            if (chart.series[seriesIndex]) {
              chart.series[seriesIndex].addPoint(point, true, shift);
            }
          }
        } else {
          webViewRef.current?.postMessage(
            JSON.stringify({
              type: 'addPoint',
              seriesIndex,
              point,
              shift,
            })
          );
        }
      },
      updateOptions: (newOptions: HighchartsOptions) => {
        if (Platform.OS === 'web') {
          // Chart will re-render via React state
        } else {
          webViewRef.current?.postMessage(
            JSON.stringify({
              type: 'updateOptions',
              options: newOptions,
            })
          );
        }
      },
    }));

    useEffect(() => {
      if (isReady && Platform.OS !== 'web') {
        // Initialize chart in WebView
        webViewRef.current?.postMessage(
          JSON.stringify({
            type: 'init',
            options,
          })
        );
      }
    }, [isReady, options]);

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
        console.error('Error handling WebView message:', error);
      }
    };

    // Render for web platform
    if (Platform.OS === 'web') {
      if (!HighchartsLib || !HighchartsReactLib) {
        return (
          <View style={[styles.container, styles.loadingContainer, style]}>
            <ActivityIndicator size="large" color="#2196F3" />
            <Text style={{ marginTop: 10, color: '#666' }}>Loading chart...</Text>
          </View>
        );
      }

      const HighchartsReactComponent = HighchartsReactLib;

      console.log('Rendering chart with options:', options);

      // Use div wrapper for better compatibility with @highcharts/react on web
      return (
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          height: '100%',
          ...style
        }}>
          <HighchartsReactComponent
            highcharts={HighchartsLib}
            options={options}
            ref={chartRef}
            callback={(chart: any) => {
              console.log('Chart created callback:', chart);
              chartRef.current = { chart };
              onChartReady?.();
            }}
          />
        </div>
      );
    }

    // Render for mobile platforms
    const htmlPath = Platform.select({
      ios: 'highcharts-template.html',
      android: 'file:///android_asset/highcharts-template.html',
    });

    // Use inline HTML for React Native
    const html = `<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        html, body {
            width: 100%;
            height: 100%;
            overflow: hidden;
        }
        #container {
            width: 100%;
            height: 100%;
        }
    </style>
</head>
<body>
    <div id="container"></div>

    <script src="https://code.highcharts.com/highcharts.js"></script>
    <script src="https://code.highcharts.com/modules/exporting.js"></script>
    <script src="https://code.highcharts.com/modules/export-data.js"></script>
    <script src="https://code.highcharts.com/modules/accessibility.js"></script>

    <script>
        let chart = null;

        function updateChart(options) {
            try {
                if (chart) {
                    chart.destroy();
                }

                const defaultOptions = {
                    chart: {
                        animation: false,
                        backgroundColor: 'transparent'
                    },
                    credits: {
                        enabled: false
                    },
                    exporting: {
                        enabled: false
                    }
                };

                const mergedOptions = {
                    ...defaultOptions,
                    ...options,
                    chart: {
                        ...defaultOptions.chart,
                        ...(options.chart || {}),
                        renderTo: 'container'
                    }
                };

                chart = Highcharts.chart(mergedOptions);

                if (window.ReactNativeWebView) {
                    window.ReactNativeWebView.postMessage(JSON.stringify({
                        type: 'chartCreated',
                        success: true
                    }));
                }
            } catch (error) {
                console.error('Error creating chart:', error);
                if (window.ReactNativeWebView) {
                    window.ReactNativeWebView.postMessage(JSON.stringify({
                        type: 'error',
                        message: error.message
                    }));
                }
            }
        }

        function updateChartData(data) {
            try {
                if (!chart) {
                    throw new Error('Chart not initialized');
                }

                if (Array.isArray(data)) {
                    data.forEach((seriesData, index) => {
                        if (chart.series[index]) {
                            chart.series[index].setData(seriesData, false);
                        }
                    });
                    chart.redraw();
                } else if (typeof data === 'object') {
                    const { seriesIndex, data: seriesData } = data;
                    if (chart.series[seriesIndex]) {
                        chart.series[seriesIndex].setData(seriesData, true);
                    }
                }

                if (window.ReactNativeWebView) {
                    window.ReactNativeWebView.postMessage(JSON.stringify({
                        type: 'dataUpdated',
                        success: true
                    }));
                }
            } catch (error) {
                console.error('Error updating chart data:', error);
                if (window.ReactNativeWebView) {
                    window.ReactNativeWebView.postMessage(JSON.stringify({
                        type: 'error',
                        message: error.message
                    }));
                }
            }
        }

        function addPoint(seriesIndex, point, shift = false) {
            try {
                if (!chart || !chart.series[seriesIndex]) {
                    throw new Error('Series not found');
                }

                chart.series[seriesIndex].addPoint(point, true, shift);

                if (window.ReactNativeWebView) {
                    window.ReactNativeWebView.postMessage(JSON.stringify({
                        type: 'pointAdded',
                        success: true
                    }));
                }
            } catch (error) {
                console.error('Error adding point:', error);
                if (window.ReactNativeWebView) {
                    window.ReactNativeWebView.postMessage(JSON.stringify({
                        type: 'error',
                        message: error.message
                    }));
                }
            }
        }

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
                    case 'updateOptions':
                        updateChart(message.options);
                        break;
                }
            } catch (error) {
                console.error('Error handling message:', error);
            }
        });

        document.addEventListener('message', function(event) {
            window.dispatchEvent(new MessageEvent('message', { data: event.data }));
        });

        if (window.ReactNativeWebView) {
            window.ReactNativeWebView.postMessage(JSON.stringify({
                type: 'ready'
            }));
        }
    </script>
</body>
</html>`;

    return (
      <View style={[styles.container, style]}>
        <WebView
          ref={webViewRef}
          source={{ html }}
          onMessage={handleMessage}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          startInLoadingState={true}
          originWhitelist={['*']}
          mixedContentMode="always"
          style={styles.webview}
        />
      </View>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  webview: {
    backgroundColor: 'transparent',
  },
  loadingContainer: {
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
});

HighchartsWebView.displayName = 'HighchartsWebView';

export default HighchartsWebView;
