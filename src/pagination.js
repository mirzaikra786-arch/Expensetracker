import { IoIosArrowRoundBack, IoIosArrowRoundForward } from "react-icons/io";

export default function Pagination({updatePage,currentPage,totalPages}){
 const handlePrevious=()=>{
    if(currentPage > 1){
        updatePage((prev)=> prev -1);
    }
 };

 const handleNext=()=>{
    if(totalPages!== currentPage){
  updatePage((prev)=> prev+1);
    }
 };

     return(
     <div style={{display:"flex",flexDirection:"row", alignItems:"center",gap:"10px",justifyContent:"center"}}>
    <button onClick={handlePrevious}
    disabled={currentPage===1} style={{height:"37px",width:"37px",borderRadius:"15px",border:"none",backgroundColor:"rgba(241, 241, 241, 1)",display:"flex",justifyContent:"center",alignItems:"center"}}>
    <IoIosArrowRoundBack/> 
   </button>

   <p style={{backgroundColor:"rgba(67, 150, 123, 1)",height:"37px",width:"37px",borderRadius:"5px",display:"flex",alignItems:"center",justifyContent:"center"}}>{currentPage}</p>

   <button onClick={handleNext}
   disabled={totalPages===currentPage} style={{height:"37px",width:"37px",border:"none",borderRadius:"15px",backgroundColor:"rgba(241, 241, 241, 1)",display:"flex",justifyContent:"center",alignItems:"center"}}>
   <IoIosArrowRoundForward/>
  </button>
    </div>
);
}