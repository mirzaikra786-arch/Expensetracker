import { useState, useEffect } from "react";
import Pagination from "./pagination";
import TransactionCard from "./Transactioncard";
import CreateModal from "./Modal";
import ExpenseForm from "./ExpenseForm";
const maxRecords = 3;

export default function TransactionList({
    transactions,
    title,
    changeTransactions,
    balance,
    setBalance,}){
    const [editId, setEditId]=useState(0);
    const [showEditor, setShowEditor]=useState(false);
    const [currentTransactions, setCurrentTransactions]=useState([]);
    const [currentPage, setCurrentPage]=useState(1);
    const [totalPages, setTotalPages]= useState(0);

const handleDelete=(id)=>{
     const item=transactions.find((i)=>i.id===id);
     const price=Number(item.price);
     setBalance((prev)=> prev+price);
     changeTransactions((prev)=> prev.filter((item)=>item.id!==id));
  };  

const handleEdit=(id)=>{
     setEditId(id);
     setShowEditor(true);
  };

useEffect(() => {
const startIndex = (currentPage - 1) * maxRecords;
const endIndex = Math.min(currentPage * maxRecords, transactions.length);
setCurrentTransactions([...transactions].slice(startIndex,endIndex));
setTotalPages(Math.ceil(transactions.length / maxRecords));
}, [currentPage, transactions]);

useEffect(() => {
    if(totalPages < currentPage && currentPage>1){
        setCurrentPage((prev)=> prev-1); }
}, [totalPages]);

return (<>
  <div>
   {transactions.length>0? (
        <div>
        <div>
        {currentTransactions.map((transaction)=>(
            <TransactionCard
            details={transaction}
            key={transaction.id}
            handleDelete={() => handleDelete(transaction.id)}
            handleEdit={() => handleEdit(transaction.id)}
            />
        ))}
        </div>
        {totalPages > 1 && (
            <Pagination
            updatePage={setCurrentPage}
            currentPage={currentPage}
            totalPages={totalPages}/>
        )}
  </div> ):( <div style={{color:"black",display:"flex",alignItems:"flex-start", paddingLeft:"10px"}}>
    <p>No transactions!</p>
    </div>)}

<CreateModal isOpen={showEditor} setIsOpen={setShowEditor}>
    <ExpenseForm
    editId={editId}
    expenselist={transactions}
    setExpenselist={changeTransactions}
    setIsOpen={setShowEditor}
    balance={balance}
    setBalance={setBalance}/>
</CreateModal>
</div>
   </> );
}