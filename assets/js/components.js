async function loadPartial(path) {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Failed to load partial: ${path}`);
  }

  return response.text();
}

async function mountSharedComponents() {
  const navbarMount = document.getElementById('navbarMount');
  const footerMount = document.getElementById('footerMount');

  const tasks = [];

  if (navbarMount) {
    tasks.push(
      loadPartial('assets/partials/navbar.html').then((markup) => {
        navbarMount.innerHTML = markup;
      })
    );
  }

  if (footerMount) {
    tasks.push(
      loadPartial('assets/partials/footer.html').then((markup) => {
        footerMount.innerHTML = markup;
      })
    );
  }

  await Promise.all(tasks);
  document.dispatchEvent(new CustomEvent('shared-components:ready'));
}

window.sharedComponentsReady = mountSharedComponents().catch((error) => {
  console.error(error);
  document.dispatchEvent(new CustomEvent('shared-components:ready'));
});
