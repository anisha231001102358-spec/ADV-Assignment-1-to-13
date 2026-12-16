import { useState, useEffect } from "react";
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line
} from "recharts";
import "./App.css";

const COLORS = ["#6366f1", "#14b8a6", "#f59e0b", "#ef4444", "#8b5cf6"];

function App() {
  const [expenses, setExpenses] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("expenses")) || [];
    } catch {
      return [];
    }
  });

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (e) => {
    e.preventDefault();

    if (!title.trim() || !amount || Number(amount) <= 0 || !date) {
      alert("Please enter valid expense details.");
      return;
    }

    const newExpense = {
      id: Date.now(),
      title,
      amount: Number(amount),
      category,
      date
    };

    setExpenses([...expenses, newExpense]);
    setTitle("");
    setAmount("");
    setCategory("Food");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((item) => item.id !== id));
  };

  const currentMonth = new Date().toISOString().slice(0, 7);

  const monthlyExpenses = expenses.filter(
    (item) => item.date.slice(0, 7) === currentMonth
  );

  const monthlyTotal = monthlyExpenses.reduce(
    (sum, item) => sum + item.amount, 0
  );

  const filteredExpenses = expenses.filter((item) =>
    filter === "All" || item.category === filter
  );

  const categoryData = Object.values(
    expenses.reduce((acc, item) => {
      acc[item.category] = acc[item.category] || {
        name: item.category,
        value: 0
      };
      acc[item.category].value += item.amount;
      return acc;
    }, {})
  );

  const monthlyChartData = Object.values(
    expenses.reduce((acc, item) => {
      const month = item.date.slice(0, 7);
      acc[month] = acc[month] || { month, total: 0 };
      acc[month].total += item.amount;
      return acc;
    }, {})
  ).sort((a, b) => a.month.localeCompare(b.month));

  const exportCSV = () => {
    const rows = [
      ["Title", "Amount", "Category", "Date"],
      ...expenses.map((item) => [
        item.title, item.amount, item.category, item.date
      ])
    ];

    const csv = rows.map((row) =>
      row.map((value) =>
        `"${String(value).replace(/"/g, '""')}"`
      ).join(",")
    ).join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "expenses.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="app">
      <header>
        <h1>Expense Tracker</h1>
        <p>Manage your money smartly</p>
      </header>

      <main>
        <section className="summary">
          <div className="summary-card">
            <h3>Total Expenses</h3>
            <h2>₹{expenses.reduce((s, e) => s + e.amount, 0).toFixed(2)}</h2>
          </div>

          <div className="summary-card">
            <h3>This Month</h3>
            <h2>₹{monthlyTotal.toFixed(2)}</h2>
          </div>

          <div className="summary-card">
            <h3>Total Records</h3>
            <h2>{expenses.length}</h2>
          </div>
        </section>

        <section className="form-section">
          <h2>Add New Expense</h2>
          <form onSubmit={addExpense}>
            <input
              type="text"
              placeholder="Expense title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <input
              type="number"
              placeholder="Amount (₹)"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>Food</option>
              <option>Travel</option>
              <option>Shopping</option>
              <option>Bills</option>
              <option>Education</option>
              <option>Other</option>
            </select>

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />

            <button type="submit">Add Expense</button>
          </form>
        </section>

        <section className="list-section">
          <div className="list-heading">
            <h2>Expense History</h2>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="Food">Food</option>
              <option value="Travel">Travel</option>
              <option value="Shopping">Shopping</option>
              <option value="Bills">Bills</option>
              <option value="Education">Education</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {filteredExpenses.length === 0 ? (
            <p className="empty">No expenses found.</p>
          ) : (
            filteredExpenses.map((item) => (
              <div className="expense-item" key={item.id}>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.category} | {item.date}</p>
                </div>
                <strong>₹{item.amount.toFixed(2)}</strong>
                <button
                  className="delete-btn"
                  onClick={() => deleteExpense(item.id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}

          <button className="export-btn" onClick={exportCSV}>
            Export CSV
          </button>
        </section>

        <section className="charts">
          <h2>Expense Analytics</h2>

          <div className="chart-card">
            <h3>Category-wise Expenses (Pie Chart)</h3>
            {categoryData.length === 0 ? <p>No chart data yet.</p> : (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={categoryData} dataKey="value" nameKey="name"
                    cx="50%" cy="50%" outerRadius={100} label>
                    {categoryData.map((entry, index) => (
                      <Cell key={entry.name}
                        fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>

          <div className="chart-card">
            <h3>Monthly Expenses (Bar Chart)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="total" fill="#6366f1" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card">
            <h3>Monthly Trend (Line Chart)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="total"
                  stroke="#14b8a6" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;