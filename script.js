const projects = {
  northline: {
    title: 'Northline',
    image: 'assets/northline.jpg',
    alt: 'Горное шале среди заснеженных вершин',
    task: 'Представить сервис горных путешествий и помочь посетителю выбрать маршрут по сезону и уровню подготовки.',
    solution: 'Холодные фотографии передают масштаб гор. Карточка каждого маршрута объединяет длительность, сложность и высоту, чтобы варианты было проще сравнить.',
  },
  mono: {
    title: 'Mono Audio',
    image: 'assets/mono.jpg',
    alt: 'Графитовые наушники в фиолетовой подсветке',
    task: 'Представить новую модель беспроводных наушников и последовательно раскрыть её особенности.',
    solution: 'На первом экране — крупный план наушников. Далее лендинг ведёт от материалов и посадки к управлению и характеристикам.',
  },
};

const dialog = document.querySelector('#case-dialog');
const caseImage = document.querySelector('#case-image');

document.querySelectorAll('[data-case]').forEach((button) => {
  button.addEventListener('click', () => {
    const project = projects[button.dataset.case];
    caseImage.src = project.image;
    caseImage.alt = project.alt;
    document.querySelector('#case-title').textContent = project.title;
    document.querySelector('#case-task').textContent = project.task;
    document.querySelector('#case-solution').textContent = project.solution;
    dialog.showModal();
  });
});

dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

const brief = document.querySelector('#brief');
const projectType = document.querySelector('#kind');
const idea = document.querySelector('#idea');
const result = document.querySelector('#brief-result');
const briefText = document.querySelector('#brief-text');
const copyStatus = document.querySelector('#copy-status');

brief.hidden = false;
idea.addEventListener('input', () => idea.setCustomValidity(''));

brief.addEventListener('submit', (event) => {
  event.preventDefault();
  const description = idea.value.trim();
  if (!description) {
    idea.setCustomValidity('Коротко опишите идею проекта.');
    idea.reportValidity();
    return;
  }

  briefText.value = `Здравствуйте! Хочу обсудить проект.\n\nТип проекта: ${projectType.value}\nЗадача: ${description}`;
  copyStatus.textContent = '';
  result.hidden = false;
  briefText.focus();
});

document.querySelector('#copy-brief').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(briefText.value);
    copyStatus.textContent = 'Бриф скопирован.';
  } catch {
    briefText.focus();
    briefText.select();
    copyStatus.textContent = 'Текст выделен. Скопируйте его с клавиатуры или через меню.';
  }
});
