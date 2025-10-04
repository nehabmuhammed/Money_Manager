import React, { useState } from "react";

function MoneyManager({finalIncome, setFinalIncome}) {
  
  const [purpose, setPurpose] = useState(["food","cloths"]);
  const [NewPurpose, setNewPurpose] = useState("");
  const [income, setIncome] = useState([100, 200]);
  const [newIncome, setNewIncome] = useState("");

  function addIncome() {
    if(purpose === "" && newIncome === ""){
        alert("Enetr the value")
    }else{
    setPurpose([...purpose,NewPurpose])
    setIncome([...income, Number(newIncome)]);
    
        let newIncomeEntry = {
            purpose: NewPurpose,
            amount : Number(newIncome)
        };

        setFinalIncome([...finalIncome,newIncomeEntry])
    
    }
    
  }
  function deleteIncome(indextoDelete){
    const updateIncome = finalIncome.filter((item,index) => index !== indextoDelete)
    setFinalIncome(updateIncome);
  }

  const totalExpense = finalIncome.reduce((acc,curr) => acc+ curr.amount ,0)

  return (
    <>
      <h1>Money Manager</h1>
      <h3>Income List</h3>
      <input
        type="text"
        value={NewPurpose}
        onChange={(e) => setNewPurpose(e.target.value)}
        placeholder="Purpose"
      />
      <input
        type="number"
        value={newIncome}
        onChange={(e) => setNewIncome(e.target.value)}
        placeholder="Price"
      />
      <button onClick={addIncome}>Add Income</button>
      <ul>
        {finalIncome.map((item, index) => (
          <li key={index}>{`Income ${item.purpose} and amount ${item.amount}`}
          <button onClick={() => deleteIncome(index)}>❌</button>
          </li>
          
        ))}
      </ul>
      <h3>Total Income:{totalExpense}</h3>
    </>
  );
}

export default MoneyManager;
