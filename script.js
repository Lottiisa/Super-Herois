async function processHeroes() {
  try {
    const response = await fetch('https://akabab.github.io/superhero-api/api/all.json');

    if (!response.ok) throw new Error("Erro ao carregar os dados da API");

    const heroes = await response.json();

    const container = document.querySelector('.cards-container');
    container.innerHTML = ''; // limpa cards antigos

    // 1) Lista de Alter Egos válidos
    const alterEgosList = heroes
      .map(h => h.biography.alterEgos)
      .filter(ego => {
        if (!ego) return false;
        const clean = ego.trim().toLowerCase().replace(/\./g, '');
        return clean !== "" && clean !== "no alter egos found";
      });

    // 2) Total de caracteres do First Appearance da Marvel
    const totalCharsFirstAppMarvel = heroes
      .filter(h => h.biography.publisher === 'Marvel Comics')
      .reduce((sum, h) => sum + (h.biography.firstAppearance || '').length, 0);

    // 3) Personagens DC
    const dcHeroes = heroes.filter(h => h.biography.publisher === 'DC Comics');

    // 4) Ordenados pelo nome
    const sortedByNameLength = [...heroes].sort((a, b) => a.name.length - b.name.length);

    // Função para criar múltiplos cards a partir de uma lista grande
    function createCardsFromList(titleEmoji, titleText, listItems, chunkSize = 15) {
      const chunks = [];
      for (let i = 0; i < listItems.length; i += chunkSize) {
        chunks.push(listItems.slice(i, i + chunkSize));
      }

      chunks.forEach((chunk, index) => {
        const card = document.createElement('div');
        card.classList.add('card');

        const title = document.createElement('h2');
        title.textContent = `${titleEmoji} ${titleText}${chunks.length > 1 ? ` ${index + 1}` : ''}`;
        card.appendChild(title);

        const ul = document.createElement('ul');
        chunk.forEach(item => {
          const li = document.createElement('li');
          li.textContent = item;
          ul.appendChild(li);
        });
        card.appendChild(ul);

        container.appendChild(card);
      });
    }

    // Cria cards
    createCardsFromList('🦸', 'Alter Egos', alterEgosList, 20);
    createCardsFromList('🔥', 'DC Heroes', dcHeroes.map(h => h.name), 15);
    createCardsFromList('⚡', 'Marvel Heroes - Total caracteres: ' + totalCharsFirstAppMarvel, [], 1); // card só com info
    createCardsFromList('🌟', 'Ordenados pelo Nome', sortedByNameLength.map(h => h.name), 15);

  } catch (err) {
    alert("Erro: " + err.message);
    console.error(err);
  }
}

document.getElementById("btnProcess").addEventListener("click", processHeroes);
