import { useState, useEffect } from "react";
import "./App.css";
import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./ExpenseList";


const App = () => {

  const [expenses, setExpenses] = useState(() => {
    const saved  = localStorage.getItem("expenses")
    return saved ? JSON.parse(saved) : [];
  });
  const addExpense = (expense) => {
    setExpenses((prev) => [...prev, expense]) 
  }

  useEffect(()  => {
    localStorage.setItem("expenses", JSON.stringify(expenses))
  })

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((item) =>item.id != id))
  }

  const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0)
  return (
    <div>
      <div className="app-container">
        <h1>💰 Expense Tracker</h1>
        <ExpenseForm onAddExpense={addExpense}/>
        <h3 className="total">Total Expense: ₹{totalExpense.toFixed(2)}</h3>
        <ExpenseList expenses={expenses} onDelete={deleteExpense}/>
      </div>
    </div>
  );
};

export default App;
