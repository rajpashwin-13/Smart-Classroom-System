import { useEffect, useState } from "react";
import axios from "axios";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  BrainCircuit,
  ChevronDown,
  CircleHelp,
  Gauge,
  LayoutDashboard,
  Lightbulb,
  Menu,
  MoreHorizontal,
  Settings2,
  Thermometer,
  Users,
  Wind,
  Zap,
  AlertTriangle,
  AlertCircle,
  Info,
  X,
} from "lucide-react";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Bar,
  BarChart,
} from "recharts";

// Prototype data: these values are illustrative/simulated.
// Replace with Flask API data when backend integration is complete.

const metrics = [
  {
    title: "Temperature",
    value: "28.5",
    unit: "°C",
    icon: Thermometer,
    status: "Above ideal range",
    change: "+1.2°C",
    trend: "up",
    color: "#D99A62",
  },
  {
    title: "Humidity",
    value: "65",
    unit: "%",
    icon: Wind,
    status: "Moderately high",
    change: "Normal range",
    trend: "neutral",
    color: "#7EA6C9",
  },
  {
    title: "Light intensity",
    value: "450",
    unit: "lux",
    icon: Lightbulb,
    status: "Within ideal range",
    change: "Good lighting",
    trend: "neutral",
    color: "#D5B56B",
  },
  {
    title: "Occupancy",
    value: "1",
    unit: "occupied",
    icon: Users,
    status: "Classroom occupied",
    change: "Binary simulation",
    trend: "neutral",
    color: "#9B91CA",
  },
];

const comfortData = [
  { time: "08:00", score: 78 },
  { time: "09:00", score: 82 },
  { time: "10:00", score: 75 },
  { time: "11:00", score: 86 },
  { time: "12:00", score: 83 },
  { time: "13:00", score: 89 },
  { time: "14:00", score: 86 },
  { time: "15:00", score: 84 },
];

const energyData = [
  { time: "08 AM", value: 0.32 },
  { time: "09 AM", value: 0.48 },
  { time: "10 AM", value: 0.39 },
  { time: "11 AM", value: 0.62 },
  { time: "12 PM", value: 0.55 },
  { time: "01 PM", value: 0.43 },
  { time: "02 PM", value: 0.71 },
  { time: "03 PM", value: 0.51 },
];

const recentReadings = [
  { time: "Latest sample", temperature: "28.5°C", humidity: "65%", light: "450 lux", status: "Comfortable" },
  { time: "Previous sample", temperature: "27.8°C", humidity: "62%", light: "420 lux", status: "Comfortable" },
  { time: "Earlier sample", temperature: "29.1°C", humidity: "68%", light: "390 lux", status: "Moderate" },
];




function Sidebar({ activePage, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const items = [
    { label: "Overview", icon: LayoutDashboard },
    { label: "Environment", icon: Activity },
    { label: "Energy monitoring", icon: Zap },
    { label: "Occupancy", icon: Users },
    { label: "AI insights", icon: BrainCircuit },
  ];

  const handleNavigate = (page) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  const navigation = (
    <>
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#A8D65E30] bg-[#A8D65E18]">
          <Activity size={21} className="text-[#A8D65E]" />
        </div>
        <div>
          <h1 className="text-base font-semibold text-[#F1F5F2]">SmartClass</h1>
          <p className="mt-0.5 text-[10px] tracking-[0.12em] text-[#849188]">
            CLASSROOM INTELLIGENCE
          </p>
        </div>
      </div>

      <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#849188]">
        Workspace
      </p>

      <nav className="space-y-1" aria-label="Main navigation">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.label;

          return (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavigate(item.label)}
              aria-current={isActive ? "page" : undefined}
              className={`relative flex w-full items-center gap-3 rounded-lg border px-3 py-3 text-left text-[13px] transition-colors ${
                isActive
                  ? "border-[#A8D65E24] bg-[#A8D65E0D] text-[#D5E9BB]"
                  : "border-transparent text-[#A0AAA2] hover:bg-[#1D2722]"
              }`}
            >
              {isActive && (
                <span className="absolute left-0 top-2.5 h-5 w-[3px] rounded-r-full bg-[#A8D65E]" />
              )}
              <Icon size={17} className={isActive ? "text-[#A8D65E]" : "text-[#849188]"} />
              <span className="font-medium">{item.label}</span>
              {isActive && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#A8D65E]" />}
            </button>
          );
        })}
      </nav>

      <div className="mt-10">
        <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#849188]">
          Preferences
        </p>
        <div className="flex items-center gap-3 rounded-lg px-3 py-3 text-[13px] text-[#849188]">
          <Settings2 size={17} />
          Settings
        </div>
        <div className="flex items-center gap-3 rounded-lg px-3 py-3 text-[13px] text-[#849188]">
          <CircleHelp size={17} />
          Help & support
        </div>
      </div>

      <div className="mt-auto rounded-xl border border-[#2A3933] bg-[#18201D] p-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#A8D65E]" />
          <span className="text-[11px] font-semibold text-[#D5E9BB]">
            Prototype environment
          </span>
        </div>
        <p className="mt-3 text-[11px] leading-5 text-[#A0AAA2]">
          Monitoring interface using simulated classroom readings.
        </p>
      </div>
    </>
  );

  return (
    <>
      <aside className="hidden min-h-screen w-[250px] shrink-0 flex-col border-r border-[#2A3933] bg-[#101713] px-5 py-7 lg:flex">
        {navigation}
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-[#2A3933] bg-[#101713] px-5 py-7 transition-transform duration-200 lg:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
      >
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="mb-6 self-end rounded-lg p-2 text-[#A0AAA2] hover:bg-[#1D2722]"
          aria-label="Close navigation"
        >
          <X size={19} />
        </button>
        {navigation}
      </aside>

      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="hidden"
        aria-label="Open navigation"
      />
    </>
  );
}




function MetricCard({ metric }) {
  const Icon = metric.icon;

  return (
    <div
      className="rounded-xl border p-5 transition-all duration-200 hover:-translate-y-0.5"
      style={{
        backgroundColor: "var(--color-card)",
        borderColor: "var(--color-border)",
      }}
    >
      <div className="flex items-center justify-between">
        <p className="text-[12px] font-medium text-[#B0BBB3]">
          {metric.title}
        </p>

        <div
          className="flex h-9 w-9 items-center justify-center rounded-lg"
          style={{
            backgroundColor: `${metric.color}18`,
            border: `1px solid ${metric.color}30`,
          }}
        >
          <Icon size={18} style={{ color: metric.color }} />
        </div>
      </div>

      <div className="mt-6 flex items-baseline gap-1.5">
        <span className="text-[32px] font-semibold tracking-tight text-[#F1F5F2]">
          {metric.value}
        </span>
        <span className="text-[12px] text-[#849188]">
          {metric.unit}
        </span>
      </div>

      <div
        className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3"
        style={{ borderColor: "var(--color-border)" }}
      >
        <span className="text-[11px] text-[#B0BBB3]">
          {metric.status}
        </span>

        <span className="text-[10px] font-medium text-[#A8D65E]">
          {metric.change}
        </span>
      </div>
    </div>
  );
}


