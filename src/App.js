
import './App.css';
import Greeting from './screen1/Greeting';
import Usercard from './screen1/Usercard';
import Button from './screen1/Button';
import Messagebox from './screen1/Messagebox';
function App() {
  return (
    <div >
        <Greeting name = "Hello, PAYAL !"/>
        <Usercard name = "name : Prangya"
        age = "age : 21"
        city = "city : Puri"/>
        <Button label = "Click Me"/>
        <Messagebox message = "App -> MessageBox"/>
     </div>
);
}
export default App;