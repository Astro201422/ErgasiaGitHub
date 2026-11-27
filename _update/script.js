const input = document.getElementById("newTask");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");
const counter = document.getElementById("counter");
const actions = document.getElementById("actions");

let tasks = [];

function render() {
  list.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.done) li.classList.add("done");

    const text = document.createElement("span");
    text.textContent = task.text;
    text.addEventListener("click", () => {
      task.done = !task.done;
      render();
    });

    const del = document.createElement("button");
    del.className = "del";
    del.textContent = "✕";
    del.addEventListener("click", () => {
      tasks.splice(index, 1);
      render();
    });

    li.append(text, del);
    list.appendChild(li);
  });

  const left = tasks.filter(t => !t.done).length;
  counter.textContent = tasks.length
    ? `Απομένουν ${left} από ${tasks.length} εργασίες`
    : "Δεν υπάρχουν εργασίες ακόμα.";

  // Κουμπί καθαρισμού ολοκληρωμένων
  actions.innerHTML = "";
  if (tasks.some(t => t.done)) {
    const clear = document.createElement("button");
    clear.textContent = "Καθαρισμός ολοκληρωμένων";
    clear.addEventListener("click", () => {
      tasks = tasks.filter(t => !t.done);
      render();
    });
    actions.appendChild(clear);
  }
}

function addTask() {
  const value = input.value.trim();
  if (!value) return;
  tasks.push({ text: value, done: false });
  input.value = "";
  render();
}

addBtn.addEventListener("click", addTask);
input.addEventListener("keydown", e => { if (e.key === "Enter") addTask(); });

render();
