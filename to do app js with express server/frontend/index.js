const form = document.querySelector("form");
const todoInput = document.getElementById('todo-input');
const tbody=document.querySelector('tbody');
const addBtn = document.querySelector(".btn");
let storedTask = [];  //initialise empty list


// fetch db and display task on get method
const displayTask=async ()=>{
    try{
        const response = await fetch('http://localhost:3000');
        
        if(!response.ok) {
            throw new Error("response not ok" + response.status)
        } else{
            const data =await response.json();
            storedTask = data   // update local array with DB data             
            let trTemplate = ""; 
            
            //show task from array
            storedTask.forEach((item, index)=>{   
                             
                    trTemplate += `
                                    <tr>
                                        <td>${index+1 }</td>
                                        <td >${item.task }</td>
                                        <td>
                                            <i class="fa-solid fa-pen-to-square" onclick="editTask(${item.id})"></i>
                                            <i  class="fa-solid fa-trash" onclick="deleteTask(${item.id})"></i>
                                        </td>
                                    </tr>
                                `
                        })     
            tbody.innerHTML = trTemplate;            
            return storedTask;
              }           

    }catch(err){
        console.log("error fetching data: ", err.message );  
        alert("some problem in data retreival: ", err.message);
    }    
}

displayTask();  //initially display on page load



// add new data and send to db
const saveTask=async()=>{
   let inputValue = todoInput.value.trim();

   if(!inputValue){
    alert("write a task");
    return;
   }

   //check duplicate task
   for(let item of storedTask){
    
        if(item.task.toLowerCase() === inputValue.toLowerCase()) {
            alert("task already present");
            return;
        } 
   }

   //if not duplicate add new task to db
    const response = await fetch ('http://localhost:3000', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
                                newTask : inputValue
                            })
        })

   const data = await response.json();
   await displayTask();
   todoInput.value = "";
}

// delete task 
const deleteTask =async (taskId)=>{
    const response = await fetch (`http://localhost:3000/${taskId}`, {
        method: 'DELETE'
    })

    const data = await response.json();   //remaining data after deletion 
    await displayTask();    
}

 

form.addEventListener("submit", (e)=>{
    e.preventDefault();
    saveTask();  
})
