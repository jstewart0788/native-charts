import React, { useRef, useState } from "react";
import {
  Text,
  View,
  ScrollView,
  Button,
  StyleSheet,
  Platform,
} from "react-native";
import HighchartsWebView, {
  HighchartsWebViewRef,
} from "@/components/HighchartsWebView";
import {
  lineChartOptions,
  barChartOptions,
  pieChartOptions,
  columnChartOptions,
  areaChartOptions,
  splineChartOptions,
  realtimeChartOptions,
} from "@/components/chartExamples";

export default function Index() {
  const [selectedChart, setSelectedChart] = useState<string>("line");
  const chartRef = useRef<HighchartsWebViewRef>(null);

  // Get the options based on selected chart
  const getChartOptions = () => {
    switch (selectedChart) {
      case "line":
        return lineChartOptions;
      case "bar":
        return barChartOptions;
      case "pie":
        return pieChartOptions;
      case "column":
        return columnChartOptions;
      case "area":
        return areaChartOptions;
      case "spline":
        return splineChartOptions;
      case "realtime":
        return realtimeChartOptions;
      default:
        return lineChartOptions;
    }
  };

  // Example: Update data dynamically
  const handleUpdateData = () => {
    if (selectedChart === "line") {
      // Update all series with random data
      const newData = [
        Array.from({ length: 12 }, () => Math.floor(Math.random() * 30)),
        Array.from({ length: 12 }, () => Math.floor(Math.random() * 20) + 5),
        Array.from({ length: 12 }, () => Math.floor(Math.random() * 25) + 5),
      ];
      chartRef.current?.updateData(newData);
    } else if (selectedChart === "pie") {
      // Update specific series
      const newData = {
        seriesIndex: 0,
        data: [
          { name: "Product A", y: Math.random() * 40 },
          { name: "Product B", y: Math.random() * 30 },
          { name: "Product C", y: Math.random() * 20 },
          { name: "Product D", y: Math.random() * 10 },
          { name: "Product E", y: Math.random() * 10 },
        ],
      };
      chartRef.current?.updateData(newData);
    }
  };

  // Example: Add a single point (useful for real-time updates)
  const handleAddPoint = () => {
    if (selectedChart === "realtime") {
      const newPoint = {
        x: new Date().getTime(),
        y: Math.random() * 100,
      };
      // Add point to first series, shift to maintain max points
      chartRef.current?.addPoint(0, newPoint, true);
    }
  };

  // Start simulated real-time updates
  const [realtimeInterval, setRealtimeInterval] = useState<ReturnType<typeof setInterval> | null>(null);

  const handleStartRealtime = () => {
    if (realtimeInterval) {
      clearInterval(realtimeInterval);
      setRealtimeInterval(null);
    } else {
      const interval = setInterval(() => {
        const newPoint = {
          x: new Date().getTime(),
          y: Math.random() * 100,
        };
        chartRef.current?.addPoint(0, newPoint, true);
      }, 1000);
      setRealtimeInterval(interval);
    }
  };

  // Cleanup interval on unmount
  React.useEffect(() => {
    return () => {
      if (realtimeInterval) {
        clearInterval(realtimeInterval);
      }
    };
  }, [realtimeInterval]);

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
      >
        <Text style={styles.title}>Highcharts Examples</Text>
        <Text style={styles.subtitle}>
          Works with React Native & React Native Web
        </Text>

        {/* Chart Selection Buttons */}
        <View style={styles.buttonContainer}>
          <Button
            title="Line"
            onPress={() => setSelectedChart("line")}
            color={selectedChart === "line" ? "#2196F3" : "#999"}
          />
          <Button
            title="Bar"
            onPress={() => setSelectedChart("bar")}
            color={selectedChart === "bar" ? "#2196F3" : "#999"}
          />
          <Button
            title="Pie"
            onPress={() => setSelectedChart("pie")}
            color={selectedChart === "pie" ? "#2196F3" : "#999"}
          />
          <Button
            title="Column"
            onPress={() => setSelectedChart("column")}
            color={selectedChart === "column" ? "#2196F3" : "#999"}
          />
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="Area"
            onPress={() => setSelectedChart("area")}
            color={selectedChart === "area" ? "#2196F3" : "#999"}
          />
          <Button
            title="Spline"
            onPress={() => setSelectedChart("spline")}
            color={selectedChart === "spline" ? "#2196F3" : "#999"}
          />
          <Button
            title="Realtime"
            onPress={() => setSelectedChart("realtime")}
            color={selectedChart === "realtime" ? "#2196F3" : "#999"}
          />
        </View>

        {/* Chart Display */}
        <View style={styles.chartContainer}>
          <HighchartsWebView
            ref={chartRef}
            options={getChartOptions()}
            onChartReady={() => console.log("Chart ready!")}
            onError={(error) => console.error("Chart error:", error)}
            style={styles.chart}
          />
        </View>

        {/* Data Update Controls */}
        <View style={styles.controlsContainer}>
          <Text style={styles.controlsTitle}>Data Update Examples:</Text>

          {(selectedChart === "line" || selectedChart === "pie") && (
            <View style={styles.buttonWrapper}>
              <Button
                title="Update Data"
                onPress={handleUpdateData}
                color="#4CAF50"
              />
            </View>
          )}

          {selectedChart === "realtime" && (
            <>
              <View style={styles.buttonWrapper}>
                <Button
                  title="Add Single Point"
                  onPress={handleAddPoint}
                  color="#FF9800"
                />
              </View>
              <View style={styles.buttonWrapper}>
                <Button
                  title={realtimeInterval ? "Stop Updates" : "Start Live Updates"}
                  onPress={handleStartRealtime}
                  color={realtimeInterval ? "#f44336" : "#4CAF50"}
                />
              </View>
            </>
          )}

          <Text style={styles.infoText}>
            Current chart: {selectedChart.toUpperCase()}
          </Text>
          <Text style={styles.infoText}>
            Platform: {Platform.OS}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingTop: Platform.OS === "web" ? 20 : 60,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
    color: "#333",
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 20,
    color: "#666",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 10,
    gap: 8,
  },
  chartContainer: {
    height: 400,
    backgroundColor: "white",
    borderRadius: 8,
    marginVertical: 20,
    ...(Platform.OS === 'web' ? {
      boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    } : {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    }),
    overflow: "hidden",
  },
  chart: {
    flex: 1,
  },
  controlsContainer: {
    backgroundColor: "white",
    borderRadius: 8,
    padding: 16,
    ...(Platform.OS === 'web' ? {
      boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    } : {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    }),
  },
  controlsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#333",
  },
  buttonWrapper: {
    marginVertical: 6,
  },
  infoText: {
    marginTop: 12,
    fontSize: 14,
    color: "#666",
    textAlign: "center",
  },
});
