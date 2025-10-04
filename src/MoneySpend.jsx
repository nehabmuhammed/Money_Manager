import { useState } from "react";


function MoneySpend({expense,setExpense}){
       
       const[purpose,setPurpose] = useState([])
       const[newPurpose,setNewPurpose] = useState("")

       const[expenseAmount1,setExpenseAmount] = useState([])
       const[newExpenseAmount,setNewExpenseAmount] = useState("")

       function addExpense(){
              
                     
             
                     setPurpose([...purpose,newPurpose])
                     setNewPurpose("")
                     setExpenseAmount([...expenseAmount1,Number(newExpenseAmount)])
                     setNewExpenseAmount("");

                     let updateExpense = {
                            expensePurpose:newPurpose,
                            expenseAmount:Number(newExpenseAmount)
                     };
                     setExpense([...expense,updateExpense])
              
       }
       function deleteExpense(indextoDelete){
              const deletedExpense = expense.filter((item,index)=>
                     index !== indextoDelete)
              setExpense(deletedExpense);
       }
       
        const totalExpense = expense.reduce((acc, curr) => acc + curr.expenseAmount, 0);
    
       return(
        <>
        <h1>Money Expense</h1>
       <input type="text" 
       value={newPurpose}
       onChange={(e) =>setNewPurpose(e.target.value)}
       placeholder="Purpose" />

       <input type="number" 
       value={newExpenseAmount}
       onChange={(e) =>setNewExpenseAmount(e.target.value)} 
       placeholder="Amount"/>

       <button onClick={addExpense}>Add Expense</button>
       

       <ul>
              {
                     expense.map((item,index) => (
                            <li key={index}>{`Expense Purpose : ${item.expensePurpose} and Amount is ${item.expenseAmount}`}
                            <button onClick={() =>deleteExpense(index)}>❌</button>
                            </li>
                     ))
              }

       </ul>
              <h3>Total Expense:{totalExpense}</h3>
        </>
       );
}
export default MoneySpend