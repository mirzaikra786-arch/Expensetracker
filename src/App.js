//import logo from './logo.svg';
import './App.css';
import Expensepage from './Expensepage';
import {SnackbarProvider} from 'notistack';

function App() {
  return ( <SnackbarProvider>
            <div className="App">
               <Expensepage/> 
           </div>
       </SnackbarProvider>
   
  );
}

export default App;
