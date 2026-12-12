import { useId, useMemo, useState } from "react";
import { LayoutChangeEvent, StyleSheet, View } from "react-native";
import Svg, { Circle, Defs, LinearGradient, Line, Path, Stop, Text as SvgText } from "react-native-svg";
import { useStyles } from "@/context/ThemeContext";

export interface GraphPoint {
   value: number;
   date: Date;
}

interface GraphProps {
   elements: GraphPoint[];
   color?: string;
   height?: number;
}

const PADDING_LEFT = 38;
const PADDING_RIGHT = 10;
const PADDING_TOP = 12;
const PADDING_BOTTOM = 22;

function formatDate(date: Date) {
   const day = String(date.getDate()).padStart(2, "0");
   const month = String(date.getMonth() + 1).padStart(2, "0");
   return `${day}.${month}`;
}

function formatValue(value: number) {
   return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

export default function Graph({ elements, color = "#4484B2", height = 200 }: GraphProps) {
   const { COLORS } = useStyles();
   const [width, setWidth] = useState(0);
   const gradientId = useId().replace(/[^a-zA-Z0-9_-]/g, "");

   const points = useMemo(
      () => [...elements].sort((a, b) => a.date.getTime() - b.date.getTime()),
      [elements],
   );

   function onLayout(event: LayoutChangeEvent) {
      setWidth(Math.round(event.nativeEvent.layout.width));
   }

   if (points.length === 0) {
      return <View style={{ height }} />;
   }

   const values = points.map((point) => point.value);
   const minValue = Math.min(...values);
   const maxValue = Math.max(...values);
   const valueSpan = maxValue - minValue || 1;
   const yMin = minValue - valueSpan * 0.12;
   const yMax = maxValue + valueSpan * 0.12;

   const minTime = points[0].date.getTime();
   const maxTime = points[points.length - 1].date.getTime();
   const timeSpan = maxTime - minTime || 1;

   const plotWidth = Math.max(width - PADDING_LEFT - PADDING_RIGHT, 1);
   const plotHeight = Math.max(height - PADDING_TOP - PADDING_BOTTOM, 1);
   const baseY = PADDING_TOP + plotHeight;

   const toX = (date: Date) => PADDING_LEFT + ((date.getTime() - minTime) / timeSpan) * plotWidth;
   const toY = (value: number) => PADDING_TOP + (1 - (value - yMin) / (yMax - yMin)) * plotHeight;

   const linePath = points
      .map((point, index) => `${index === 0 ? "M" : "L"} ${toX(point.date)} ${toY(point.value)}`)
      .join(" ");
   const areaPath = `${linePath} L ${toX(points[points.length - 1].date)} ${baseY} L ${toX(points[0].date)} ${baseY} Z`;
   const ticks = [yMax, (yMin + yMax) / 2, yMin];
   const lastPoint = points[points.length - 1];
   const showEveryDot = points.length <= 16;

   return (
      <View style={[styles.container, { height }]} onLayout={onLayout}>
         {width > 0 && (
            <Svg width={width} height={height}>
               <Defs>
                  <LinearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                     <Stop offset="0" stopColor={color} stopOpacity={0.32} />
                     <Stop offset="1" stopColor={color} stopOpacity={0} />
                  </LinearGradient>
               </Defs>

               {ticks.map((tick, index) => {
                  const y = toY(tick);
                  return (
                     <Line
                        key={`tick-${index}`}
                        x1={PADDING_LEFT}
                        y1={y}
                        x2={width - PADDING_RIGHT}
                        y2={y}
                        stroke={COLORS.border}
                        strokeWidth={1}
                        strokeDasharray="3 5"
                     />
                  );
               })}

               <Path d={areaPath} fill={`url(#${gradientId})`} />
               <Path
                  d={linePath}
                  fill="none"
                  stroke={color}
                  strokeWidth={2.5}
                  strokeLinejoin="round"
                  strokeLinecap="round"
               />

               {points.map((point, index) =>
                  showEveryDot || index === points.length - 1 ? (
                     <Circle
                        key={`point-${index}`}
                        cx={toX(point.date)}
                        cy={toY(point.value)}
                        r={index === points.length - 1 ? 4 : 2.5}
                        fill={index === points.length - 1 ? color : COLORS.surface}
                        stroke={color}
                        strokeWidth={2}
                     />
                  ) : null,
               )}

               {ticks.map((tick, index) => (
                  <SvgText
                     key={`label-${index}`}
                     x={PADDING_LEFT - 6}
                     y={toY(tick) + 3}
                     fill={COLORS.textSecondary}
                     fontSize={10}
                     textAnchor="end"
                  >
                     {formatValue(tick)}
                  </SvgText>
               ))}

               <SvgText
                  x={PADDING_LEFT}
                  y={height - 5}
                  fill={COLORS.textSecondary}
                  fontSize={10}
                  textAnchor="start"
               >
                  {formatDate(points[0].date)}
               </SvgText>
               <SvgText
                  x={width - PADDING_RIGHT}
                  y={height - 5}
                  fill={COLORS.textSecondary}
                  fontSize={10}
                  textAnchor="end"
               >
                  {formatDate(lastPoint.date)}
               </SvgText>
            </Svg>
         )}
      </View>
   );
}

const styles = StyleSheet.create({
   container: { width: "100%" },
});
