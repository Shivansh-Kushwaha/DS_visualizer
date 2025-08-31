let arr = [];
let c_arr = [];
let isSearch = false;
const left_a = document.getElementById("left");
const right_a = document.getElementById("right");

async function searchArray() {
    const searchValue = document.getElementById("searchInput").value.trim();
    const resultDiv = document.getElementById("searchResult");

    if (searchValue === "" || isSearch) {
        return;
    }
    
    if (arr.length === 0) {
        resultDiv.innerHTML = "arr is empty!";
        resultDiv.className = "search-failure";
        return;
    }

    isSearch = true;
    console.log(12);
    resultDiv.innerHTML = `Searching for "${searchValue}"...`;
    resultDiv.className = "";

    console.log(resultDiv);
    
    resetNodeStyles();

    const foundIndex = await animatedSearch(searchValue);

    console.log(foundIndex);
    
    if (foundIndex !== -1) {
        resultDiv.innerHTML = `Found "${searchValue}" at position ${foundIndex}`;
        resultDiv.className = "search-success";
    } else {
        resultDiv.innerHTML = `"${searchValue}" not found in the list`;
        resultDiv.className = "search-failure";
    }

    isSearch = false;
}

async function animatedSearch(searchValue) {
    console.log("Searching for:", searchValue, "Type:", typeof searchValue);
    
    const container = document.getElementById("ArrayContainer");
    const nodes = container.children;
    
    for (let i = 0; i < arr.length; i++) {
        console.log(`Comparing arr[${i}] = "${arr[i]}" (${typeof arr[i]}) with "${searchValue}" (${typeof searchValue})`);
        
        const currentNode = nodes[i];
        currentNode.classList.add('searching');
        await sleep(800);

        if (arr[i].toString() === searchValue.toString()) {
            console.log("MATCH FOUND at index:", i);
            currentNode.classList.remove('searching');
            currentNode.classList.add('found');
            return i;
        } else {
            console.log("No match");
            currentNode.classList.remove('searching');
            currentNode.classList.add('visited');
        }
    }
    
    console.log("No matches found in entire arr");
    for (let i = 0; i < nodes.length; i++) {
        nodes[i].classList.add('not-found');
    }
    return -1;
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function resetNodeStyles() {
    const container = document.getElementById("ArrayContainer");
    const nodes = container.children;

    for (let i = 0; i < nodes.length; i++) {
        nodes[i].className = "a_node";
    }
}

function showarr() {
    right_a.innerHTML = "";
    left_a.innerHTML = `
                <h2>Array</h2>
                <h3>Sequential Access Structure</h3>
                <input type="text" id="aInput" placeholder="Enter value">
                <button onclick="insertA()">Insert</button>
                <div>
                <input type="text" id="aDelete" placeholder="Enter index">
                <button onclick="deleteele()">Delete</button>
                </div>
                <button onclick="traverseA()">Traverse</button>
                <div id="traverseResult"></div>
                <br><br>
                <h2>Search</h2>
                <input type="text" id="searchInput" placeholder="Search value">
                <button onclick="searchArray()">Search</button>
                <div id="searchResult"></div>
                <div id="l_size" style="margin-top: 28px; font-size: 30px"></div>
            `;

    const a_right = document.createElement("div");
    a_right.className = "a_right";
    right_a.appendChild(a_right);
    a_right.innerHTML = `
                <div id="a_index" > <div class="ca_node"></div> </div>
                <div style="display:flex"><div style="line-height: 113px;margin-left: 10px;">Start ></div><div id="ArrayContainer" style="display: flex; flex-wrap: wrap;"></div><div style="line-height: 113px;margin-left: 10px;"> < End</div>
                </div>
            `;

    arr = [];
    c_arr=[];
    renderArray();
}

function renderArray() {
    const container = document.getElementById("ArrayContainer");
    const count = document.getElementById("a_index");
    container.innerHTML = "";
    count.innerHTML = "";
    arr.forEach((item, index) => {
        const node = document.createElement("div");
        node.className = "a_node inserting";
        node.textContent = item;
        node.style.position = "relative";
        container.appendChild(node);
    });
    c_arr.forEach((item) => {
        const ca_node = document.createElement("div");
        ca_node.className = "ca_node";
        ca_node.textContent = item;
        count.appendChild(ca_node);
    });
    const size = document.getElementById("l_size");
    size.innerHTML = "";
    size.textContent = `Length Of arr:${arr.length}`;
}

function insertA() {
    const input = document.getElementById("aInput")
    if (input.value !== "") {
        arr.push(input.value);
        input.value = "";
        c_arr.push(arr.length - 1)
        renderArray();
    }
}

function deleteele() {
   const position = parseInt(document.getElementById('aDelete').value);
    
    if (isNaN(position) || position < 0 || position >= arr.length) {
        alert("Invalid position");
        return;
    }

    if (arr.length > 0) {
        const container = document.getElementById("ArrayContainer");
        const item = container.children;
        const deleteItem = item[position];

        if (deleteItem) {
            deleteItem.classList.add('a_deleting');
            
            setTimeout(() => {
                arr.splice(position, 1);
                
                c_arr = arr.map((_, index) => index);
                renderArray();
            }, 400);
        }
    }
}

async function traverseA() {
    document.getElementById("traverseResult").innerHTML = "";
    if (arr.length === 0) {
        const resultDiv = document.getElementById("traverseResult");
        resultDiv.innerHTML = "arr is empty!";
        resultDiv.className = "traverse-failure";
        return;
    }
    resetNodeStyles();
    await animatedTraverse();
}

async function animatedTraverse() {
    const resultDiv = document.getElementById("traverseResult");
    const container = document.getElementById("ArrayContainer");
    const nodes = container.children;

    let nodeIndex = 0;
    for (let i = 0; i < nodes.length; i++) {
        if (nodeIndex >= arr.length) break;

        const currentNode = nodes[i];
        currentNode.classList.add('searching');
        const div = document.createElement("div");
        div.innerHTML = `traversed "${arr[nodeIndex]}" at position ${nodeIndex}`;
        div.className = "traverse-success";
        resultDiv.appendChild(div);
        await sleep(800);

        currentNode.classList.remove('searching');
        currentNode.classList.add('visited');

        nodeIndex++;
    }
}

window.addEventListener('load', function () {
    showarr();
});