const addItemBtn = document.getElementById("add-item-btn");
const itemInput = document.getElementById("item-input");
const list = document.getElementById("list");

const shoppingList = [];

addItemBtn.addEventListener("click", function () {
  const item = itemInput.value.trim();

  if(shoppingList.includes(itemInput.value)){
    console.log("no duplicate")
  }
  else{
    shoppingList.push(item);
    render();
  }

  
  itemInput.value = "";
});

function render() {
  list.innerHTML = "";

  for (const item of shoppingList) {
    const listItem = document.createElement("li");
    listItem.className = "list-item";
    listItem.textContent = item;
    list.appendChild(listItem);
  }
}