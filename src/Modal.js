import Modal from "react-modal";

Modal.setAppElement("#root");

const customStyles={
    content:{
        width:"95%",
        maxWidth:"572px",
        top:"50%",
        left:"50%",
        transform:"translateX(-50%) translateY(-50%)",
        height:"fit-content",
        maxHeight:"90vh",
        background:"rgb(239, 239, 239, 0.85)",
        border:"0",
        borderRadius:"15px",
        padding:"2rem",},}


export default function CreateModal({isOpen,setIsOpen,children}){
 const handleClose=()=>{
    setIsOpen(false);}
  return( <Modal
    isOpen={isOpen}
    onRequestClose={handleClose}
    shouldCloseOnOverlayClick={true}
    style={customStyles}>
    {children}
    </Modal>);
}