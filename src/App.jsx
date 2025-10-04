import React,{useState} from 'react';
import MoneyManager from './MoneyManager'
import MoneySpend from './MoneySpend.jsx'

function App() {
  const[expense,setExpense]  = useState([]);
  const [finalIncome, setFinalIncome] = useState([]);

  const totalExpense = expense.reduce((acc,curr)=> acc + curr.expenseAmount ,0);
  const totalIncome = finalIncome.reduce((acc,curr)=> acc + curr.amount ,0);
  
  const balance = totalIncome - totalExpense;

  return (
    <>
     <MoneyManager finalIncome={finalIncome} setFinalIncome={setFinalIncome}/>
     <MoneySpend expense={expense} setExpense={setExpense}/>
     <span>Balance:{balance}</span>
    </>
  )
}

export default App