function SectionHeading({ title, subtitle, action }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h3 className="text-[15px] font-semibold tracking-tight text-[#E8ECE5]">
          {title}
        </h3>
        <p className="mt-1 text-[11px] text-[#778075]">{subtitle}</p>
      </div>
      {action}
    </div>
  );
}


function ComfortPanel({ comfortScore }) {
  const hasScore = comfortScore !== null;

  const score = hasScore
    ? Number(comfortScore.overall_score)
    : 0;

  const status = hasScore
    ? comfortScore.status
    : "Loading";

  const breakdown = [
    {
      label: "Temperature",
      value: Number(comfortScore?.temperature_score ?? 0),
    },
    {
      label: "Humidity",
      value: Number(comfortScore?.humidity_score ?? 0),
    },
    {
      label: "Lighting",
      value: Number(comfortScore?.light_score ?? 0),
    },
    {
      label: "Noise",
      value: Number(comfortScore?.noise_score ?? 0),
    },
  ];

  const progress = Math.max(0, Math.min(100, score));

  return (
    <section className="rounded-xl border border-white/[0.07] bg-[#171C17] p-5 sm:p-6">
      <SectionHeading
        title="Classroom comfort"
        subtitle="Rule-based environmental comfort assessment"
        action={
          <span className="rounded-md border border-[#B7D7A0]/15 bg-[#B7D7A0]/[0.08] px-3 py-1.5 text-[10px] text-[#C6DDB6]">
            Current database sample
          </span>
        }
      />

      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-[190px_1fr] md:items-center">
        <div className="flex flex-col items-center">
          <div
            className="relative flex h-40 w-40 items-center justify-center rounded-full"
            style={{
              background: `conic-gradient(#B7D7A0 0deg ${progress * 3.6}deg, #303930 ${progress * 3.6}deg 360deg)`,
            }}
          >
            <div className="flex h-[132px] w-[132px] flex-col items-center justify-center rounded-full bg-[#171C17]">
              <span className="text-[43px] font-semibold tracking-tight text-white">
                {hasScore ? score.toFixed(1) : "--"}
              </span>
              <span className="text-[10px] text-[#899286]">
                OUT OF 100
              </span>
            </div>
          </div>

          <span className="mt-4 rounded-full bg-[#B7D7A0]/10 px-3 py-1.5 text-[11px] font-medium text-[#C6DDB6]">
            {status}
          </span>
        </div>

        <div>
          <p className="text-[13px] leading-6 text-[#A8B0A4]">
            {hasScore
              ? "Comfort assessment calculated from the latest database reading using your Python comfort-score module."
              : "Waiting for comfort assessment from the Flask API."}
          </p>

          <div className="mt-6 space-y-4">
            {breakdown.map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex justify-between text-[11px]">
                  <span className="text-[#939B90]">
                    {item.label}
                  </span>
                  <span className="text-[#D4DAD0]">
                    {hasScore ? `${item.value.toFixed(2)}%` : "--"}
                  </span>
                </div>

                <div className="h-1.5 overflow-hidden rounded-full bg-[#303830]">
                  <div
                    className="h-full rounded-full bg-[#AFC99A] transition-all duration-700"
                    style={{
                      width: `${Math.max(0, Math.min(100, item.value))}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}




function ComfortTrend() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchComfortHistory = async () => {
      try {
        const response = await axios.get(
          "http://127.0.0.1:5000/api/comfort-history"
        );

        setHistory(response.data.data);
      } catch (error) {
        console.error("Comfort history error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchComfortHistory();

    const interval = setInterval(fetchComfortHistory, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="rounded-xl border p-5 sm:p-6"
      style={{
        backgroundColor: "var(--color-card)",
        borderColor: "var(--color-border)",
      }}
    >
      <SectionHeading
        title="Comfort trend"
        subtitle="Historical comfort scores from database readings"
        action={
          <span className="text-[10px] text-[#849188]">
            {loading ? "Loading..." : `${history.length} readings`}
          </span>
        }
      />

      <div className="mt-6 h-[220px] w-full">
        {history.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={history}
              margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
            >
              <defs>
                <linearGradient
                  id="comfortFill"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="#A8D65E"
                    stopOpacity={0.12}
                  />
                  <stop
                    offset="95%"
                    stopColor="#A8D65E"
                    stopOpacity={0.01}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                stroke="#34423A"
                strokeDasharray="3 6"
                vertical={false}
              />

              <XAxis
                dataKey="time"
                tick={{ fill: "#A0ADA4", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                tickMargin={10}
              />

              <YAxis
                domain={[0, 100]}
                tick={{ fill: "#A0ADA4", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                tickMargin={8}
                width={32}
              />

              <Tooltip
                contentStyle={{
                  background: "#18201D",
                  border: "1px solid #3A4A40",
                  borderRadius: "10px",
                  color: "#F1F5F2",
                  fontSize: "11px",
                  padding: "10px 12px",
                }}
                itemStyle={{ color: "#A8D65E" }}
                labelStyle={{
                  color: "#B0BBB3",
                  marginBottom: "4px",
                }}
              />

              <Area
                type="monotone"
                dataKey="score"
                name="Comfort score"
                stroke="#A8D65E"
                strokeWidth={2.5}
                fill="url(#comfortFill)"
                activeDot={{
                  r: 5,
                  fill: "#A8D65E",
                  stroke: "#18201D",
                  strokeWidth: 2,
                }}
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-[#A0ADA4]">
            {loading
              ? "Loading comfort history..."
              : "No historical readings available"}
          </div>
        )}
      </div>
    </section>
  );
}




function EnergyPanel() {
  const [energyData, setEnergyData] = useState([]);
  const [energySummary, setEnergySummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEnergyData = async () => {
      try {
        const response = await axios.get(
          "http://127.0.0.1:5000/api/energy"
        );

        setEnergyData(response.data.data);
        setEnergySummary(response.data);
      } catch (error) {
        console.error("Energy API error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEnergyData();

    const interval = setInterval(fetchEnergyData, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="rounded-xl border p-5 sm:p-6"
      style={{
        backgroundColor: "var(--color-card)",
        borderColor: "var(--color-border)",
      }}
    >
      <SectionHeading
        title="Energy monitoring"
        subtitle="Database readings · simulated values"
        action={
          <Zap size={17} style={{ color: "var(--color-energy)" }} />
        }
      />

      <div className="mt-6 flex items-end gap-2">
        <span className="text-[30px] font-semibold tracking-tight text-[#F1F5F2]">
          {loading
            ? "..."
            : energySummary
              ? energySummary.total_energy.toFixed(3)
              : "—"}
        </span>

        <span className="mb-1 text-[11px] text-[#A0ADA4]">
          Aggregate simulated value
        </span>
      </div>

      <div className="mt-2 flex flex-wrap gap-5 text-[11px] text-[#849188]">
        <span>
          Average:{" "}
          <span className="font-medium text-[#D5DDD9]">
            {energySummary
              ? energySummary.average_energy.toFixed(3)
              : "—"}
          </span>
        </span>

        <span>
          Readings:{" "}
          <span className="font-medium text-[#D5DDD9]">
            {energySummary?.total_readings ?? 0}
          </span>
        </span>
      </div>

      <div className="mt-5 h-[165px] w-full">
        {energyData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={energyData}
              margin={{ top: 8, right: 5, left: -15, bottom: 0 }}
            >
              <CartesianGrid
                stroke="#34423A"
                strokeDasharray="3 6"
                vertical={false}
              />

              <XAxis
                dataKey="time"
                tick={{ fill: "#A0ADA4", fontSize: 9 }}
                axisLine={false}
                tickLine={false}
                tickMargin={8}
              />

              <YAxis hide />

              <Tooltip
                contentStyle={{
                  background: "#18201D",
                  border: "1px solid #3A4A40",
                  borderRadius: "10px",
                  color: "#F1F5F2",
                  fontSize: "11px",
                  padding: "10px 12px",
                }}
                itemStyle={{ color: "#B084F5" }}
                labelStyle={{
                  color: "#B0BBB3",
                  marginBottom: "4px",
                }}
                formatter={(value) => [
                  `${Number(value).toFixed(3)} (simulated)`,
                  "Energy value",
                ]}
              />

              <Bar
                dataKey="energy"
                name="Energy value"
                fill="#B084F5"
                fillOpacity={0.85}
                radius={[5, 5, 0, 0]}
                maxBarSize={38}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-[#A0ADA4]">
            {loading
              ? "Loading energy data..."
              : "No energy readings available"}
          </div>
        )}
      </div>

      <p className="mt-2 text-[10px] leading-5 text-[#849188]">
        Values are simulated and do not represent measured kWh.
        Actual energy monitoring requires a suitable energy sensor or meter.
      </p>
    </section>
  );
}


function RecommendationsPanel() {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const response = await axios.get(
          "http://127.0.0.1:5000/api/recommendations"
        );

        setRecommendations(response.data.data);
      } catch (error) {
        console.error("Recommendations API error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();

    const interval = setInterval(fetchRecommendations, 10000);

    return () => clearInterval(interval);
  }, []);

  const priorityStyles = {
    High: {
      color: "#EF8582",
      background: "#EF646110",
      border: "#EF646130",
    },
    Medium: {
      color: "#F5C66B",
      background: "#F5B94210",
      border: "#F5B94230",
    },
    Low: {
      color: "#A8D65E",
      background: "#A8D65E10",
      border: "#A8D65E30",
    },
  };

  const highPriorityCount = recommendations.filter(
    (item) => item.priority === "High"
  ).length;

  return (
    <section
      className="rounded-xl border p-5 sm:p-6"
      style={{
        backgroundColor: "var(--color-card)",
        borderColor: "var(--color-border)",
      }}
    >
      <SectionHeading
        title="Smart recommendations"
        subtitle="Rule-based classroom optimization insights"
        action={
          <BrainCircuit size={19} style={{ color: "#A8D65E" }} />
        }
      />

      {/* Recommendation summary */}
      <div
        className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4"
        style={{
          backgroundColor: "#1D2722",
          borderColor: "var(--color-border)",
        }}
      >
        <div>
          <p className="text-[11px] text-[#A0AAA2]">
            Active recommendations
          </p>

          <p className="mt-1 text-[25px] font-semibold text-[#F1F5F2]">
            {loading ? "--" : recommendations.length}
          </p>
        </div>

        <div className="text-right">
          <span className="text-[11px] text-[#A0AAA2]">
            High priority
          </span>

          <p className="mt-1 text-[18px] font-semibold text-[#EF8582]">
            {loading ? "--" : highPriorityCount}
          </p>
        </div>
      </div>

      {/* Recommendation list */}
      <div className="mt-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-[12px] font-semibold text-[#F1F5F2]">
            Suggested actions
          </h3>

          {!loading && (
            <span className="text-[10px] text-[#849188]">
              Based on current readings
            </span>
          )}
        </div>

        <div className="space-y-3">
          {loading ? (
            <div
              className="rounded-lg border p-5 text-sm text-[#A0AAA2]"
              style={{
                backgroundColor: "#1D2722",
                borderColor: "var(--color-border)",
              }}
            >
              Analysing classroom conditions...
            </div>
          ) : recommendations.length > 0 ? (
            recommendations.map((item, index) => {
              const style =
                priorityStyles[item.priority] || priorityStyles.Low;

              return (
                <div
                  key={`${item.category}-${index}`}
                  className="rounded-lg border p-4 transition-colors duration-200"
                  style={{
                    backgroundColor: "#1D2722",
                    borderColor: "var(--color-border)",
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <div
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                        style={{
                          backgroundColor: style.background,
                        }}
                      >
                        <BrainCircuit
                          size={15}
                          style={{ color: style.color }}
                        />
                      </div>

                      <span className="text-[13px] font-semibold text-[#F1F5F2]">
                        {item.category}
                      </span>
                    </div>

                    <span
                      className="rounded-md border px-2.5 py-1 text-[10px] font-semibold"
                      style={{
                        color: style.color,
                        backgroundColor: style.background,
                        borderColor: style.border,
                      }}
                    >
                      {item.priority} priority
                    </span>
                  </div>

                  <p className="mt-3 pl-0.5 text-[12px] leading-6 text-[#B0BBB3]">
                    {item.message}
                  </p>
                </div>
              );
            })
          ) : (
            <div
              className="rounded-lg border p-6 text-center"
              style={{
                backgroundColor: "#1D2722",
                borderColor: "var(--color-border)",
              }}
            >
              <span className="text-sm font-medium text-[#A8D65E]">
                No recommendations available
              </span>
              <p className="mt-2 text-[11px] text-[#849188]">
                No suggestions were returned for the current readings.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Information note */}
      <div className="mt-5 border-t pt-4" style={{ borderColor: "var(--color-border)" }}>
        <p className="text-[10px] leading-5 text-[#849188]">
          <span className="font-semibold text-[#A8D65E]">
            Recommendation engine:{" "}
          </span>
          Suggestions are generated using configured sensor thresholds.
          They are advisory and do not automatically control classroom
          equipment.
        </p>
      </div>
    </section>
  );
}



function OccupancyPanel() {
  const [occupancyData, setOccupancyData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOccupancy = async () => {
      try {
        const response = await axios.get(
          "http://127.0.0.1:5000/api/occupancy"
        );

        setOccupancyData(response.data.data);
      } catch (error) {
        console.error("Occupancy API error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOccupancy();

    const interval = setInterval(fetchOccupancy, 10000);

    return () => clearInterval(interval);
  }, []);

  const history = occupancyData?.history ?? [];
  const percentage = Number(occupancyData?.occupancy_percentage ?? 0);

  const stats = [
    {
      label: "Historical sampled occupancy",
      value: `${percentage.toFixed(1)}%`,
      description: "Occupied readings proportion",
      color: "#6EA8FE",
    },
    {
      label: "Total readings",
      value: occupancyData?.total_readings ?? 0,
      description: "Samples analysed",
      color: "#A8D65E",
    },
    {
      label: "Occupied readings",
      value: occupancyData?.occupied_readings ?? 0,
      description: "Samples marked occupied",
      color: "#56B4E9",
    },
    {
      label: "Unoccupied readings",
      value: occupancyData?.unoccupied_readings ?? 0,
      description: "Samples marked unoccupied",
      color: "#B084F5",
    },
  ];

  return (
    <section
      className="rounded-xl border p-5 sm:p-6"
      style={{
        backgroundColor: "var(--color-card)",
        borderColor: "var(--color-border)",
      }}
    >
      <SectionHeading
        title="Occupancy analytics"
        subtitle="Classroom presence and historical sampling analysis"
        action={
          <Users size={19} style={{ color: "#6EA8FE" }} />
        }
      />

      {loading ? (
        <div className="mt-8 flex items-center gap-3 text-sm text-[#A0AAA2]">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#6EA8FE]" />
          Loading occupancy data...
        </div>
      ) : occupancyData ? (
        <>
          {/* Summary statistics */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border p-4 transition-colors"
                style={{
                  backgroundColor: "#1D2722",
                  borderColor: "var(--color-border)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-medium leading-5 text-[#B0BBB3]">
                    {stat.label}
                  </p>

                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: stat.color }}
                  />
                </div>

                <p
                  className="mt-4 text-[27px] font-semibold tracking-tight"
                  style={{ color: stat.color }}
                >
                  {stat.value}
                </p>

                <p className="mt-1 text-[10px] text-[#849188]">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>

          {/* Occupancy distribution */}
          <div
            className="mt-5 rounded-xl border p-4 sm:p-5"
            style={{
              backgroundColor: "#1D2722",
              borderColor: "var(--color-border)",
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-[13px] font-semibold text-[#F1F5F2]">
                  Occupancy distribution
                </h3>
                <p className="mt-1 text-[11px] text-[#849188]">
                  Proportion of historical sampled readings
                </p>
              </div>

              <span className="rounded-md border border-[#6EA8FE]/20 bg-[#6EA8FE]/10 px-2.5 py-1 text-[10px] font-medium text-[#8DBBFF]">
                Historical data
              </span>
            </div>

            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between text-[11px]">
                <span className="text-[#A0AAA2]">Occupied</span>
                <span className="font-semibold text-[#8DBBFF]">
                  {percentage.toFixed(1)}%
                </span>
              </div>

              <div className="h-2.5 overflow-hidden rounded-full bg-[#303B35]">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.min(100, Math.max(0, percentage))}%`,
                    backgroundColor: "#6EA8FE",
                  }}
                />
              </div>

              <div className="mt-3 flex items-center justify-between text-[10px] text-[#849188]">
                <span>
                  Occupied: {occupancyData.occupied_readings}
                </span>
                <span>
                  Unoccupied: {occupancyData.unoccupied_readings}
                </span>
              </div>
            </div>
          </div>

          {/* Historical occupancy chart */}
          <div className="mt-6">
            <div className="mb-4">
              <h3 className="text-[13px] font-semibold text-[#F1F5F2]">
                Occupancy history
              </h3>
              <p className="mt-1 text-[11px] text-[#849188]">
                Changes in recorded classroom presence
              </p>
            </div>

            <div className="h-[210px] w-full">
              {history.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={history}
                    margin={{ top: 8, right: 8, left: 4, bottom: 0 }}
                  >
                    <CartesianGrid
                      stroke="#34423A"
                      strokeDasharray="3 5"
                      vertical={false}
                    />

                    <XAxis
                      dataKey="time"
                      tick={{ fill: "#A0AAA2", fontSize: 10 }}
                      axisLine={false}
                      tickLine={false}
                      minTickGap={25}
                    />

                    <YAxis
                      domain={[-0.05, 1.05]}
                      ticks={[0, 1]}
                      tickFormatter={(value) =>
                        value === 1 ? "Occupied" : "Empty"
                      }
                      tick={{ fill: "#A0AAA2", fontSize: 10 }}
                      axisLine={false}
                      tickLine={false}
                      width={65}
                    />

                    <Tooltip
                      contentStyle={{
                        background: "#18201D",
                        border: "1px solid #34423A",
                        borderRadius: "8px",
                        color: "#F1F5F2",
                        fontSize: "11px",
                      }}
                      labelStyle={{ color: "#A0AAA2" }}
                      formatter={(value) => [
                        value === 1 ? "Occupied" : "Unoccupied",
                        "Recorded status",
                      ]}
                    />

                    <Area
                      type="stepAfter"
                      dataKey="occupancy"
                      stroke="#6EA8FE"
                      fill="#6EA8FE"
                      fillOpacity={0.10}
                      strokeWidth={2.5}
                      activeDot={{
                        r: 4,
                        fill: "#6EA8FE",
                        stroke: "#18201D",
                        strokeWidth: 2,
                      }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-[#849188]">
                  No occupancy history available
                </div>
              )}
            </div>
          </div>

          <div
            className="mt-5 rounded-lg border px-4 py-3"
            style={{
              backgroundColor: "#6EA8FE08",
              borderColor: "#6EA8FE20",
            }}
          >
            <p className="text-[10px] leading-5 text-[#A0AAA2]">
              <span className="font-semibold text-[#8DBBFF]">
                Data note:{" "}
              </span>
              Occupancy percentage represents the proportion of sampled
              readings marked occupied. It does not indicate the actual
              number of students or total classroom attendance time.
            </p>
          </div>
        </>
      ) : (
        <div className="mt-6 rounded-lg border border-[#EF6461]/20 bg-[#EF6461]/5 p-4">
          <p className="text-sm font-medium text-[#EF8582]">
            Unable to load occupancy data.
          </p>
          <p className="mt-1 text-xs text-[#A0AAA2]">
            Check whether the Flask backend is running.
          </p>
        </div>
      )}
    </section>
  );
}




