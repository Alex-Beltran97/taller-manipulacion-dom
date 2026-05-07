const _input = document.querySelector('#task-input');
const _btnAgregar = document.querySelector('#add-task-btn');
const _contenedorTareas = document.querySelector('#task-list');
const _tareas = document.querySelectorAll('.tarea');

_btnAgregar.addEventListener('click', () => {
  const inputValue = _input.value;

  const nuevaTareaBtn = document.createElement('button');
  const nuevaTareaBtnDelete = document.createElement('button');
  const nuevaTareaBtnIcon = document.createElement('i');
  const nuevaTareaLi = document.createElement('li');

  nuevaTareaBtnDelete.innerHTML = '🗑️';

  nuevaTareaBtn.classList.add('check-btn', 'text-slate-400', 'hover:text-green-500');
  nuevaTareaBtnIcon.classList.add('fas', 'fa-check-circle');
  nuevaTareaBtnDelete.classList.add("tarea", `tarea-${inputValue}`);
  nuevaTareaBtn.appendChild(nuevaTareaBtnIcon);

  nuevaTareaLi.innerHTML = inputValue;
  nuevaTareaLi.appendChild(nuevaTareaBtn);
  nuevaTareaLi.appendChild(nuevaTareaBtnDelete);

  _contenedorTareas.appendChild(nuevaTareaLi);

  _input.value = '';
});

document.addEventListener('click', (event) => {
  const target = event.target;
  if (target.classList.contains('tarea')) {
    target.parentElement.remove();
  }
});

