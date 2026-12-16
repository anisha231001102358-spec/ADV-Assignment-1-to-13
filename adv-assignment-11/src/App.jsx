import { useState } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";
import {
  Card, CardContent, Typography, Button,
  TextField, MenuItem
} from "@mui/material";
import "./App.css";

const ordersData = [
  { id: "ORD001", customer: "Rahul Sharma", product: "Laptop", amount: 55000, status: "Delivered", date: "2026-12-10" },
  { id: "ORD002", customer: "Priya Das", product: "Mobile", amount: 25000, status: "Pending", date: "2026-12-11" },
  { id: "ORD003", customer: "Amit Roy", product: "Headphones", amount: 3000, status: "Delivered", date: "2026-12-12" },
  { id: "ORD004", customer: "Sneha Ghosh", product: "Watch", amount: 5000, status: "Cancelled", date: "2026-12-13" },
  { id: "ORD005", customer: "Rohan Das", product: "Tablet", amount: 18000, status: "Pending", date: "2026-12-14" },
  { id: "ORD006", customer: "Ananya Sen", product: "Camera", amount: 42000, status: "Delivered", date: "2026-12-15" }
];

const salesData = [
  { month: "Jan", sales: 40000 },
  { month: "Feb", sales: 55000 },
  { month: "Mar", sales: 48000 },
  { month: "Apr", sales: 70000 },
  { month: "May", sales: 65000 },
  { month: "Jun", sales: 90000 }
];

const statusData = [
  { name: "Delivered", value: 3 },
  { name: "Pending", value: 2 },
  { name: "Cancelled", value: 1 }
];

const COLORS = ["#16a34a", "#f59e0b", "#ef4444"];

function App() {
  const [orders, setOrders] = useState(ordersData);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const totalRevenue = orders
    .filter(order => order.status === "Delivered")
    .reduce((sum, order) => sum + order.amount, 0);

  const customers = new Set(orders.map(order => order.customer)).size;

  const filteredOrders = orders.filter(order => {
    const matchesSearch =
      order.customer.toLowerCase().includes(search.toLowerCase()) ||
      order.id.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || order.status === filter;

    return matchesSearch && matchesFilter;
  });

  const changeStatus = (id, status) => {
    setOrders(old =>
      old.map(order =>
        order.id === id ? { ...order, status } : order
      )
    );
  };

  return (
    <div className="dashboard">
      <header className="topbar">
        <div>
          <h1>Order Management</h1>
          <p>Welcome to your sales dashboard</p>
        </div>
        <span className="admin">Admin Dashboard</span>
      </header>

      <section className="stats">
        <Card className="stat-card">
          <CardContent>
            <Typography color="textSecondary">Total Revenue</Typography>
            <h2>₹{totalRevenue.toLocaleString("en-IN")}</h2>
          </CardContent>
        </Card>

        <Card className="stat-card">
          <CardContent>
            <Typography color="textSecondary">Total Sales</Typography>
            <h2>₹{salesData.reduce((sum, item) => sum + item.sales, 0).toLocaleString("en-IN")}</h2>
          </CardContent>
        </Card>

        <Card className="stat-card">
          <CardContent>
            <Typography color="textSecondary">Total Orders</Typography>
            <h2>{orders.length}</h2>
          </CardContent>
        </Card>

        <Card className="stat-card">
          <CardContent>
            <Typography color="textSecondary">Total Customers</Typography>
            <h2>{customers}</h2>
          </CardContent>
        </Card>
      </section>

      <section className="charts">
        <Card className="chart-card">
          <CardContent>
            <h2>Monthly Sales</h2>
            <div className="chart">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="sales"
                    stroke="#2563eb"
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="chart-card">
          <CardContent>
            <h2>Order Status</h2>
            <div className="chart">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={100}
                    label
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={entry.name} fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="orders-section">
        <h2>Recent Orders</h2>

        <div className="filters">
          <TextField
            label="Search customer or order ID"
            value={search}
            onChange={e => setSearch(e.target.value)}
            size="small"
          />

          <TextField
            select
            label="Filter Status"
            value={filter}
            onChange={e => setFilter(e.target.value)}
            size="small"
          >
            <MenuItem value="All">All Orders</MenuItem>
            <MenuItem value="Delivered">Delivered</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Cancelled">Cancelled</MenuItem>
          </TextField>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
                <th>Update</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map(order => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.customer}</td>
                  <td>{order.product}</td>
                  <td>₹{order.amount.toLocaleString("en-IN")}</td>
                  <td>{order.date}</td>
                  <td>
                    <span className={`status ${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                  </td>
                  <td>
                    <TextField
                      select
                      size="small"
                      value={order.status}
                      onChange={e => changeStatus(order.id, e.target.value)}
                    >
                      <MenuItem value="Delivered">Delivered</MenuItem>
                      <MenuItem value="Pending">Pending</MenuItem>
                      <MenuItem value="Cancelled">Cancelled</MenuItem>
                    </TextField>
                  </td>
                </tr>
              ))}
              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan="7">No orders found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default App;