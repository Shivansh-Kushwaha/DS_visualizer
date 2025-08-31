const left_b = document.getElementById("left");
const right_b = document.getElementById("right");

class TreeNode {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

class BinaryTree {
    constructor() {
        this.root = null;
    }

    insert(value) {
        this.root = this.insertRec(this.root, value);
    }

    insertRec(root, value) {
        if (root === null) {
            return new TreeNode(value);
        }

        if (value < root.value) {
            root.left = this.insertRec(root.left, value);
        } else if (value > root.value) {
            root.right = this.insertRec(root.right, value);
        }
        return root;
    }

    delete(value) {
        this.root = this.deleteRec(this.root, value);
    }

    deleteRec(root, value) {
        if (root === null) return root;

        if (value < root.value) {
            root.left = this.deleteRec(root.left, value);
        } else if (value > root.value) {
            root.right = this.deleteRec(root.right, value);
        } else {
            if (root.left === null) return root.right;
            if (root.right === null) return root.left;

            root.value = this.minValue(root.right);
            root.right = this.deleteRec(root.right, root.value);
        }
        return root;
    }

    minValue(root) {
        let minv = root.value;
        while (root.left !== null) {
            minv = root.left.value;
            root = root.left;
        }
        return minv;
    }

    search(value) {
        return this.searchRec(this.root, value);
    }

    searchRec(root, value) {
        if (root === null || root.value === value) return root;
        if (value < root.value) return this.searchRec(root.left, value);
        return this.searchRec(root.right, value);
    }

    getHeight() {
        return this.getHeightRec(this.root);
    }

    getHeightRec(root) {
        if (root === null) return 0;
        return 1 + Math.max(this.getHeightRec(root.left), this.getHeightRec(root.right));
    }

    getNodeCount() {
        return this.getNodeCountRec(this.root);
    }

