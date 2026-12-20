import { useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import type { RootState } from "../../../store/store";
import { formatMonth } from "../../../utils/formatMonth";

interface ConsumptionRow {
  month?: string | number;
  consumption?: number;
  [key: string]: unknown;
}

interface CylinderBarProps {
  x: number;
  y: number;
  width: number;
  height: number;
  fill?: string;
  index?: number;
}

const CylinderBar = ({
  x,
  y,
  width,
  height,
  fill = "#3ecfdf",
  index = 0,
}: CylinderBarProps) => {
  const safeHeight = Math.max(height, 0);
  const radiusX = Math.max(width / 2, 1);
  const radiusY = Math.min(Math.max(width * 0.24, 4), Math.max(safeHeight / 2, 4));
  const bodyHeight = Math.max(safeHeight - radiusY, 0);
  const colorKey = String(fill).replace(/[^a-zA-Z0-9]/g, "") || "bar";
  const gradientId = `cylinder-${colorKey}-${index}`;
  const shineId = `cylinder-shine-${index}`;
  const centerX = x + width / 2;
  const topY = y + radiusY;
  const bottomY = y + safeHeight - radiusY;

  return (
    <g>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={fill} stopOpacity={0.45} />
          <stop offset="18%" stopColor={fill} stopOpacity={0.95} />
          <stop offset="48%" stopColor="#ffffff" stopOpacity={0.32} />
          <stop offset="78%" stopColor={fill} stopOpacity={0.9} />
          <stop offset="100%" stopColor={fill} stopOpacity={0.4} />
        </linearGradient>
        <linearGradient id={shineId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Rounded cylindrical body */}
      <path
        d={`M ${x} ${topY} L ${x} ${bottomY} A ${radiusX} ${radiusY} 0 0 0 ${x + width} ${bottomY} L ${x + width} ${topY} Z`}
        fill={`url(#${gradientId})`}
        stroke={fill}
        strokeOpacity={0.45}
      />

      {/* Soft water-line inside the cylinder */}
      {bodyHeight > 24 && (
        <ellipse
          cx={centerX}
          cy={topY + bodyHeight * 0.45}
          rx={radiusX * 0.92}
          ry={radiusY * 0.8}
          fill="none"
          stroke="#ffffff"
          strokeOpacity={0.18}
        />
      )}

      {/* Base and glossy top surface */}
      <ellipse cx={centerX} cy={bottomY} rx={radiusX} ry={radiusY} fill={fill} opacity={0.7} />
      <ellipse cx={centerX} cy={topY} rx={radiusX} ry={radiusY} fill={fill} opacity={0.95} />
      <ellipse
        cx={centerX}
        cy={topY}
        rx={radiusX * 0.7}
        ry={radiusY * 0.58}
        fill="#ffffff"
        opacity={0.24}
      />

      {/* Vertical highlight strip */}
      <rect
        x={x + width * 0.18}
        y={topY}
        width={Math.max(width * 0.14, 1)}
        height={bodyHeight}
        rx={width * 0.07}
        fill={`url(#${shineId})`}
        opacity={0.75}
      />
    </g>
  );
};

const ChartDashboard = () => {
  const { t, i18n } = useTranslation();
  const { consumptionTable } = useSelector((state: RootState) => state.consumptions);
  const { utility } = useSelector((state: RootState) => state.utility);

  const getColor = () => {
    switch (utility) {
      case "Electricity":
        return "#3ecfdf";
      case "Water":
        return "#3b82f6";
      case "Gas":
        return "#f9a916";
      default:
        return "#515e5f";
    }
  };

  const getUnitKey = () => {
    switch (utility) {
      case "Electricity":
        return "chart.unitElectricity";
      case "Water":
        return "chart.unitWater";
      case "Gas":
        return "chart.unitGas";
      default:
        return "chart.unitDefault";
    }
  };

  const consumptionLabel = t("chart.consumption");
  const rows = consumptionTable as ConsumptionRow[];
  const barColor = getColor();

  const chartRows = useMemo(
    () =>
      rows.map((item) => ({
        ...item,
        monthTick: formatMonth(item.month, i18n.language, {
          short: true,
          withYear: false,
        }),
        monthFull: formatMonth(item.month, i18n.language),
        [consumptionLabel]: item.consumption,
      })),
    [rows, i18n.language, consumptionLabel]
  );

  return (
    <div className="relative mx-auto flex h-[clamp(320px,calc(100vh-290px),500px)] w-full max-w-2xl flex-col items-center overflow-hidden rounded-3xl border border-white/50 bg-gradient-to-br from-white/30 via-white/10 to-white/5 p-4 shadow-[0_20px_60px_-15px_rgba(49,18,61,0.45)] backdrop-blur-xl sm:p-6">
      {/* Glass reflections */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/45 via-transparent to-white/10" />
      <div className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 rounded-full bg-white/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-secondary-purple/20 blur-3xl" />

      <h1 className="relative z-10 pb-2 text-center text-xl font-bold text-secondary-purple sm:text-2xl">
        {t("chart.title")}
      </h1>
      <div className="relative z-10 mb-2 h-px w-24 rounded-full bg-gradient-to-r from-transparent via-secondary-purple/50 to-transparent" />

      <div className="relative z-10 min-h-0 w-full flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartRows} barSize={38} margin={{ top: 8, right: 8, left: 0, bottom: 4 }}>
            <CartesianGrid
              strokeDasharray="4 6"
              vertical={true}
              stroke="#ffffff"
              strokeOpacity={0.4}
            />
            <XAxis
              dataKey="monthTick"
              stroke="#64686e"
              fontSize={12}
              tickLine={false}
              tick={{ fill: "#4b5563", fontWeight: 600 }}
              label={{ value: t("chart.month"), position: "insideBottom", offset: -5 }}
            />
            <YAxis
              stroke="#64686e"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#4b5563", fontWeight: 600 }}
              label={{
                value: t(getUnitKey()),
                angle: -90,
                position: "insideLeft",
                offset: 10,
              }}
            />
            <Tooltip
              cursor={{ fill: "#ffffff", fillOpacity: 0.25 }}
              contentStyle={{
                background: "rgba(255, 255, 255, 0.88)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 255, 255, 0.7)",
                borderRadius: "12px",
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.12)",
              }}
              labelStyle={{ color: "#31123D", fontWeight: 700 }}
              labelFormatter={(_label, payload) => {
                const first = payload?.[0]?.payload as { monthFull?: string } | undefined;
                return first?.monthFull ?? "";
              }}
            />
            <Bar
              dataKey={consumptionLabel}
              fill={barColor}
              shape={(props: CylinderBarProps) => <CylinderBar {...props} />}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ChartDashboard;
