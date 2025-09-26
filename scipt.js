
let input=document.querySelector(".todo-input")
let listin=document.querySelector(".list")
function add(){
if (input.value=="") {
    alert("entrer une tache")
}else{
    const li = document.createElement("li");
li.innerText =input.value;
 const btn = document.createElement("button");
    btn.innerText = "delet";

    btn.onclick=function(){
      li.remove();
    };

   const btnn = document.createElement("button");
    btnn.innerText ="edit";
  btnn.onclick=function(){
      li.innerHTML=""
      const input = document.createElement("input");
input.innerText=input.value;
const btnnn =document.createElement("button")
btnnn.innerText="confirm"
btnnn.onclick=function(){
    
li.innerText =input.value;
li.appendChild(btnn);
li.appendChild(btn);

}
li.appendChild(input);
li.appendChild(btnnn)
    };
  

  li.appendChild(btnn);
    li.appendChild(btn);
    listin.appendChild(li);

    input.value = "";

}



}