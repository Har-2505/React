const element=React.createElement("h1",{id:"hello",className:"heading"},"Hello Coder Army");
const element1=React.createElement("h2",{id:"hellos",className:"heading"},"Hello Coder");
const divElement=React.createElement("div",{id:"div1",className:"div"},[element,element1]);
const Reactroot =ReactDOM.createRoot(document.getElementById('root'));
Reactroot.render(divElement);  
