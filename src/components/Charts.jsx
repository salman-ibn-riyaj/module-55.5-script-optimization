// charts.jsx

import {
  
  BarChart, Bar,
  AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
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



export function SalesBarChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="sales" fill="#6366f1" radius={[4, 4, 0, 0]} />
        <Bar dataKey="revenue" fill="#34d399" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function SalesAreaChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Area type="monotone" dataKey="sales" stroke="#6366f1" fill="#6366f133" strokeWidth={2} />
        <Area type="monotone" dataKey="revenue" stroke="#34d399" fill="#34d39933" strokeWidth={2} />
      </AreaChart>
    </ResponsiveContainer>
  );
}