function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();
  
    if (taskText === "") {
      alert("Please enter a task!");
      return;
    }
  
    // Create elements
    const li = document.createElement("li");
  
    const span = document.createElement("span");
    span.textContent = taskText;
  
    span.addEventListener("click", () => {
      li.classList.toggle("done");
    });
  
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "X";
    removeBtn.className = "remove-btn";
    removeBtn.onclick = () => li.remove();
  
    // Append children
    li.appendChild(span);
    li.appendChild(removeBtn);
    document.getElementById("taskList").appendChild(li);
  
    // Reset input
    input.value = "";
  }
  