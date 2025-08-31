let linkedList = [];
let isSearching = false;
const left_l = document.getElementById("left");
const right_l = document.getElementById("right");

async function searchLinkedList() {
    const searchValue = document.getElementById("searchInput").value.trim();
    const resultDiv = document.getElementById("searchResult");

    if (searchValue === "" || isSearching) {
        return;
    }

    if (linkedList.length === 0) {
        resultDiv.innerHTML = "List is empty!";
        resultDiv.className = "search-failure";
        return;
    }

    isSearching = true;
    resultDiv.innerHTML = `Searching for "${searchValue}"...`;
    resultDiv.className = "";

    resetNodeStylesLL();

    const foundIndex = await animatedSearchLL(searchValue);

    if (foundIndex !== -1) {
        resultDiv.innerHTML = `Found "${searchValue}" at position ${foundIndex+1}`;
        resultDiv.className = "search-success";
    } else {
        resultDiv.innerHTML = `"${searchValue}" not found in the list`;
        resultDiv.className = "search-failure";
    }

    isSearching = false;
}

async function animatedSearchLL(searchValue) {
    const container = document.getElementById("linkedListContainer");
    const nodes = container.children;

    let j=0;
    for (let i = 0; i < linkedList.length+linkedList.length-1; i=i+2) {
        const currentNode = nodes[i];

        currentNode.classList.add('searching');

        await sleepLL(800);

        if (linkedList[j].toString() === searchValue.toString()) {
            currentNode.classList.remove('searching');
            currentNode.classList.add('found');
            return j;
        } else {
            currentNode.classList.remove('searching');
            currentNode.classList.add('visited');
        }
        j++;
    }

    for (let i = 0; i < nodes.length; i++) {
        nodes[i].classList.add('not-found');
    }

    return -1;
}

function sleepLL(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}


function resetNodeStylesLL() {
    const container = document.getElementById("linkedListContainer");
    const nodes = container.children;

    for (let i = 0; i < nodes.length; i++) {
        nodes[i].className = "l_node";
    }
}


function showLinkedList() {
    right_l.innerHTML = "";
    left_l.innerHTML = `
        <h2>Linked List</h2>
        <h3>Sequential Access Structure</h3>
        <div>
        <input type="text" id="llInput" placeholder="Enter value">
        <button onclick="insertLL()">Insert</button>
        </div>
        <button onclick="deleteLLS()">Delete from start</button>
        <button onclick="deleteLLE()">Delete from end</button>
        <div>
        <input type="text" id="lDelete" placeholder="Enter position">
        <button onclick="deletenode()">Delete</button>
        </div>
        <button onclick="traverseLL()">Traverse</button>
        <div id="traverseResult"></div>
        <br><br>
        <h2>Search</h2>
        <input type="text" id="searchInput" placeholder="Search value">
        <button onclick="searchLinkedList()">Search</button>
        <div id="searchResult"></div>
        <div id="l_size" style="margin-top: 28px; font-size: 30px"></div>
    `;

    const l_right = document.createElement("div");
    l_right.className = "l_right";
    right_l.appendChild(l_right);
    l_right.innerHTML = `
        <div style="line-height: 113px;margin-left: 10px;">Head ></div><div id="linkedListContainer" style="display: flex; flex-wrap: wrap;"></div><div style="line-height: 113px;margin-left: 10px;"> < Tail</div>

    `;

    linkedList = [];
    renderLinkedList();
}

function renderLinkedList() {
    const container = document.getElementById("linkedListContainer");
    container.innerHTML = "";

    linkedList.forEach((item, index) => {
        const node = document.createElement("div");
        node.className = "l_node inserting";
        node.textContent = item;
        node.style.position = "relative";
        container.appendChild(node);


        if (index < linkedList.length - 1) {
            const arrow = document.createElement("div");
            arrow.innerHTML = "→";
            arrow.style.cssText = `
                font-size: 24px;
                color: #666;
                display: flex;
                align-items: center;
            `;
            container.appendChild(arrow);
        }
    });
    const size = document.getElementById("l_size");
    size.innerHTML = "";
    size.textContent = `Length Of LinkedList:${linkedList.length}`;
}

function insertLL() {
    const input = document.getElementById("llInput")
    if (input.value !== "") {
        linkedList.push(input.value);
        input.value = "";
        renderLinkedList();
    }
}
function deleteLLS(){
    if(linkedList.length>0){
    const container = document.getElementById("linkedListContainer");
    const firstItem = container.firstElementChild;
    
    if (firstItem) {
        firstItem.classList.add('deleting');
        
        setTimeout(() => {
          linkedList.shift();
        renderLinkedList();
        }, 400);
        
    }
}
}

function deleteLLE(){
    if(linkedList.length>0){
      const container = document.getElementById("linkedListContainer");
    const firstItem = container.lastElementChild;
    
    if (firstItem) {
        firstItem.classList.add('l_deleting');
        
        setTimeout(() => {
          linkedList.pop();
        renderLinkedList();
        }, 400);
        
    }
    }
}

async function traverseLL() {
    if (linkedList.length === 0) {
        resultDiv.innerHTML = "List is empty!";
        resultDiv.className = "traverse-failure";
        return;
    }
    resetNodeStylesLL();
    await animatedTraverseLL();
}


async function animatedTraverseLL(){
    const resultDiv = document.getElementById("traverseResult");
    const container = document.getElementById("linkedListContainer");
    const nodes = container.children;

    let nodeIndex = 0;
    for (let i = 0; i < nodes.length; i += 2) { 
        if (nodeIndex >= linkedList.length) break; 
        
        const currentNode = nodes[i];
        currentNode.classList.add('searching');
        const div=document.createElement("div");
        div.innerHTML = `traversed "${linkedList[nodeIndex]}" at position ${nodeIndex+1}`;
        div.className = "traverse-success";
        resultDiv.appendChild(div);
        await sleepLL(800);
        
        currentNode.classList.remove('searching');
        currentNode.classList.add('visited');
        
        nodeIndex++;
    }
}


function deletenode(){
    const position=document.getElementById('lDelete').value;
    
    if(linkedList.length>0){
    const container = document.getElementById("linkedListContainer");
    const item = container.children;
    const deleteItem=item[position];
    
    if (deleteItem) {
         linkedList.splice(position-1,1);
        deleteItem.classList.add('l_deleting');
        
        setTimeout(() => {
        renderLinkedList();
        }, 400);
        
    }
    }
}





   