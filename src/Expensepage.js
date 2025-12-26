import React, {useState, useEffect} from "react";
import styles from "./Expensepage.module.css";
import PieChartComponent from "./Piechart";
import TransactionList from "./TransactionList";
import Bargraph from "./Bargraph";
import CreateModal from "./Modal";
import AddBalanceForm from "./AddBalanceForm";
import ExpenseForm from "./ExpenseForm";

export default function Expensepage(){
 const [balance,setBalance]=useState(0);
 const [expenses,setExpenses]=useState(0);
 const [expenselist, setExpenselist]=useState([]);
 const [ismount,setIsMount]=useState(false);
 const [isexpenseopen, setIsexpenseopen]=useState(false);
 const [isbalanceopen, setIsbalanceopen]=useState(false);
 const [spends, setSpends]=useState({
  food: 0,
  entertainment: 0,
  travel:0,
  });
const [count, setCount]=useState({
  food:0,
  entertainment:0,
  travel:0,
  });

useEffect(()=>{
  const bal=localStorage.getItem("balance");
  if(bal){
    setBalance(Number(bal) );
  }else{
    setBalance(5000);
    localStorage.setItem("balance", 5000);}
  const items=JSON.parse(localStorage.getItem("expenses"));
  setExpenselist(items || []);
  setIsMount(true);
  }, []);

useEffect(()=>{
   if(expenselist.length>0 || ismount){
    localStorage.setItem("expenses", JSON.stringify(expenselist));
   }
   if(expenselist.length > 0){
    setExpenses(expenselist.reduce(
      (accumulator, currentValue) =>
        accumulator + Number(currentValue.price),0)
    );
   } else{
    setExpenses(0);
   }
   let foodSpend =0,
   entertainmentSpend=0,
   travelSpend=0;
   let foodCount=0,
   entertainmentCount=0,
   travelCount=0;

   expenselist.forEach((item)=>{
    if(item.category === "food"){
       foodSpend += Number(item.price);
       foodCount++;
    } else if(item.category === "entertainment"){
      entertainmentSpend += Number(item.price);
      entertainmentCount++;
    } else if(item.category === "travel"){
      travelSpend += Number(item.price);
      travelCount++;
   } } );
setSpends({
      food: foodSpend,
      travel:travelSpend,
      entertainment:entertainmentSpend,
   });
setCount({
    food:foodCount,
    travel:travelCount,
    entertainment:entertainmentCount
   });
  }, [expenselist]);

useEffect(()=>{
  if(ismount){
    localStorage.setItem("balance", balance);
  }
 }, [balance]);

return(<>
<div className={styles.outterdiv}>
 <div className={styles.pageheading}>
  <h1 style={{marginBottom:"0px", marginTop:"0px"}}>Expense Tracker</h1>
  </div>

<div className={styles.firsthalf}>
   <div className={styles.walletcard}>
    <h5 
    style={{fontWeight:"inherit",fontSize:"30px",marginTop:"10px",marginBottom:"10px"}}>Wallet Balance:<span 
    style={{color:"greenyellow"}}> ₹{balance}</span></h5>
    <button onClick={()=>{setIsbalanceopen(true)}}type="button" style={{background:"rgba(181, 220, 82, 1)", height:"40px",width:"120px", border:"none", borderRadius:"10px", color:"white", fontWeight:"bold"}}>+ Add Income</button>          
   </div>
   <div className={styles.expensecard}>
    <h5 
    style={{fontWeight:"inherit",fontSize:"30px",marginTop:"10px",marginBottom:"10px"}}>Expenses:<span 
    style={{color:"orange"}}> ₹{expenses}</span></h5>
    <button onClick={()=>{setIsexpenseopen(true)}} type="button" style={{background:"rgba(255, 71, 71, 1)", height:"40px",width:"120px", border:"none", borderRadius:"10px", color:"white", fontWeight:"bold"}}>+ Add Expense</button>
   </div>

<div style={{height:"250px",marginRight:"20px",borderRadius:"10px", width:"300px"}}> 
  <PieChartComponent style={{width:"199px", height:"199px"}}
    data={[
      {name: "Food", value: spends.food},
      {name: "Entertainment", value: spends.entertainment},
      {name: "Travel" , value: spends.travel},
     ]}
     />   
 </div>
</div>
<div className={styles.secondhalf}>
<div style={{display:"flex",height:"290px",flexDirection:"column",alignItems:"flex-start",width:"60%",paddingTop:"0px",marginTop:"0px",paddingRight:"0px",marginRight:"60px"}}>
<h2 style={{color:"white",fontStyle:"italic",fontSize:"28px", margin:"0px"}}>Recent Transactions</h2>
  <div style={{backgroundColor:"white", width:"57vw", borderRadius:"10px", marginRight:"20px", padding:"10px"}}>
  <TransactionList
  title="Recent Transactions" 
  transactions={expenselist}
  changeTransactions={setExpenselist}
  balance={balance}
  setBalance={setBalance}/>
  </div>
  </div>


<div style={{paddingTop:"0px",paddingLeft:"0px",display:"flex",flexDirection:"column",marginLeft:"0px",marginTop:"0px",alignItems:"flex-start",justifyContent:"flex-start",width:"340px",height:"280px"}}>
<h2 style={{fontStyle:"italic", margin:"0px", color:"white"}}>Top Expenses</h2> 
<div style={{backgroundColor:"white", borderRadius:"10px", height:"345px",marginTop:"0px"}}> 
  <Bargraph 
    data={[
      {name: "Food", value: count.food},
      {name: "Entertainment", value: count.entertainment},
      {name: "Travel", value: count.travel},
    ]}
  /> </div>
  </div>
  
  <CreateModal isOpen={isbalanceopen} setIsOpen={setIsbalanceopen}>
  <AddBalanceForm 
  setIsOpen={setIsbalanceopen} 
  setBalance={setBalance}
  balance={balance}/> </CreateModal>

  <CreateModal isOpen={isexpenseopen} setIsOpen={setIsexpenseopen}>
    <ExpenseForm
    setIsOpen={setIsexpenseopen}
    expenselist={expenselist}
    setExpenselist={setExpenselist}
    expenses={expenses}
    setExpenses={setExpenses}
    setBalance={setBalance}
    balance={balance}/> </CreateModal>
  </div>
   </div>
  </>  );
}