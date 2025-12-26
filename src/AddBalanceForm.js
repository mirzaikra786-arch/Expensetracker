import {useState} from "react";
import { useSnackbar } from "notistack";

export default function AddBalanceForm({setIsOpen, setBalance, balance})
{
const [income,setIncome]=useState("");
const{enqueueSnackbar}=useSnackbar("");

const handleSubmit=(e)=>{
    e.preventDefault();
  if(Number(income)<0){
        enqueueSnackbar("Income should be greater than 0",{
            varient:"warning",
        });
        setIsOpen(false); return;
    }
    setBalance((prev)=>prev+Number(income));
    setIsOpen(false);
};
return(
   <div style={{width:"538px",height:"164px",backgroundColor:"rgba(239, 239, 239, 0.85)"}}>
    <h3 style={{fontSize:"30px", fontStyle:"bold"}}>Add Balance</h3>
    <form onSubmit={handleSubmit}>
    <div style={{display:"flex",justifyContent:"space-between"}}>    
    <input style={{boxShadow:"",width:"217px",paddingLeft:"10px",height:"51px", color:"gray", borderRadius:"15px", border:"none"}}
    type="number"
    placeholder="Income Amount"
    value={income}
    onChange={(e)=> setIncome(e.target.value)}
    required
    />

 <button type="submit" style={{width:"145px",color:"white",height:"51px",borderRadius:"15px",backgroundColor:"rgba(244, 187, 74, 1)",border:"none",fontSize:"bold"}}>
    Add Balance
 </button>

<button onClick={()=> setIsOpen(false)} style={{width:"112px", height:"51px", borderRadius:"15px", border:"none", backgroundColor:"rgba(217, 217, 217, 1)"}}>
    Cancel
</button> </div>     
</form>
</div>
); 

}