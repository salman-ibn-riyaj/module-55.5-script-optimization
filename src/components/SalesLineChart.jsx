
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", sales: 4000, revenue: 2400 },
  { month: "Feb", sales: 3000, revenue: 1398 },
  { month: "Mar", sales: 6000, revenue: 5800 },
  { month: "Apr", sales: 8000, revenue: 3908 },
  { month: "May", sales: 5000, revenue: 4800 },
  { month: "Jun", sales: 9000, revenue: 3800 },
  { month: "Jul", sales: 7500, revenue: 4300 },
];

export default function SalesLineChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={2} />
        <Line type="monotone" dataKey="revenue" stroke="#34d399" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  );
}