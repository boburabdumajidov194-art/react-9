function App(){
const onclickGreen = () =>{
document.body.style.backgroundColor ="green";
};
const onclickBlue = () =>{
document.body.style.backgroundColor = "blue";

};
const onclickRed = () =>{
document.body.style.backgroundColor = "red"

};

  return(
    <div className="ota">
<button className="green" onClick={onclickGreen}>green</button>
<button className="blue" onClick={onclickBlue}>blue</button>
<button className="red" onClick={onclickRed}>red</button>
    </div>
  )
}
export default App