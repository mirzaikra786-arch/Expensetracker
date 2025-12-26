import {IoMdCloseCircleOutline} from "react-icons/io";
import {PiPizza, PiGift} from "react-icons/pi";
import {MdOutlineModeEdit} from "react-icons/md";
import {BsBorder, BsSuitcase2} from "react-icons/bs";

export default function TransactionCard({details, handleDelete, handleEdit}){
return(
 <div style={{backgroundColor:"white",color:"black",display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-between",borderBottom:"solid thin black",borderWidth:"70",height:"80px"}}>
  <div style={{display:"flex",flexDirection:"row",alignItems:"center"}}>
   <div style={{height:"38px",width:"38px",borderRadius:"50%",backgroundColor:"rgba(217, 217, 217, 1)",display:"flex",alignItems:"center",justifyContent:"center",marginRight:"10px"}}>
    {details.category==="food" && <PiPizza/>}
    {details.category==="entertainment" && <PiGift/>}
    {details.category==="travel" && <BsSuitcase2/>}
   </div>
   <div style={{display:"flex",flexDirection:"column",alignItems:"start" }}>
    <h5 style={{margin:"0",fontSize:"16px",fontWeight:"400"}}>{details.title}</h5>
    <p style={{margin:"0",fontSize:"16px",fontWeight:"400",color:"rgba(155, 155, 155, 1)"}}>{details.date}</p>
   </div>
  </div>

  <div style={{display:"flex", flexDirection:"row", alignItems:"center", justifyContent:"flex-end"}}>
    <p style={{color:"rgba(244, 187, 74, 1)",fontWeight:"700", fontStyle:"bold"}}>{`₹${details.price}`}</p>
    <div style={{height:"37px",width:"90px",display:"flex",flexDirection:"row",justifyContent:"space-between",marginLeft:"20px"}}>
    <button onClick={handleDelete} style={{height:"40px",width:"40px",border:"none",borderRadius:"15px",backgroundColor:"rgba(255, 56, 56, 1)"}}>
      <IoMdCloseCircleOutline style={{height:"25px",width:"25px",color:"white"}}/>
    </button>
    <button onClick={handleEdit} style={{backgroundColor:"rgba(244, 187, 74, 1)",height:"40px",width:"40px",border:"none",borderRadius:"15px"}}>
      <MdOutlineModeEdit style={{height:"25px",width:"25px",color:"white"}}/>
    </button>
    </div>
  </div>
 </div>
    );
}