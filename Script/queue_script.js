//queue
let queue = []
let c_queue=[]
const left_q = document.getElementById("left");
const right_q = document.getElementById("right");

function renderQueue() {
  const container = document.getElementById("queueContainer");
  const count = document.getElementById("q_index");
  container.innerHTML = "";
  count.innerHTML = "";
  queue.forEach((item) => {
    const node = document.createElement("div");
    node.className = "q_node enqueuing";
    node.textContent = item;
    container.appendChild(node);
  });
  c_queue.forEach((item) => {
    const c_node = document.createElement("div");
    c_node.className = "cq_node";
    c_node.textContent = item;
    count.appendChild(c_node);
  });
  const size = document.getElementById("q_size");
  size.innerHTML = "";
  size.textContent = `Length Of Queue:${queue.length}`;
}

function showQueue() {
  right_q.innerHTML = "";
  left_q.innerHTML = `
    <h2>Queue</h2>
    <h3>Working over FIFO</h3>
    <input type="text" id="queueInput" placeholder="Enter value to enque :">
    <button onclick="enqueue()">Enqueue</button>
    <button onclick="dequeue()">Dequeue</button>
    <div id="q_size" style="margin-top: 28px; font-size: 30px"></div>
  `
  const q_right = document.createElement("div");
  q_right.className = "q_right";
  right_q.appendChild(q_right);

  q_right.innerHTML = `
    <div id="q_index" > <div class="cq_node"></div> </div>
    <span style="display:flex">
    <div style="line-height:90px">Front/Head > </div><div id="queueContainer" ></div><div style="line-height:90px"> < Rear/Tail </div>
    </span>`
  queue = []
  c_queue = []
  renderQueue();
}

function enqueue() {
  const input = document.getElementById("queueInput");
  if (input.value !== "") {
    queue.push(input.value);
    input.value = "";
    c_queue.push(queue.length - 1);
    renderQueue();
  }
}

function dequeue() {

    if (queue.length === 0) {
        console.log("Queue is empty");
        return;
    }
    
    const container = document.getElementById("queueContainer");
    const firstItem = container.firstElementChild;
    
    if (firstItem) {
        firstItem.classList.add('dequeuing');
        

        setTimeout(() => {
          c_queue.pop();
            queue.shift();
            renderQueue();
        }, 400); 
    } else {
        queue.shift();
        renderQueue();
    }
}