document.addEventListener('DOMContentLoaded', domLoaded);

  function domLoaded() {
    const addBtn = document.getElementById('addBtn');
    const input = document.getElementById('taskInput');

    addBtn.addEventListener('click', addBtnClick);

    // Add keyup handler
    input.addEventListener('keyup', function(event) {
      if (event.key === 'Enter') {
        addBtnClick();
      }
    });
  }

  function addBtnClick() {
  const input = document.getElementById('taskInput');
  const text = input.value.trim();

    if (text !== '') {
      addTask(text);
      input.value = '';
    }

  input.focus();
}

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

  function removeTask(event) {
    const li = event.target.parentNode;
    const ol = li.parentNode;
    ol.removeChild(li);
  }