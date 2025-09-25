let listItems = [];
let toDoList = document.querySelector('ul');
let enteredItem = document.getElementById('enteredItem');
let enterButton = document.getElementById('enterButton');
let currentIndex = null;
let clearAllButton = document.querySelector('.clearItems');

let addNewItem = (() => {
clearAllButton.style.display = 'block';
if(enterButton.textContent === 'Add Task'){

let newItemValue = enteredItem.value.trim();
if(newItemValue !== ''){
listItems.push(newItemValue);
}


else if(newItemValue == '' && listItems.length == 0){
clearAllButton.style.display =  'none';
} 

renderList();
enteredItem.value = '';
}

else if(enterButton.textContent === 'Update'){
listItems[currentIndex] = enteredItem.value;
renderList();
enteredItem.value = '';
enterButton.textContent = 'Add Task';
currentIndex = null;
}


}

)

function renderList() {
    toDoList.innerHTML = "";

    listItems.forEach((item, index) => {
        let li = document.createElement("li");
        li.innerHTML = `
            <span>${item}</span>
            <div>
                <button class="updateBtn btn btn-sm btn-warning">Update</button>
                <button class="deleteBtn btn btn-sm btn-danger">Delete</button>
            </div>
        `;

        let updateBtn = li.querySelector(".updateBtn");
        let deleteBtn = li.querySelector(".deleteBtn");

        deleteBtn.addEventListener("click", () => {
            listItems.splice(index, 1);
            renderList();
            if(listItems.length == 0){
        clearAllButton.style.display = 'none';
                let li = document.createElement("li");
        li.innerHTML = ` 
        <span>Your List Is Empty!</span>
        `;
        toDoList.appendChild(li);
            }
        });

        updateBtn.addEventListener("click", () => {
            enteredItem.value = item;
            enterButton.textContent = "Update";
            currentIndex = index;
            updateBtn.style.display = 'none';
        });

        toDoList.appendChild(li);
    });
}

clearAllButton.addEventListener(("click"), () => {
    toDoList.innerHTML = ``;
    listItems = [];
    
    if(listItems .length ==  0){
        
        let li = document.createElement("li");
        li.innerHTML = ` 
        <span>Your List Is Empty!</span>
        `;
        toDoList.appendChild(li);

        clearAllButton.style.display = 'none';

    

    }})

