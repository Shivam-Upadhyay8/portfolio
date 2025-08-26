import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Divider,
  Chip,
} from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { MapPin, ShoppingCart, Wallet } from "lucide-react";

const salesData = [
  { day: "Mon", sales: 1200 },
  { day: "Tue", sales: 1800 },
  { day: "Wed", sales: 1000 },
  { day: "Thu", sales: 2200 },
  { day: "Fri", sales: 1500 },
  { day: "Sat", sales: 1900 },
];

const customerData = [
  { name: "Key Customers", value: 8 },
  { name: "Follow-ups", value: 5 },
  { name: "New Leads", value: 3 },
];

const COLORS = ["#2563eb", "#f97316", "#22c55e"];

const recentOrders = [
  { id: "ORD001", customer: "ABC Stores", amount: "₹12,000", status: "Delivered" },
  { id: "ORD002", customer: "XYZ Mart", amount: "₹8,500", status: "Pending" },
  { id: "ORD003", customer: "Fresh Foods", amount: "₹15,200", status: "Shipped" },
];

const topCustomers = [
  { name: "ABC Stores", sales: "₹1,20,000" },
  { name: "XYZ Mart", sales: "₹95,000" },
  { name: "Fresh Foods", sales: "₹80,000" },
];

const beatPlan = [
  { id: 1, outlet: "ABC Stores", location: "Downtown", status: "Visited" },
  { id: 2, outlet: "XYZ Mart", location: "Market Road", status: "Pending" },
  { id: 3, outlet: "Fresh Foods", location: "Highway", status: "Skipped" },
  { id: 4, outlet: "Metro Supermart", location: "City Center", status: "Pending" },
];

export default function SalesDashboard() {
  return (
    <div style={{ padding: "24px" }}>
      <Typography variant="h4" gutterBottom>
        Salesperson Dashboard
      </Typography> 
      <div style={{ display: "grid", gap: "20px", gridTemplateColumns: "1fr 1fr 1fr" }}>
        <Card>
          <CardHeader title="Visits Planned" avatar={<MapPin color="blue" />} />
          <CardContent>
            <Typography variant="h4" color="primary">12</Typography>
          </CardContent>
        </Card>

        <Card>
          <CardHeader title="Sales Target" avatar={<ShoppingCart color="green" />} />
          <CardContent>
            <Typography variant="h4" style={{ color: "green" }}>₹50,000</Typography>
            <Typography variant="body2" color="text.secondary">Achieved: ₹32,500</Typography>
          </CardContent>
        </Card>

        <Card>
          <CardHeader title="Collections Target" avatar={<Wallet color="orange" />} />
          <CardContent>
            <Typography variant="h4" style={{ color: "orange" }}>₹20,000</Typography>
            <Typography variant="body2" color="text.secondary">Collected: ₹12,000</Typography>
          </CardContent>
        </Card>
      </div>
      <div style={{ display: "grid", gap: "20px", gridTemplateColumns: "1fr 1fr", marginTop: "24px" }}>
        <Card>
          <CardHeader title="Sales vs Target (MTD)" />
          <CardContent style={{ height: 250 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesData}>
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="sales" stroke="#2563eb" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader title="Customer Insights" />
          <CardContent style={{ height: 250 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={customerData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                >
                  {customerData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
      <Card style={{ marginTop: "24px" }}>
        <CardHeader title="Recent Orders" />
        <Divider />
        <CardContent>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Order ID</TableCell>
                <TableCell>Customer</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {recentOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>{order.id}</TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell>{order.amount}</TableCell>
                  <TableCell>{order.status}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Card style={{ marginTop: "24px" }}>
        <CardHeader title="Top Customers" />
        <Divider />
        <CardContent>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Customer</TableCell>
                <TableCell>Sales</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {topCustomers.map((cust, index) => (
                <TableRow key={index}>
                  <TableCell>{cust.name}</TableCell>
                  <TableCell>{cust.sales}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Card style={{ marginTop: "24px" }}>
        <CardHeader title="Today's Beat Plan" />
        <Divider />
        <CardContent>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Outlet</TableCell>
                <TableCell>Location</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {beatPlan.map((stop) => (
                <TableRow key={stop.id}>
                  <TableCell>{stop.outlet}</TableCell>
                  <TableCell>{stop.location}</TableCell>
                  <TableCell>
                    <Chip
                      label={stop.status}
                      color={
                        stop.status === "Visited"
                          ? "success"
                          : stop.status === "Pending"
                          ? "warning"
                          : "error"
                      }
                      size="small"
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Card style={{ marginTop: "24px", padding: "16px" }}>
        <Typography variant="h6" gutterBottom>
          Quick Actions
        </Typography>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <Button variant="contained" color="primary">+ Create Order</Button>
          <Button variant="contained" color="success">+ Add Outlet</Button>
        </div>
      </Card>
    </div>
  );
}
