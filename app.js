'use strict';
(() => {
  const chapters = [...document.querySelectorAll('.chapter')];
  const ids = chapters.map(section => section.id);
  const links = [...document.querySelectorAll('[data-go]')];
  const sidebarLinks = [...document.querySelectorAll('.chapter-nav [data-go]')];
  const labels = ['Welcome','Introduction','Ingredients','Scenario','Portfolio','Values','Knowledge check','Complete'];
  const nextLabels = ["Let's get baking!","Show me the ingredients","Let's put this to the test","Time for a tasting","The icing on the cake","Take the quiz","Finish the course"];
  const progress = document.querySelector('#course-progress');
  const progressLabel = document.querySelector('#progress-label');
  const stageIndicator = document.querySelector('#stage-indicator');
  const back = document.querySelector('#back');
  const next = document.querySelector('#next');
  const stageNav = document.querySelector('#stage-nav');
  const storageKey = 'recipe-great-hire-v1';
  const defaultState = () => ({ ingredients: [], scenario: '', final: '' });
  let state = defaultState();
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey));
    if (saved && Array.isArray(saved.ingredients)) {
      state.ingredients = [...new Set(saved.ingredients.filter(v => Number.isInteger(v) && v >= 0 && v < 7))];
      if ('abcd'.includes(saved.scenario) && saved.scenario?.length === 1) state.scenario = saved.scenario;
      if ('abcd'.includes(saved.final) && saved.final?.length === 1) state.final = saved.final;
    }
  } catch (_) { /* session storage is optional */ }
  const save = () => { try { sessionStorage.setItem(storageKey, JSON.stringify(state)); } catch (_) {} };
  let current = 0;
  const updateAnchor = (anchor, id, label, arrow) => {
    anchor.dataset.go = id;
    anchor.href = '#' + id;
    anchor.textContent = '';
    const icon = document.createElement('span');
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = arrow;
    if (arrow === '←') anchor.append(icon, document.createTextNode(' ' + label));
    else anchor.append(document.createTextNode(label + ' '), icon);
  };
  const render = (id, focus = true) => {
    current = ids.indexOf(id);
    if (current < 0) current = 0;
    chapters.forEach((chapter, i) => { chapter.hidden = i !== current; });
    sidebarLinks.forEach((link, i) => {
      if (i === current) link.setAttribute('aria-current','step');
      else link.removeAttribute('aria-current');
    });
    progress.value = current;
    progressLabel.textContent = current === 0 ? 'Welcome' : current === 7 ? 'Complete' : 'Step ' + current + ' of 7';
    stageIndicator.textContent = labels[current];
    stageNav.hidden = current === 0;
    back.hidden = current === 0;
    next.hidden = current === ids.length - 1;
    if (current > 0) updateAnchor(back, ids[current - 1], 'Back', '←');
    if (current < ids.length - 1) updateAnchor(next, ids[current + 1], nextLabels[current], '→');
    document.title = (current === 0 ? 'A Recipe for a Great Hire' : chapters[current].dataset.title + ' | A Recipe for a Great Hire') + ' | Catherine Bordeau';
    if (focus) {
      window.scrollTo(0,0);
      chapters[current].querySelector('h1,h2').focus({preventScroll:true});
    }
    const selectedLink = sidebarLinks[current];
    const nav = selectedLink.parentElement;
    if (nav.scrollWidth > nav.clientWidth) {
      nav.scrollLeft = Math.max(0, selectedLink.offsetLeft - nav.offsetLeft - 20);
    }
  };
  const route = () => render(location.hash.slice(1), true);
  links.forEach(link => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    const id = link.dataset.go;
    if (!ids.includes(id)) return;
    if (location.hash === '#' + id) render(id);
    else location.hash = id;
  }));
  window.addEventListener('hashchange', route);
  const ingredientItems = [...document.querySelectorAll('.ingredient')];
  const updateIngredients = () => {
    document.querySelector('#ingredient-count').textContent = state.ingredients.length + ' of 7 ingredients explored';
  };
  ingredientItems.forEach((detail,i) => detail.addEventListener('toggle', () => {
    if (detail.open && !state.ingredients.includes(i)) {
      state.ingredients.push(i);
      updateIngredients();
      save();
    }
  }));
  const scenarioFeedback = {
    a: ["Not quite.","I know. It's tempting. Building the course is the fun part.","But we don't know enough about the problem yet."],
    b: ["Exactly!","I'd want to talk to the people who actually decorate the cakes.","Are the instructions clear? Is everyone using the same equipment? How are new employees taught? Do they have enough time to practice? Are different managers teaching different techniques?","I'd also want to look at customer feedback, existing training materials, and any available performance data.","We might discover that the employees already know what they're supposed to do. Something else might be getting in the way."],
    c: ["Not quite.","I fell asleep halfway through the title. Please don't do this to your bakery teams."],
    d: ["Not quite.","I respect your decision. Unfortunately, we still have a problem."]
  };
  const finalFeedback = ["Correct!","Before anyone questions the validity of this assessment, yes, I'm aware of its limitations.","I promise my actual assessments are better designed."];
  const showFeedback = (name, answer, store = true) => {
    const panel = document.querySelector('#' + name + '-feedback');
    const response = name === 'scenario' ? scenarioFeedback[answer] : finalFeedback;
    panel.replaceChildren();
    if (!answer || !response) {
      panel.classList.remove('correct');
      const p = document.createElement('p'); p.textContent = 'Choose an answer first.'; panel.append(p);
      return;
    }
    panel.classList.toggle('correct', name === 'final' || answer === 'b');
    const title = document.createElement('h4'); title.textContent = response[0]; panel.append(title);
    for (const content of response.slice(1)) {
      const p = document.createElement('p'); p.textContent = content; panel.append(p);
    }
    if (name === 'scenario') {
      document.querySelector('#scenario-next').hidden = false;
    }
    if (store) { state[name] = answer; save(); }
  };
  document.querySelector('#scenario-next').hidden = !state.scenario;
  for (const name of ['scenario','final']) {
    if (state[name]) {
      const selected = document.querySelector('input[name="' + name + '"][value="' + state[name] + '"]');
      if (selected) { selected.checked = true; showFeedback(name,state[name],false); }
    }
    document.querySelectorAll('input[name="' + name + '"]').forEach(input => input.addEventListener('change', () => {
      document.querySelector('#' + name + '-feedback').replaceChildren();
    }));
  }
  document.querySelectorAll('.check-answer').forEach(button => button.addEventListener('click', () => {
    const name = button.dataset.question;
    const answer = document.querySelector('input[name="' + name + '"]:checked');
    showFeedback(name, answer?.value);
  }));
  document.querySelector('#restart').addEventListener('click', () => {
    if (!confirm('Start the course over and clear your answers?')) return;
    state = defaultState(); save(); updateIngredients();
    ingredientItems.forEach(item => item.open = false);
    document.querySelectorAll('input[type="radio"]').forEach(input => input.checked = false);
    document.querySelectorAll('.feedback').forEach(panel => panel.replaceChildren());
    document.querySelector('#scenario-next').hidden = true;
    if (location.hash === '#welcome') render('welcome');
    else location.hash = 'welcome';
  });
  document.body.classList.add('enhanced');
  updateIngredients();
  render(location.hash.slice(1), false);
})();