function EnvironmentalAnalyticsPanel() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await axios.get(
          "http://127.0.0.1:5000/api/environmental-analytics"
        );
        setAnalytics(response.data.data);
      } catch (error) {
        console.error("Environmental analytics error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
    const interval = setInterval(fetchAnalytics, 10000);

    return () => clearInterval(interval);
  }, []);

  const averages = analytics?.averages ?? {};
  const history = analytics?.history ?? [];

  const charts = [
    {
      title: "Temperature",
      key: "temperature",
      unit: "°C",
      color: "#F5B942",
    },
    {
      title: "Humidity",
      key: "humidity",
      unit: "%",
      color: "#56B4E9",
    },
    {
      title: "Light intensity",
      key: "light_intensity",
      unit: "raw units",
      color: "#F4D35E",
    },
    {
      title: "Noise level",
      key: "noise_level",
      unit: "raw units",
      color: "#B084F5",
    },
  ];

  return (
    <section
      className="rounded-xl border p-5 sm:p-6"
      style={{
        backgroundColor: "var(--color-card)",
        borderColor: "var(--color-border)",
      }}
    >
      <SectionHeading
        title="Environmental analytics"
        subtitle="Historical sensor trends and average readings"
        action={
          <Activity size={18} style={{ color: "var(--color-primary)" }} />
        }
      />

      {loading ? (
        <p className="mt-6 text-sm text-[#A0ADA4]">
          Loading environmental analytics...
        </p>
      ) : analytics ? (
        <>
          <div className="mt-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
            {charts.map((chart) => (
              <div
                key={chart.key}
                className="rounded-lg border p-4"
                style={{
                  backgroundColor: "var(--color-card-secondary)",
                  borderColor: "var(--color-border)",
                }}
              >
                <p className="text-[11px] text-[#A0ADA4]">
                  Average {chart.title}
                </p>

                <p
                  className="mt-2 text-xl font-semibold"
                  style={{ color: chart.color }}
                >
                  {averages[chart.key] != null
                    ? Number(averages[chart.key]).toFixed(1)
                    : "--"}
                </p>

                <p className="mt-1 text-[10px] text-[#849188]">
                  {chart.unit}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7 grid grid-cols-1 gap-7 xl:grid-cols-2">
            {charts.map((chart) => (
              <div key={chart.key}>
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: chart.color }}
                    />
                    <h4 className="text-xs font-medium text-[#D5DDD9]">
                      {chart.title} trend
                    </h4>
                  </div>

                  <span className="text-[10px] text-[#849188]">
                    {history.length} readings
                  </span>
                </div>

                <div className="h-[180px] w-full">
                  {history.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={history}
                        margin={{
                          top: 8,
                          right: 8,
                          left: -15,
                          bottom: 0,
                        }}
                      >
                        <defs>
                          <linearGradient
                            id={`environment-${chart.key}`}
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="0%"
                              stopColor={chart.color}
                              stopOpacity={0.12}
                            />
                            <stop
                              offset="95%"
                              stopColor={chart.color}
                              stopOpacity={0.01}
                            />
                          </linearGradient>
                        </defs>

                        <CartesianGrid
                          stroke="#34423A"
                          strokeDasharray="3 6"
                          vertical={false}
                        />

                        <XAxis
                          dataKey="time"
                          tick={{ fill: "#A0ADA4", fontSize: 9 }}
                          axisLine={false}
                          tickLine={false}
                          tickMargin={8}
                          minTickGap={25}
                        />

                        <YAxis
                          tick={{ fill: "#A0ADA4", fontSize: 9 }}
                          axisLine={false}
                          tickLine={false}
                          tickMargin={8}
                          width={38}
                        />

                        <Tooltip
                          contentStyle={{
                            background: "#18201D",
                            border: "1px solid #3A4A40",
                            borderRadius: "10px",
                            color: "#F1F5F2",
                            fontSize: "11px",
                            padding: "10px 12px",
                          }}
                          itemStyle={{ color: chart.color }}
                          labelStyle={{
                            color: "#B0BBB3",
                            marginBottom: "4px",
                          }}
                          formatter={(value) => [
                            `${Number(value).toFixed(2)} ${chart.unit}`,
                            chart.title,
                          ]}
                        />

                        <Area
                          type="monotone"
                          dataKey={chart.key}
                          name={chart.title}
                          stroke={chart.color}
                          strokeWidth={2.5}
                          fill={`url(#environment-${chart.key})`}
                          activeDot={{
                            r: 4,
                            fill: chart.color,
                            stroke: "#18201D",
                            strokeWidth: 2,
                          }}
                          dot={false}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  ) : (
                    <p className="flex h-full items-center justify-center text-xs text-[#A0ADA4]">
                      No readings available
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 text-[10px] leading-5 text-[#849188]">
            Analytics are based on simulated database readings.
            Light and noise values are raw sensor readings, not calibrated
            lux or decibel measurements.
          </p>
        </>
      ) : (
        <p className="mt-6 text-sm text-[#A0ADA4]">
          Unable to load environmental analytics.
        </p>
      )}
    </section>
  );
}




function AlertsPanel() {
  const [alertData, setAlertData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const response = await axios.get(
          "http://127.0.0.1:5000/api/alerts"
        );

        setAlertData(response.data.data);
      } catch (error) {
        console.error("Alerts API error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAlerts();

    const interval = setInterval(fetchAlerts, 10000);

    return () => clearInterval(interval);
  }, []);

  const alerts = alertData?.alerts ?? [];

  const priorityStyles = {
    High: {
      color: "#EF8582",
      background: "#EF646110",
      border: "#EF646135",
      icon: AlertTriangle,
    },
    Medium: {
      color: "#F5C66B",
      background: "#F5B94210",
      border: "#F5B94235",
      icon: AlertCircle,
    },
    Low: {
      color: "#8DBBFF",
      background: "#6EA8FE10",
      border: "#6EA8FE35",
      icon: Info,
    },
  };

  const highCount = alerts.filter(
    (alert) => alert.priority === "High"
  ).length;

  const mediumCount = alerts.filter(
    (alert) => alert.priority === "Medium"
  ).length;

  return (
    <section
      className="rounded-xl border p-5 sm:p-6"
      style={{
        backgroundColor: "var(--color-card)",
        borderColor: "var(--color-border)",
      }}
    >
      <SectionHeading
        title="Alerts & notifications"
        subtitle="Environmental conditions requiring attention"
        action={<Bell size={19} style={{ color: "#A8D65E" }} />}
      />

      {loading ? (
        <div className="mt-8 flex items-center gap-3 text-sm text-[#A0AAA2]">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#A8D65E]" />
          Loading alerts...
        </div>
      ) : alertData ? (
        <>
          {/* Alert summary */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div
              className="rounded-lg border p-4"
              style={{
                backgroundColor: "#1D2722",
                borderColor: "var(--color-border)",
              }}
            >
              <p className="text-[11px] text-[#A0AAA2]">
                Total alerts
              </p>
              <p className="mt-2 text-[26px] font-semibold text-[#F1F5F2]">
                {alertData.alert_count ?? alerts.length}
              </p>
            </div>

            <div
              className="rounded-lg border p-4"
              style={{
                backgroundColor: "#EF646108",
                borderColor: "#EF646125",
              }}
            >
              <p className="text-[11px] text-[#A0AAA2]">
                High priority
              </p>
              <p className="mt-2 text-[26px] font-semibold text-[#EF8582]">
                {highCount}
              </p>
            </div>

            <div
              className="rounded-lg border p-4"
              style={{
                backgroundColor: "#F5B94208",
                borderColor: "#F5B94225",
              }}
            >
              <p className="text-[11px] text-[#A0AAA2]">
                Medium priority
              </p>
              <p className="mt-2 text-[26px] font-semibold text-[#F5C66B]">
                {mediumCount}
              </p>
            </div>
          </div>

          {/* Alert list */}
          <div className="mt-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="text-[12px] font-semibold text-[#F1F5F2]">
                Recent alerts
              </h3>

              <span className="text-[10px] text-[#849188]">
                Latest API response
              </span>
            </div>

            {alerts.length > 0 ? (
              <div className="space-y-3">
                {alerts.map((alert, index) => {
                  const style =
                    priorityStyles[alert.priority] ??
                    priorityStyles.Low;

                  const AlertIcon = style.icon;

                  return (
                    <div
                      key={`${alert.reading_id}-${alert.category}-${index}`}
                      className="rounded-lg border p-4"
                      style={{
                        backgroundColor: "#1D2722",
                        borderColor: "var(--color-border)",
                      }}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                          style={{
                            backgroundColor: style.background,
                            border: `1px solid ${style.border}`,
                          }}
                        >
                          <AlertIcon
                            size={17}
                            style={{ color: style.color }}
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-[13px] font-semibold text-[#F1F5F2]">
                              {alert.category}
                            </p>

                            <span
                              className="rounded-md border px-2.5 py-1 text-[10px] font-semibold"
                              style={{
                                color: style.color,
                                backgroundColor: style.background,
                                borderColor: style.border,
                              }}
                            >
                              {alert.priority} priority
                            </span>
                          </div>

                          <p className="mt-2 text-[12px] leading-6 text-[#B0BBB3]">
                            {alert.message}
                          </p>

                          <p className="mt-3 text-[10px] text-[#849188]">
                            {alert.timestamp
                              ? new Date(
                                  alert.timestamp
                                ).toLocaleString()
                              : "Time unavailable"}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div
                className="rounded-lg border px-4 py-8 text-center"
                style={{
                  backgroundColor: "#1D2722",
                  borderColor: "var(--color-border)",
                }}
              >
                <Bell
                  size={23}
                  className="mx-auto"
                  style={{ color: "#6FCF97" }}
                />

                <p className="mt-3 text-[13px] font-semibold text-[#F1F5F2]">
                  No active alerts
                </p>

                <p className="mt-2 text-[11px] leading-5 text-[#A0AAA2]">
                  Current readings are within the configured alert
                  thresholds.
                </p>
              </div>
            )}
          </div>

          {/* Information note */}
          <div className="mt-5 border-t pt-4" style={{ borderColor: "var(--color-border)" }}>
            <p className="text-[10px] leading-5 text-[#849188]">
              Alerts are generated when sensor readings cross
              configured thresholds. They indicate conditions
              requiring attention and do not represent confirmed
              equipment failures.
            </p>
          </div>
        </>
      ) : (
        <div className="mt-6 rounded-lg border border-[#EF6461]/20 bg-[#EF6461]/5 p-4">
          <p className="text-sm font-medium text-[#EF8582]">
            Unable to load alerts.
          </p>
          <p className="mt-1 text-xs text-[#A0AAA2]">
            Check whether the Flask backend is running.
          </p>
        </div>
      )}
    </section>
  );
}




function InsightsPanel({ anomalyData }) {
  const anomalyCount = anomalyData?.anomaly_count ?? 0;
  const totalReadings = anomalyData?.total_readings ?? 0;

  const percentage =
    totalReadings > 0
      ? (anomalyCount / totalReadings) * 100
      : 0;

  const isLoaded = anomalyData !== null;

  const hasAnomalies = anomalyCount > 0;

  return (
    <section
      className="rounded-xl border p-5 sm:p-6"
      style={{
        backgroundColor: "var(--color-card)",
        borderColor: "var(--color-border)",
      }}
    >
      <SectionHeading
        title="AI monitoring"
        subtitle="Unusual pattern detection and model insights"
        action={
          <BrainCircuit size={19} style={{ color: "#B084F5" }} />
        }
      />

      {/* Detection summary */}
      <div
        className="mt-6 rounded-xl border p-5"
        style={{
          backgroundColor: "#211F2A",
          borderColor: "#B084F530",
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: isLoaded
                  ? hasAnomalies
                    ? "#F5B942"
                    : "#6FCF97"
                  : "#849188",
              }}
            />

            <span className="text-[11px] font-medium text-[#C2B5D8]">
              {isLoaded
                ? hasAnomalies
                  ? "Unusual patterns detected"
                  : "No unusual patterns detected"
                : "Loading detection results..."}
            </span>
          </div>

          <span className="rounded-md border border-[#B084F5]/20 bg-[#B084F5]/10 px-2.5 py-1 text-[10px] font-medium text-[#C5A8F5]">
            Isolation Forest
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span className="text-[38px] font-semibold tracking-tight text-[#F1F5F2]">
              {isLoaded ? anomalyCount : "--"}
            </span>

            <span className="text-[12px] text-[#A0AAA2]">
              / {isLoaded ? totalReadings : "--"} readings
            </span>
          </div>

          <div className="text-right">
            <p className="text-[19px] font-semibold text-[#C5A8F5]">
              {isLoaded ? `${percentage.toFixed(1)}%` : "--"}
            </p>
            <p className="text-[10px] text-[#849188]">
              Unusual readings
            </p>
          </div>
        </div>

        <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#393442]">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${Math.min(100, Math.max(0, percentage))}%`,
              backgroundColor: "#B084F5",
            }}
          />
        </div>

        <div className="mt-3 flex items-center justify-between text-[10px] text-[#A0AAA2]">
          <span>Normal readings</span>
          <span>{isLoaded ? totalReadings - anomalyCount : "--"}</span>
        </div>
      </div>

      {/* Model information */}
      <div className="mt-5">
        <h3 className="mb-3 text-[12px] font-semibold text-[#F1F5F2]">
          Model information
        </h3>

        <div
          className="divide-y rounded-lg border px-4"
          style={{
            backgroundColor: "#1D2722",
            borderColor: "var(--color-border)",
          }}
        >
          <div className="flex items-center justify-between gap-3 py-3">
            <span className="text-[11px] text-[#A0AAA2]">
              Detection algorithm
            </span>
            <span className="text-[11px] font-medium text-[#C5A8F5]">
              Isolation Forest
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 py-3">
            <span className="text-[11px] text-[#A0AAA2]">
              Model status
            </span>
            <span
              className="text-[11px] font-medium"
              style={{
                color: isLoaded ? "#6FCF97" : "#F5B942",
              }}
            >
              {isLoaded ? "Results available" : "Loading"}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 py-3">
            <span className="text-[11px] text-[#A0AAA2]">
              Dataset size
            </span>
            <span className="text-[11px] font-medium text-[#F1F5F2]">
              {isLoaded ? `${totalReadings} samples` : "--"}
            </span>
          </div>
        </div>
      </div>

      {/* Explanation */}
      <div
        className="mt-5 rounded-lg border px-4 py-3"
        style={{
          backgroundColor: "#B084F508",
          borderColor: "#B084F520",
        }}
      >
        <div className="flex items-center gap-2">
          <BrainCircuit size={14} style={{ color: "#B084F5" }} />
          <p className="text-[11px] font-semibold text-[#C5A8F5]">
            How the AI works
          </p>
        </div>

        <p className="mt-2 text-[10px] leading-5 text-[#A0AAA2]">
          Isolation Forest identifies readings that differ from
          typical patterns in the dataset. These are flagged for
          further investigation and do not automatically indicate
          equipment faults or energy waste.
        </p>
      </div>
    </section>
  );
}



function AnomalyDetails({ anomalyData }) {
  const anomalies = anomalyData?.anomalies ?? [];

  const formatValue = (value, digits = 1) => {
    const number = Number(value);
    return Number.isFinite(number) ? number.toFixed(digits) : "--";
  };

  return (
    <section className="rounded-xl border border-[#2A3933] bg-[#18201D] p-5 sm:p-6">
      <SectionHeading
        title="Anomaly details"
        subtitle="Unusual environmental patterns identified by Isolation Forest"
        action={
          <span className="rounded-md border border-[#F5B942]/20 bg-[#F5B942]/10 px-3 py-1.5 text-[10px] font-medium text-[#F5B942]">
            {anomalies.length} detected
          </span>
        }
      />

      {!anomalyData ? (
        <div className="mt-6 rounded-lg border border-[#2A3933] bg-[#1D2722] p-5 text-sm text-[#849188]">
          Loading anomaly records...
        </div>
      ) : anomalies.length === 0 ? (
        <div className="mt-6 rounded-lg border border-[#2A3933] bg-[#1D2722] p-5">
          <p className="text-sm font-medium text-[#6FCF97]">
            No anomalies detected
          </p>
          <p className="mt-1 text-xs text-[#849188]">
            No unusual patterns were identified in the analysed dataset.
          </p>
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          {anomalies.map((item, index) => (
            <div
              key={item.id ?? index}
              className="rounded-lg border border-[#2A3933] bg-[#1D2722] p-4 transition-colors hover:border-[#F5B942]/30"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#849188]">
                    Reading #{item.id ?? index + 1}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#F1F5F2]">
                    Unusual pattern detected
                  </p>
                </div>

                <span className="rounded-md bg-[#F5B942]/10 px-2.5 py-1 text-[10px] font-medium text-[#F5B942]">
                  Anomaly
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3">
                <div>
                  <p className="text-[10px] text-[#849188]">Temperature</p>
                  <p className="mt-1 text-sm font-medium text-[#F5B942]">
                    {formatValue(item.temperature)} °C
                  </p>
                </div>

                <div>
                  <p className="text-[10px] text-[#849188]">Humidity</p>
                  <p className="mt-1 text-sm font-medium text-[#56B4E9]">
                    {formatValue(item.humidity)}%
                  </p>
                </div>

                <div>
                  <p className="text-[10px] text-[#849188]">Light (raw)</p>
                  <p className="mt-1 text-sm font-medium text-[#F4D35E]">
                    {formatValue(item.light_intensity, 0)}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] text-[#849188]">Noise (raw)</p>
                  <p className="mt-1 text-sm text-[#B084F5]">
                    {formatValue(item.noise_level)}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] text-[#849188]">Presence</p>
                  <p className="mt-1 text-sm text-[#F1F5F2]">
                    {Number(item.occupancy) === 1 ? "Occupied" : "Unoccupied"}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] text-[#849188]">Energy (simulated)</p>
                  <p className="mt-1 text-sm text-[#F1F5F2]">
                    {formatValue(item.energy_consumption, 2)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="mt-5 border-t border-[#2A3933] pt-4 text-[10px] leading-5 text-[#849188]">
        Isolation Forest identifies unusual combinations of environmental
        readings. An anomaly is not necessarily a fault. Light and noise
        values are uncalibrated sensor readings; energy values are simulated.
      </p>
    </section>
  );
}




function RecentReadings() {
  const getStatusStyle = (status) => {
    if (status === "Comfortable") {
      return "bg-[#6FCF97]/10 text-[#6FCF97]";
    }
    if (status === "Moderate") {
      return "bg-[#F4D35E]/10 text-[#F4D35E]";
    }
    return "bg-[#EF6461]/10 text-[#EF6461]";
  };

  return (
    <section className="rounded-xl border border-[#2A3933] bg-[#18201D] p-5 sm:p-6">
      <SectionHeading
        title="Recent readings"
        subtitle="Latest illustrative sensor samples"
        action={
          <span className="rounded-md border border-[#2A3933] bg-[#1D2722] px-2.5 py-1.5 text-[10px] text-[#B0BBB3]">
            {recentReadings.length} records
          </span>
        }
      />

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[560px] text-left">
          <thead>
            <tr className="border-b border-[#2A3933] text-[10px] uppercase tracking-wider text-[#849188]">
              <th className="pb-3 pr-4 font-medium">Reading</th>
              <th className="pb-3 pr-4 font-medium">Temperature</th>
              <th className="pb-3 pr-4 font-medium">Humidity</th>
              <th className="pb-3 pr-4 font-medium">Light (raw)</th>
              <th className="pb-3 font-medium">Status</th>
            </tr>
          </thead>

          <tbody>
            {recentReadings.map((reading, index) => (
              <tr
                key={reading.time}
                className="border-b border-[#2A3933]/60 text-xs text-[#B0BBB3] transition-colors hover:bg-[#1D2722]/60"
              >
                <td className="py-4 pr-4 text-[#849188]">
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        index === 0 ? "bg-[#A8D65E]" : "bg-[#849188]"
                      }`}
                    />
                    {reading.time}
                  </div>
                </td>

                <td className="py-4 pr-4 font-medium text-[#F5B942]">
                  {reading.temperature}
                </td>

                <td className="py-4 pr-4 font-medium text-[#56B4E9]">
                  {reading.humidity}
                </td>

                <td className="py-4 pr-4 text-[#F4D35E]">
                  {reading.light}
                </td>

                <td className="py-4">
                  <span
                    className={`inline-flex rounded-md px-2.5 py-1 text-[10px] font-medium ${getStatusStyle(
                      reading.status
                    )}`}
                  >
                    {reading.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-[10px] leading-relaxed text-[#849188]">
        These are illustrative sample records. Light readings are raw sensor
        values and are not calibrated lux measurements.
      </p>
    </section>
  );
}


function App() {
  const [readings, setReadings] = useState([]);
  const [comfortScore, setComfortScore] = useState(null);
  const [apiStatus, setApiStatus] = useState("Connecting");
  const [anomalyData, setAnomalyData] = useState(null);
  const [activePage, setActivePage] = useState("Overview");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [readingsResponse, comfortResponse, anomalyResponse] =
          await Promise.all([
            axios.get("http://127.0.0.1:5000/api/readings"),
            axios.get("http://127.0.0.1:5000/api/comfort"),
            axios.get("http://127.0.0.1:5000/api/anomalies"),
          ]);

        setReadings(readingsResponse.data.data);
        setComfortScore(comfortResponse.data.data);
        setAnomalyData(anomalyResponse.data.data);
        setApiStatus("Connected");
      } catch (error) {
        console.error("Dashboard API error:", error);
        setApiStatus("Disconnected");
      }
    };

    fetchDashboardData();

    const interval = setInterval(fetchDashboardData, 10000);

    return () => clearInterval(interval);
  }, []);

  const latest = readings[0];

  const liveMetrics = latest
    ? [
        { ...metrics[0], value: Number(latest.temperature).toFixed(1) },
        { ...metrics[1], value: Number(latest.humidity).toFixed(0) },
        { ...metrics[2], value: Number(latest.light_intensity).toFixed(0) },
        { ...metrics[3], value: latest.occupancy ? "1" : "0" },
      ]
    : metrics;

  const pageDescriptions = {
    Overview: {
      title: "Classroom overview",
      subtitle: "Comfort and energy optimization dashboard",
    },
    Environment: {
      title: "Environmental analytics",
      subtitle: "Monitor classroom temperature, humidity, lighting and noise",
    },
    "Energy monitoring": {
      title: "Energy monitoring",
      subtitle: "Review energy readings and optimization recommendations",
    },
    Occupancy: {
      title: "Occupancy analytics",
      subtitle: "Monitor classroom presence patterns",
    },
    "AI insights": {
      title: "AI insights",
      subtitle: "Anomaly detection, recommendations and classroom alerts",
    },
  };

  const currentPage = pageDescriptions[activePage];

  return (
    <div className="flex min-h-screen bg-[#101410] text-[#F1F3ED]">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="min-w-0 flex-1 px-5 py-6 sm:px-8 lg:px-10 lg:py-9">
        <header className="mb-9 flex flex-wrap items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            
            <div className="lg:hidden">
  <button
    type="button"
    onClick={() => window.dispatchEvent(new Event("open-mobile-menu"))}
    className="rounded-lg p-2 text-[#AAB3A5]"
    aria-label="Open navigation"
  >
    <Menu size={21} />
  </button>
</div>

            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#899286]">
                WORKSPACE / {activePage.toUpperCase()}
              </p>

              <h2 className="mt-2 text-[25px] font-semibold tracking-tight text-white">
                {currentPage.title}
              </h2>

              <p className="mt-1 text-[12px] text-[#899286]">
                {currentPage.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-lg border border-white/[0.07] bg-[#171C17] px-3 py-2 sm:flex">
              <span
                className={`h-2 w-2 rounded-full ${
                  apiStatus === "Connected"
                    ? "bg-[#B7D7A0]"
                    : apiStatus === "Connecting"
                      ? "bg-[#D5B56B]"
                      : "bg-red-400"
                }`}
              />

              <span className="text-[10px] text-[#B9C0B5]">
                {apiStatus === "Connected"
                  ? "Database connected"
                  : apiStatus === "Connecting"
                    ? "Connecting..."
                    : "API disconnected"}
              </span>
            </div>

            <button
              type="button"
              className="rounded-lg border border-white/[0.07] bg-[#171C17] p-2.5 text-[#AAB3A5]"
            >
              <Bell size={17} />
            </button>

            <div className="flex items-center gap-2 border-l border-white/[0.08] pl-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#B7D7A0]/15 text-[11px] font-semibold text-[#C6DDB6]">
                A
              </div>

              <div className="hidden sm:block">
                <p className="text-[11px] font-medium text-[#E5EAE1]">
                  Administrator
                </p>
                <p className="text-[10px] text-[#788176]">
                  System monitor
                </p>
              </div>

              <ChevronDown size={14} className="text-[#788176]" />
            </div>
          </div>
        </header>

        {activePage === "Overview" && (
          <>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-[13px] font-semibold text-[#E5EAE1]">
                  Environmental parameters
                </h3>
                <p className="mt-1 text-[11px] text-[#788176]">
                  Illustrative prototype readings · Not connected to live sensors
                </p>
              </div>

              <span className="rounded-md border border-[#D5B56B]/15 bg-[#D5B56B]/[0.06] px-3 py-1.5 text-[10px] text-[#D5B56B]">
                REAL TIME DATA
              </span>
            </div>

            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {liveMetrics.map((metric) => (
                <MetricCard key={metric.title} metric={metric} />
              ))}
            </section>

            <section className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-2">
              <ComfortPanel comfortScore={comfortScore} />
              <ComfortTrend />
            </section>

            <section className="mt-5">
              <RecentReadings />
            </section>
          </>
        )}

        {activePage === "Environment" && (
          <EnvironmentalAnalyticsPanel />
        )}

        {activePage === "Energy monitoring" && (
          <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            <EnergyPanel />
            <RecommendationsPanel />
          </section>
        )}

        {activePage === "Occupancy" && (
          <OccupancyPanel />
        )}

        {activePage === "AI insights" && (
          <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            <InsightsPanel anomalyData={anomalyData} />
            <RecommendationsPanel />
            <AlertsPanel />
            <AnomalyDetails anomalyData={anomalyData} />
          </section>
        )}

        <footer className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-5 text-[10px] text-[#687168]">
          <p>Smart Classroom Comfort & Energy Optimization System</p>
          <p>Academic project · Prototype interface</p>
        </footer>
      </main>
    </div>
  );
}


export default App;

