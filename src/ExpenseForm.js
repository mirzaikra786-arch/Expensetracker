import { useEffect,useState } from "react";
import { useSnackbar } from "notistack";

export default function ExpenseForm({setIsOpen,expenselist,setExpenselist,isOpen,editId,setBalance,balance,expenses,setExpenses}) {
    const[formData, setFormData]=useState({
    title: "",
    category: "",
    price: "",
    date: "",});
 const{enqueueSnackbar}=useSnackbar();

 const handleChange=(e)=>{
   const name=e.target.name;
   setFormData((prev)=>({...prev, [name]:e.target.value})); };
   
 const handleAdd=(e)=>{
    e.preventDefault();
 if(balance<Number(formData.price)){
    enqueueSnackbar("Price should be less than the wallet balance",{
        variant:"warning",});
  setIsOpen(false);
   return;}   
setBalance((prev)=> prev-Number(formData.price));
const lastId= ((expenselist.length) > 0) ? expenselist[0].id : 0;
setExpenselist((prev)=>[{...formData, id: lastId+1}, ...prev]);
 setFormData({
 title: "",
 category: "",
 price: "",
 date: "",   
});
setIsOpen(false);
};

const handleEdit=(e)=>{
  e.preventDefault();
 const updated=expenselist.map((item)=>{
    if(item.id===editId){
        const priceDifference=item.price - Number(formData.price);
    if(priceDifference<0 && Math.abs(priceDifference)> balance){
            enqueueSnackbar("Price should not exceed the wallet balance",{
            variant:"warning",});
    setIsOpen(false);
    return{...item};
        }
    setBalance((prev)=>prev+ priceDifference);
    return{ ...formData, id:editId};    
    } else{
        return item;}
  });
  setExpenselist(updated);
  setIsOpen(false);
};

useEffect(()=>{    
if(editId){
    const expenseData=expenselist.find((item)=> item.id===editId);
     setFormData({
        title: expenseData.title,
        category: expenseData.category,
        price: expenseData.price,
        date: expenseData.date,
     }); }  }, [editId]);

return(
<div style={{width:"538px",height:"335px", backgroundColor:"rgba(239, 239, 239, 0.85)"}}>
 <h3>{editId?"Edit Expense":"Add Expenses"}</h3>
 <form style={{width:"460px", height:"198px"}} onSubmit={editId? handleEdit : handleAdd}>
     <div style={{display:"flex"}}>
    <input style={{width:"223px", height:"51px",border:"none",margin:"5px",paddingLeft:"20", borderRadius:"15px",backgroundColor:"white"}}
    type="text"
    name="title"
    placeholder="Title"
    value={formData.title}
    onChange={handleChange}
    required/>

    <input style={{width:"223px",border:"none", height:"51px",paddingleft:"20px",margin:"5px", borderRadius:"15px",backgroundColor:"white"}}
    type="number"
    name="price"
    placeholder="Price"
    value={formData.Price}
    onChange={handleChange}
    required/> 
  </div>
       <div style={{display:"flex"}}>
    <select style={{width:"223px",border:"none",color:"darkgray", height:"51px",paddingleft:"20px",margin:"5px", borderRadius:"15px",backgroundColor:"white"}}
        name="category"
        value={formData.category}
        onChange={handleChange}
        required>

    <option value="" disabled>Select category</option> 
    <option value="food">Food</option>
    <option value="entertainment">Entertainment</option> 
    <option value="travel">Travel</option>      
    </select>

    <input style={{width:"223px",border:"none",color:"darkgray",height:"51px",paddingleft:"20px",margin:"5px", borderRadius:"15px",backgroundColor:"white"}}
    name="date"
    type="date"
    value={formData.date}
    onChange={handleChange}
    required
    /> </div>

    <button style={{width:"223px",color:"white", height:"51px",border:"none", borderRadius:"15px" ,
        backgroundColor:"rgba(244, 187, 74, 1)"}}type="submit" onClick={()=> handleAdd}>
     {editId? "Edit Expense" : "Add Expense"}
    </button>

    <button style={{width:"112px",height:"51px",border:"none",borderRadius:"15px",backgroundColor:"rgba(227, 227, 227, 1)"}}onClick={()=>setIsOpen(false)}>
    Cancel
    </button>
    </form>
   </div>
);
}