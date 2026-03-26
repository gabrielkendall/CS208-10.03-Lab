document.addEventListener('DOMContentLoaded', domLoaded);

  // when document is loaded
  function domLoaded() {
    const addBtn = document.getElementById('addBtn');
    const input = document.getElementById('taskInput');

    addBtn.addEventListener('click', addBtnClick);

    input.addEventListener('keyup', function(event) {
      if (event.key === 'Enter') {
        addBtnClick();
      }
    });

    taskInput.focus();
  }

  // when input button is pressed or when Enter key is hit
  function addBtnClick() {
  const input = document.getElementById('taskInput');
  const text = input.value.trim();

    if (text !== '') {
      addTask(text);
      input.value = '';
    }

  input.focus();
}

  // Task is added to ordered list using input from taskInput
  function addTask(newTask) {
    const li = document.createElement('li');

    li.innerHTML = '<span class="task-text">' + newTask + '</span>' + '<button class="done-btn">&#10006;</button>';

    const ol = document.querySelector('ol');

    ol.appendChild(li);

    const doneButtons = document.querySelectorAll('.done-btn');
    const lastDoneButton = doneButtons[doneButtons.length - 1];
    lastDoneButton.addEventListener('click', removeTask);

    taskInput.focus();
  }

  // remove a task when X is hit
  function removeTask(event) {
    const li = event.target.parentNode;
    const ol = li.parentNode;
    ol.removeChild(li);
  }