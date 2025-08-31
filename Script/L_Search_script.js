let array = [];
let c_array=[];
let isL_Search = false;
const left_Ls = document.getElementById("left");
const right_Ls = document.getElementById("right");

async function L_searchArray() {
    const searchValue = document.getElementById("searchInput").value.trim();
    const resultDiv = document.getElementById("searchResult");

    if (searchValue === "" || isL_Search) {
        return;
    }

    if (array.length === 0) {
        resultDiv.innerHTML = "Array is empty!";
        resultDiv.className = "search-failure";
        return;
    }

    isL_Search = true;
    resultDiv.innerHTML = `Searching for "${searchValue}"...`;
    resultDiv.className = "";

    resetLNodeStylesL();

    const foundIndex = await animatedL_Search(searchValue);

    if (foundIndex !== -1) {
        resultDiv.innerHTML = `Found "${searchValue}" at position ${foundIndex}`;
        resultDiv.className = "search-success";
    } else {
        resultDiv.innerHTML = `"${searchValue}" not found in the list`;
        resultDiv.className = "search-failure";
    }

    isL_Search = false;
}

async function animatedL_Search(searchValue) {
    const container = document.getElementById("L_ArrayContainer");
    const nodes = container.children;
    for (let i = 0; i < array.length; i++) {
        const currentNode = nodes[i];        
        currentNode.classList.add('searching');

        await sleepL(800);

        if (array[i].toString() === searchValue.toString()) {
            currentNode.classList.remove('searching');
            currentNode.classList.add('found');
            return i;
        } else {
            currentNode.classList.remove('searching');
            currentNode.classList.add('visited');
        }
    }

    for (let i = 0; i < nodes.length; i++) {
        nodes[i].classList.add('not-found');
    }

    return -1;
}

function sleepL(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}


function resetLNodeStylesL() {
    const container = document.getElementById("L_ArrayContainer");
    const nodes = container.children;

    for (let i = 0; i < nodes.length; i++) {
        nodes[i].className = "a_node";
    }
}


function showSearching() {
    right_Ls.innerHTML = "";
    left_Ls.innerHTML = `
        <h2>Sequential Search on Array</h2>
        <input type="text" id="aLInput" placeholder="Enter value">
        <button onclick="insertLA()">Insert</button>
        <br><br>
        <h2>Search</h2>
        <input type="text" id="searchInput" placeholder="Search value">
        <button onclick="L_searchArray()">Search</button>
        <div id="searchResult"></div>
        <div id="l_size" style="margin-top: 28px; font-size: 30px"></div>
    `;

    const la_right = document.createElement("div");
    la_right.className = "a_right";
    right_Ls.appendChild(la_right);
    la_right.innerHTML = `
        <div id="a_index" > <div class="ca_node"></div> </div>
        <div style="display:flex"><div style="line-height: 113px;margin-left: 10px;">Start ></div><div id="L_ArrayContainer" style="display: flex; flex-wrap: wrap;"></div><div style="line-height: 113px;margin-left: 10px;"> < End</div>
        </div>
    `;

    array = [];
    c_array=[];
    renderL_array();
}

function renderL_array() {
    const container = document.getElementById("L_ArrayContainer");
    const count = document.getElementById("a_index");
    container.innerHTML = "";
    count.innerHTML="";
    array.forEach((item, index) => {
        const node = document.createElement("div");
        node.className = "a_node inserting";
        node.textContent = item;
        node.style.position = "relative";
        container.appendChild(node);
    });
    c_array.forEach((item) => {
    const ca_node = document.createElement("div");
    ca_node.className = "ca_node";
    ca_node.textContent = item;
    count.appendChild(ca_node);
  });
    const size = document.getElementById("l_size");
    size.innerHTML = "";
    size.textContent = `Length Of Array:${array.length}`;
}

function insertLA() {
    const input = document.getElementById("aLInput")
    if (input.value !== "") {
        array.push(input.value);
        input.value = "";
        c_array.push(array.length-1)
        renderL_array();
    }
}
