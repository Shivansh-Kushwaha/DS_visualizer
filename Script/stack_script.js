//stack
let stack = [];
let c_stack = [-1];

const left = document.getElementById("left");
const right = document.getElementById("right");

function renderStack() {
  const container = document.getElementById("stackContainer");
  const count = document.getElementById("index");
  container.innerHTML = "";
  count.innerHTML = "";
  stack.slice().reverse().forEach((item) => {
    const node = document.createElement("div");
    node.className = "node";
    node.textContent = item;
    container.appendChild(node);
  });
  c_stack.slice().reverse().forEach((item) => {

    const c_node = document.createElement("div");
    c_node.className = "c_node";
    c_node.textContent = item;
    count.appendChild(c_node);
  });
  const size = document.getElementById("size");
  size.innerHTML = "";
  size.textContent = `Size Of Stack:${stack.length}`;
}

function showStack() {
  right.innerHTML = "";
  left.innerHTML = `
    <h2>Stack</h2>
    <h3>Working over LIFO</h3>
    <input type="text" id="stackInput" placeholder="Enter value to push :">
    <button onclick="pushStack()">Push</button>
    <button onclick="popStack()">Pop</button>
    <div id="size" style="margin-top: 28px; font-size: 30px"></div>
  `
  const s_right = document.createElement("div");
  s_right.className = "s_right";
  right.appendChild(s_right);

  s_right.innerHTML = `<div id="stackContainer" ></div>
  <div id="index" > <div class="c_node"></div> </div>
  <div style="margin-top: 28px; font-size: 30px "> <= Top of the stack </div>`
  stack = []; // reset
  c_stack = [-1];//reset
  renderStack(); // draw empty
}

function pushStack() {
  const input = document.getElementById("stackInput");
  if (input.value !== "") {
    stack.push(input.value);
    input.value = "";
    c_stack.push(stack.length - 1);
    renderStack();
  }
}

function popStack() {
  if (stack.length > 0) {
    const container = document.getElementById("stackContainer");
    const topNode = container.firstElementChild;
    if (topNode) {
      topNode.classList.add('popping');
      setTimeout(() => {
        stack.pop();
        c_stack.pop();
        renderStack();
      }, 400);
    } else {
      stack.pop();
      c_stack.pop();
      renderStack();
    }
  }
}










