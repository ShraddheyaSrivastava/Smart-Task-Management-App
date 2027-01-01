let taskForm=document.getElementById("taskForm");
let tasks=JSON.parse(localStorage.getItem("studentTasks"))||[];
updateStats();
for(let i=0;i<tasks.length;i++){
    displayTask(tasks[i]);
}
function findO(arr,idO){
        for(let i=0;i<arr.length;i++){
            if(arr[i].id==idO){
                return i;
            }
        }
        return -1;
    }
let editingId=null;
taskForm.addEventListener("submit",(event)=>{
    event.preventDefault();
    // const task={};
    let title=document.getElementById("task").value; 
    // task["title"]=title;  
    console.log(title);
    console.log("Task added successfully...")
    let description=document.getElementById("description").value;
    // task["description"]=description;
    let priority=document.getElementById("priority").value;
    // task["priority"]=priority;
    let date=document.getElementById("date").value;
    // task["deadline"]=date;
    let id=Date.now();// it gives right now time
    let completed=false;
    const task={
        title,
        description,
        priority,
        deadline:date,
        id,
        completed
    };
    if(editingId===null){
        tasks.push(task);
    console.log(task)
    console.log(tasks);
    displayTask(task);
    
    }
    else{
        let i=findO(tasks,editingId);
        if (i!==-1){
            let uptask=tasks[i];
            uptask.title=title;
            uptask.description=description;
            uptask.priority=priority;
            uptask.deadline=date;
            let ul=document.getElementById("tasks");
            let old=ul.querySelector(`li[data-id="${editingId}"]`);
            if (old){
                old.remove();
            }
            displayTask(uptask);
        }
        editingId=null;
        taskForm.reset();
        document.getElementById("task_submit").textContent="Add Task";
    }
    updateStats();
    
    localStorage.setItem("studentTasks",JSON.stringify(tasks));
})
let sbar=document.getElementById("search");
sbar.addEventListener("input",()=>{
    let tname=sbar.value;
    tname=tname.toLowerCase();
    for(let i=0;i<tasks.length;i++){
        let ul=document.getElementById("tasks");
        let old=ul.querySelector(`li[data-id="${tasks[i].id}"]`);
        if(tasks[i].title.toLowerCase().includes(tname)){
            old.style.display="";
        }
        else{
            old.style.display="none";
        }
    }
})
function displayTask(task){
    
    let ul=document.getElementById("tasks");
    let li=document.createElement("li");
    let heading=document.createElement("h3");
    heading.textContent=task.title;
    let desc=document.createElement("p");
    desc.textContent=task.description;
    let prior=document.createElement("p");
    prior.textContent=task.priority;
    let deadl=document.createElement("p");
    deadl.textContent=task.deadline;
    li.appendChild(heading);
    li.appendChild(desc);
    li.appendChild(prior);
    li.appendChild(deadl);
    li.dataset.id=task.id;
    let compbtn=document.createElement("button");
    compbtn.innerText="Complete";
    compbtn.type="button";
    compbtn.onclick=()=>{
        task.completed=true;
        heading.textContent=`Completed: ${task.title}`;
        compbtn.disabled=true;
        localStorage.setItem("studentTasks",JSON.stringify(tasks));
        updateStats();
    }
    let delbtn=document.createElement("button");
    delbtn.innerText="Delete";
    delbtn.type="button";
    delbtn.onclick=()=>{
        const i=findO(tasks,task.id);
        li.remove();
        if(i!=-1){
            tasks.splice(i,1);
        }
        localStorage.setItem("studentTasks",JSON.stringify(tasks));
        updateStats();
    }
    if(task.completed){
        heading.textContent=`Completed: ${task.title}`;
        compbtn.disabled=true;
    }
    let editbtn=document.createElement("button");
    editbtn.innerText="Edit";
    editbtn.type="button";
    editbtn.addEventListener("click",()=>{
        editingId=task.id;
        document.getElementById("task").value=task.title;
        document.getElementById("description").value=task.description;
        document.getElementById("priority").value=task.priority;
        document.getElementById("date").value=task.deadline;
        document.getElementById("task_submit").textContent="Update Task";
        document.getElementById("task").focus();
    })
    li.appendChild(compbtn);
    li.appendChild(delbtn);
    li.appendChild(editbtn);
    ul.appendChild(li);
}

function updateStats(){
    let complete=tasks.filter(task=>task.completed).length;
    let highPrior=tasks.filter(task=>task.priority==="high").length;
    let pending=tasks.filter(task=>!task.completed).length;
    let totalTasks=tasks.length;
    document.getElementById("totalTasks").innerText=totalTasks;
    document.getElementById("completedTasks").innerText=complete;
    document.getElementById("high-priority-tasks").innerText=highPrior;
    document.getElementById("pendingTasks").innerText=pending;
}
let qbtn=document.getElementById("newQuote");
const url="https://dummyjson.com/quotes/random";
qbtn.addEventListener("click",getQuote);

async function getQuote(){
    let response;
    let obj;
    try{
        document.getElementById("quote").innerText="Loading new quote...";
        response=await fetch(url);
        if(!response.ok){
        throw new Error("Unable to show quote");
        }
        obj=await response.json();
        console.log(obj);
        document.getElementById("quote").innerText=obj.quote;
        document.getElementById("author").innerText=obj.author;
    }
    catch(e){
        document.getElementById("quote").innerText="Unable to show quote";
        document.getElementById("author").innerText="";
        console.log(e);
        return;
    }
    // console.log(response);n
    
}