    getNodeCountRec(root) {
        if (root === null) return 0;
        return 1 + this.getNodeCountRec(root.left) + this.getNodeCountRec(root.right);
    }
}

let tree = new BinaryTree();
let isAnimating = false;

function updateInfo() {
    document.getElementById('nodeCount').textContent = tree.getNodeCount();
    document.getElementById('treeHeight').textContent = tree.getHeight();
}

function setStatus(message, type = 'info') {
    const status = document.getElementById('status');
    status.textContent = message;
    status.className = `status ${type}`;
}
function setSearchStatus(message, type = 'info') {
    const status = document.getElementById('searchResult');
    status.textContent = message;
    status.className = `status ${type}`;
}

async function insertNode() {
    const input = document.getElementById('treeInputI');
    const value = parseInt(input.value);

    if (isNaN(value)) {
        setStatus('Please enter a valid number', 'error');
        return;
    }

    if (tree.search(value)) {
        setStatus(`Node ${value} already exists!`, 'error');
        return;
    }

    isAnimating = true;
    setStatus(`Inserting ${value}...`, 'info');

    tree.insert(value);
    await renderBinaryTree();

    // Animate the new node
    const newNodeElement = document.querySelector(`[data-value="${value}"]`);
    if (newNodeElement) {
        newNodeElement.classList.add('inserting');
        setTimeout(() => {
            newNodeElement.classList.remove('inserting');
        }, 100);
    }

    input.value = '';
    updateInfo();
    setStatus(`Successfully inserted ${value}`, 'success');
    isAnimating = false;
}

async function deleteNode() {
    const input = document.getElementById('treeInputD');
    const value = parseInt(input.value);

    if (isNaN(value)) {
        setStatus('Please enter a valid number', 'error');
        return;
    }

    if (!tree.search(value)) {
        setStatus(`Node ${value} not found!`, 'error');
        return;
    }

    isAnimating = true;
    setStatus(`Deleting ${value}...`, 'info');

    // Animate deletion
    const nodeElement = document.querySelector(`[data-value="${value}"]`);
    if (nodeElement) {
        nodeElement.classList.add('deleting');
        await sleep(400);
    }

    tree.delete(value);
    await renderBinaryTree();

    input.value = '';
    updateInfo();
    setStatus(`Successfully deleted ${value}`, 'success');
    isAnimating = false;
}

async function searchNode() {
    if (isAnimating) return;

    const input = document.getElementById('searchInput');
    const value = parseInt(input.value);

    if (isNaN(value)) {
        setStatus('Please enter a valid number to search', 'error');
        return;
    }

    isAnimating = true;
    setStatus(`Searching for ${value}...`, 'info');

    const found = await animatedSearch(tree.root, value);

    if (found) {
        setStatus(`Found ${value}!`, 'success');
    } else {
        setStatus(`${value} not found in tree`, 'error');
    }

    input.value = '';

    setTimeout(() => {
        resetNodeStyles();
        isAnimating = false;
    }, 2000);
}

async function animatedSearch(root, value, path = []) {
    if (root === null) return false;

    const nodeElement = document.querySelector(`[data-value="${root.value}"]`);
    if (nodeElement) {
        nodeElement.classList.add('searching');
        await sleep(800);
    }

    if (root.value === value) {
        if (nodeElement) {
            nodeElement.classList.remove('searching');
            nodeElement.classList.add('found');
        }
        return true;
    }

    if (nodeElement) {
        nodeElement.classList.remove('searching');
    }

    if (value < root.value) {
        return await animatedSearch(root.left, value, [...path, 'left']);
    } else {
        return await animatedSearch(root.right, value, [...path, 'right']);
    }
}

async function traverseInOrder() {
    if (isAnimating) return;
    isAnimating = true;
    const result = [];
    await inOrderTraversal(tree.root, result);
    document.getElementById('traversalResult').textContent = `In-Order: ${result.join(', ')}`;
    setTimeout(() => {
        resetNodeStyles();
        isAnimating = false;
    }, 1000);
}

async function traversePreOrder() {
    if (isAnimating) return;
    isAnimating = true;
    const result = [];
    await preOrderTraversal(tree.root, result);
    document.getElementById('traversalResult').textContent = `Pre-Order: ${result.join(', ')}`;
    setTimeout(() => {
        resetNodeStyles();
        isAnimating = false;
    }, 1000);
}

async function traversePostOrder() {
    if (isAnimating) return;
    isAnimating = true;
    const result = [];
    await postOrderTraversal(tree.root, result);
    document.getElementById('traversalResult').textContent = `Post-Order: ${result.join(', ')}`;
    setTimeout(() => {
        resetNodeStyles();
        isAnimating = false;
    }, 1000);
}

async function traverseLevelOrder() {
    if (isAnimating) return;
    isAnimating = true;
    const result = [];
    await levelOrderTraversal(result);
    document.getElementById('traversalResult').textContent = `Level-Order: ${result.join(', ')}`;
    setTimeout(() => {
        resetNodeStyles();
        isAnimating = false;
    }, 1000);
}

async function inOrderTraversal(root, result) {
    if (root !== null) {
        await inOrderTraversal(root.left, result);

        const nodeElement = document.querySelector(`[data-value="${root.value}"]`);
        if (nodeElement) {
            nodeElement.classList.add('traversing');
            await sleep(600);
        }

        result.push(root.value);
        await inOrderTraversal(root.right, result);
    }
}

async function preOrderTraversal(root, result) {
    if (root !== null) {
        const nodeElement = document.querySelector(`[data-value="${root.value}"]`);
        if (nodeElement) {
            nodeElement.classList.add('traversing');
            await sleep(600);
        }

        result.push(root.value);
        await preOrderTraversal(root.left, result);
        await preOrderTraversal(root.right, result);
    }
}

async function postOrderTraversal(root, result) {
    if (root !== null) {
        await postOrderTraversal(root.left, result);
        await postOrderTraversal(root.right, result);

        const nodeElement = document.querySelector(`[data-value="${root.value}"]`);
        if (nodeElement) {
            nodeElement.classList.add('traversing');
            await sleep(600);
        }

        result.push(root.value);
    }
}

async function levelOrderTraversal(result) {
    if (tree.root === null) return;

    const queue = [tree.root];

    while (queue.length > 0) {
        const node = queue.shift();

        const nodeElement = document.querySelector(`[data-value="${node.value}"]`);
        if (nodeElement) {
            nodeElement.classList.add('traversing');
            await sleep(600);
        }

        result.push(node.value);

        if (node.left) queue.push(node.left);
        if (node.right) queue.push(node.right);
    }
}

function clearTree() {
    tree = new BinaryTree();
    renderBinaryTree();
    updateInfo();
    setStatus('Tree cleared!', 'info');
    document.getElementById('traversalResult').textContent = '';
}

function resetNodeStyles() {
    const nodes = document.querySelectorAll('.tree-node');
    nodes.forEach(node => {
        node.className = 'tree-node';
    });
}

async function renderBinaryTree() {
    const container = document.getElementById('treeContainer');
    container.innerHTML = '';

    if (tree.root === null) return;

    const positions = calculatePositions(tree.root);
    renderNodes(container, positions);
    renderEdges(container, positions);
}

function calculatePositions(root, level = 0, index = 0, positions = new Map()) {
    if (root === null) return positions;

    const x = 400 + index * 80;
    const y = 50 + level * 100;

    positions.set(root, { x, y, level });

    let leftIndex = index * 2;
    let rightIndex = index * 2 + 1;

    calculatePositions(root.left, level + 1, leftIndex, positions);
    calculatePositions(root.right, level + 1, rightIndex, positions);

    return positions;
}

function renderNodes(container, positions) {
    positions.forEach((pos, node) => {
        const nodeElement = document.createElement('div');
        nodeElement.className = 'tree-node';
        nodeElement.textContent = node.value;
        nodeElement.dataset.value = node.value;
        nodeElement.style.left = `${pos.x}px`;
        nodeElement.style.top = `${pos.y}px`;
        container.appendChild(nodeElement);
    });
}

function renderEdges(container, positions) {
    positions.forEach((pos, node) => {
        if (node.left) {
            const leftPos = positions.get(node.left);
            createEdge(container, pos.x + 25, pos.y + 40, leftPos.x + 25, leftPos.y + 10);
        }
        if (node.right) {
            const rightPos = positions.get(node.right);
            createEdge(container, pos.x + 25, pos.y + 40, rightPos.x + 25, rightPos.y + 10);
        }
    });
}

function createEdge(container, x1, y1, x2, y2) {
    const edge = document.createElement('div');
    edge.className = 'tree-edge';

    const length = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
    const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;

    edge.style.left = `${x1}px`;
    edge.style.top = `${y1}px`;
    edge.style.width = `${length}px`;
    edge.style.height = '2px';
    edge.style.transform = `rotate(${angle}deg)`;

    container.appendChild(edge);
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Initialize
updateInfo();
setStatus('Ready to build your tree!', 'info');

// Add sample data for demo
setTimeout(() => {
    [50, 30, 70, 20, 40, 60, 80].forEach(value => {
        tree.insert(value);
    });
    renderBinaryTree();
    updateInfo();
    setStatus('Sample tree loaded! Try the operations.', 'success');
}, 1000);

function showBinaryTree() {
    right_b.innerHTML="";
    left_b.innerHTML = `
            <h2>Binary Tree</h2>
            <h3>Hierarchical Data Structure</h3>
            <div>
            <input type="number" id="treeInputI" placeholder="Enter number to insert">
            <button onclick="insertNode()">Insert Node</button>
            </div>
            <div>
            <input type="number" id="treeInputD" placeholder="Enter number to delete">
            <button onclick="deleteNode()">Delete Node</button>            
            </div>
            <input type="number" id="searchInput" placeholder="Search for number">
            <button onclick="searchNode()">Search Node</button>
            <div id="status" class="status">Ready to build your tree!</div>
            </br>
            <button onclick="clearTree()" style="background: #dc3545;">Clear Tree</button>
            <div class="traversal-buttons">
                <h2>Traverse</h2>
                <button onclick="traverseInOrder()">In-Order</button>
                <button onclick="traversePreOrder()">Pre-Order</button>
                <button onclick="traversePostOrder()">Post-Order</button>
                <button onclick="traverseLevelOrder()">Level-Order</button>
            </div>
                
                <div id="traversalResult"></div>
                <div>Nodes: <span id="nodeCount">0</span></div>
                <div>Height: <span id="treeHeight">0</span></div>
            `


    const b_right = document.createElement("div");
    b_right.className = "b_right";
    right_b.appendChild(b_right);
    b_right.innerHTML = `
        <div id="treeContainer"></div>
    `;
    renderBinaryTree();
}