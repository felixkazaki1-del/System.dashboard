
let alters = JSON.parse(localStorage.getItem("alters")) || [];
let history = JSON.parse(localStorage.getItem("history")) || [];
let front = localStorage.getItem("front");

function save(){
localStorage.setItem("alters",JSON.stringify(alters));
localStorage.setItem("history",JSON.stringify(history));
localStorage.setItem("front",front);
}

function renderAlters(){
const list=document.getElementById("alterList");
list.innerHTML="";

alters.forEach((a,i)=>{

const div=document.createElement("div");
div.className="alter";

div.innerHTML=`
<div class="alterInfo">
<img src="${a.avatar}" class="avatar">
<div>
<div>${a.name}</div>
<div class="role">${a.role}</div>
</div>
</div>
<button onclick="setFront(${i})">Front</button>
`;

list.appendChild(div);

});
}

function setFront(index){
front=alters[index].name;

history.unshift({
name:front,
time:new Date().toLocaleString()
});

document.getElementById("frontName").innerText=front;
document.getElementById("frontAvatar").src=alters[index].avatar;

save();
renderHistory();
}

function addAlter(){

const name=document.getElementById("nameInput").value;
const role=document.getElementById("roleInput").value;
const file=document.getElementById("avatarInput").files[0];

if(!file||!name)return;

const reader=new FileReader();

reader.onload=function(e){

alters.push({
name:name,
role:role,
avatar:e.target.result
});

save();
renderAlters();

};

reader.readAsDataURL(file);

}

function renderHistory(){

const box=document.getElementById("history");
box.innerHTML="";

history.forEach(h=>{

const div=document.createElement("div");
div.innerText=h.name+" fronted at "+h.time;

box.appendChild(div);

});

}

function showPage(page){

["dashboard","alters","timeline","journal"].forEach(p=>{
document.getElementById(p).style.display="none";
});

document.getElementById(page).style.display="block";

}

function journal(){

const box=document.getElementById("journalBox");
box.value=localStorage.getItem("journal")||"";

box.addEventListener("input",()=>{
localStorage.setItem("journal",box.value);
});

}

renderAlters();
renderHistory();
showPage("dashboard");
journal();

if(front){

document.getElementById("frontName").innerText=front;

}
