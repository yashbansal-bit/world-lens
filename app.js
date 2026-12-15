const countries = [
  {
    name: "Japan", region: "Asia", capital: "Tokyo", population: "124 million",
    area: "377,975 km²", language: "Japanese",
    focus: "technology and tradition",
    description: "Japan is an island nation known for its blend of ancient traditions and advanced technology, distinctive seasons, literature, and art.",
    history: "Early Japanese states developed in the first millennium CE. Samurai rule ended with the Meiji Restoration in 1868, when Japan rapidly modernized.",
    culture: "Traditional arts include tea ceremony, ikebana, kabuki, calligraphy, and martial arts. Contemporary culture is influential through animation, manga, cuisine, and fashion.",
    economy: "A major industrial and technology economy, with strengths in automobiles, electronics, robotics, machinery, and precision manufacturing.",
    landmarks: "Mount Fuji, Kyoto's temples, Hiroshima Peace Memorial, the Torii gates at Fushimi Inari, and Osaka Castle.",
    fact: "Japan consists of thousands of islands, with Honshu, Hokkaido, Kyushu, and Shikoku as the four largest.",
    background: "Japan developed under imperial and shogunal systems. Isolation ended in the 1850s, and the Meiji state rapidly modernized.",
    events: [["1868", "Meiji Restoration"], ["1947", "Postwar Constitution enacted"], ["1964", "Tokyo hosted the Olympics"], ["2011", "Great East Japan Earthquake and tsunami"]],
    policies: "Constitutional monarchy, pacifist defense commitments, innovation policy, aging-society support, disaster preparedness, and carbon reduction.",
    tensions: "Relations with China and South Korea, territorial disputes, demographic decline, energy dependence, and disaster vulnerability.",
    topics: ["Shinto and Buddhism", "Samurai history", "Meiji modernization", "Population aging", "Regional security"],
    brief: "Japan should address demographic decline and labor shortages while strengthening disaster resilience, energy security, innovation, and regional diplomacy.",
    image: "https://flagcdn.com/w640/jp.png"
  },
  {
    name: "Brazil", region: "South America", capital: "Brasília", population: "203 million",
    area: "8.51 million km²", language: "Portuguese",
    focus: "biodiversity and culture",
    description: "Brazil is the largest country in South America, shaped by Indigenous, African, European, and modern influences and home to much of the Amazon.",
    history: "Indigenous peoples lived across the territory for thousands of years before Portuguese colonization began in 1500. Brazil became independent in 1822.",
    culture: "Brazilian culture combines Indigenous, Portuguese, African, and immigrant influences. Music and dance include samba, bossa nova, and forró.",
    economy: "A major producer of soybeans, coffee, iron ore, and meat. Aerospace, energy, agriculture, and services are important parts of the economy.",
    landmarks: "Amazon rainforest, Christ the Redeemer, Iguaçu Falls, Brasília's modernist architecture, and Pelourinho in Salvador.",
    fact: "Brazil contains about 60 percent of the Amazon rainforest.",
    background: "Indigenous societies were established before Portuguese colonization in 1500. Brazil became a republic after the monarchy fell in 1889.",
    events: [["1822", "Independence declared"], ["1888", "Slavery abolished"], ["1985", "Return to civilian rule"], ["1988", "Current constitution adopted"]],
    policies: "Federal presidential government, social inclusion programs, Amazon protection, agricultural development, public health, and regional diplomacy.",
    tensions: "Amazon deforestation, Indigenous land rights, unequal wealth, drug-related violence, and pressures between economic growth and conservation.",
    topics: ["Amazon", "Afro-Brazilian history", "Urban inequality", "Indigenous peoples", "Democratic development"],
    brief: "Brazil must connect Amazon protection with Indigenous rights and sustainable livelihoods while addressing inequality, public security, and infrastructure.",
    image: "https://flagcdn.com/w640/br.png"
  },
  {
    name: "Italy", region: "Europe", capital: "Rome", population: "59 million",
    area: "301,340 km²", language: "Italian",
    focus: "art and heritage",
    description: "Italy has a central place in European history, from the Roman Empire and Renaissance to influential art, architecture, food, and regional traditions.",
    history: "Ancient Rome grew into a vast empire. After centuries of separate kingdoms and city-states, Italy became a unified nation in 1861.",
    culture: "Italy is famous for regional cuisines, opera, design, cinema, festivals, and Renaissance art. Local identities remain strong across regions.",
    economy: "A major European economy with strengths in machinery, fashion, tourism, vehicles, food products, and luxury goods.",
    landmarks: "The Colosseum, Venice canals, Pompeii, Florence's cathedrals and museums, and the Amalfi Coast.",
    fact: "Italy has more UNESCO World Heritage properties than almost any other country.",
    background: "Ancient Rome and later city-state rivalries shaped Italy. Unification joined separate political territories in the nineteenth century.",
    events: [["753 BCE", "Traditional foundation of Rome"], ["27 BCE", "Roman Empire began under Augustus"], ["1861", "Kingdom of Italy proclaimed"], ["1946", "Republic established"]],
    policies: "Parliamentary democracy, European Union integration, regional administration, cultural preservation, tourism regulation, and clean-energy targets.",
    tensions: "North-south economic inequality, migration across the Mediterranean, public debt, regional autonomy, and climate impacts on coasts.",
    topics: ["Roman history", "Renaissance", "Catholicism", "Migration", "Regional identity"],
    brief: "Italy should combine sustainable tourism and cultural protection with digital modernization, northern-southern economic integration, and Mediterranean migration cooperation.",
    image: "https://flagcdn.com/w640/it.png"
  },
  {
    name: "Egypt", region: "Africa", capital: "Cairo", population: "112 million",
    area: "1.01 million km²", language: "Arabic",
    focus: "ancient civilization",
    description: "Egypt is closely associated with ancient pharaohs, monumental pyramids, hieroglyphic writing, and the Nile River, which sustained its civilization.",
    history: "Ancient Egypt developed along the Nile more than 5,000 years ago and became known for pharaohs, pyramids, writing, and monumental engineering.",
    culture: "Modern Egypt combines Arab, African, Mediterranean, Coptic, and Islamic traditions. Cairo is a major center for Arabic literature and film.",
    economy: "Agriculture, tourism, trade through the Suez Canal, manufacturing, natural gas, and remittances are important economic sectors.",
    landmarks: "Giza pyramids, the Sphinx, Luxor Temple, Valley of the Kings, Abu Simbel, and the Grand Egyptian Museum.",
    fact: "Nearly all Egyptians live within a short distance of the Nile River and its fertile delta.",
    background: "Ancient Egyptian civilization grew around the Nile. Modern Egypt emerged through Ottoman rule, European influence, revolution, and the 1952 republic.",
    events: [["c. 3100 BCE", "Upper and Lower Egypt unified"], ["1922", "Independence from Britain"], ["1952", "Republic established"], ["1979", "Peace treaty with Israel"], ["2011", "January uprising"]],
    policies: "Presidential government, economic diversification, Suez Canal investment, renewable energy, tourism management, and food and water security planning.",
    tensions: "Nile water security, regional conflict, urban unemployment, population growth, and pressure on public resources.",
    topics: ["Ancient Egypt", "Arab and African identity", "Islam and Coptic Christianity", "Nile diplomacy", "Modern revolution"],
    brief: "Egypt should expand productive jobs and water-efficient agriculture while protecting cultural heritage and strengthening cooperation over Nile and regional security.",
    image: "https://flagcdn.com/w640/eg.png"
  },
  {
    name: "India", region: "Asia", capital: "New Delhi", population: "1.43 billion",
    area: "3.287 million km²", language: "Hindi and 21 others",
    focus: "history and diversity",
    description: "India is a diverse nation with ancient civilizations, major religious traditions, dozens of languages, varied landscapes, and a growing technology sector.",
    background: "Human settlement and ancient urban cultures developed across the subcontinent. Modern India emerged after independence from British rule in 1947.",
    events: [["1947", "Independence and Partition"], ["1950", "Constitution and republic"], ["1991", "Economic liberalization"], ["2016", "Goods and Services Tax reform announced"]],
    policies: "Federal democracy, economic reform, digital public infrastructure, renewable energy expansion, and a non-aligned but increasingly multi-partnership foreign policy.",
    tensions: "Border disputes with China and Pakistan, Himalayan water security, regional inequality, and sensitive relations around language and religion.",
    topics: ["Ancient civilizations", "Religious diversity", "Caste", "Federalism", "Demographic change"],
    brief: "India's central policy challenge is sustaining rapid growth while expanding quality education, healthcare, clean energy, and infrastructure across a highly diverse federal system.",
    image: "https://flagcdn.com/w640/in.png"
  },
  {
    name: "Kenya", region: "Africa", capital: "Nairobi", population: "55 million",
    area: "580,367 km²", language: "Swahili and English",
    focus: "wildlife and conservation",
    description: "Kenya is known for East African savannas, wildlife migrations, conservation efforts, rich cultural diversity, and the Great Rift Valley.",
    background: "Home to many peoples and early human fossil sites, Kenya became a British colony in the late nineteenth century and gained independence in 1963.",
    events: [["1963", "Independence"], ["1992", "Multiparty politics restored"], ["2010", "New constitution adopted"], ["2021", "Launch of biodiversity commitments"]],
    policies: "Constitutional devolution, public health investment, climate adaptation, renewable energy, tourism regulation, and regional trade integration.",
    tensions: "Election-related division, drought and land pressure, wildlife-human conflict, and management of the Tana and Nile River systems.",
    topics: ["Wildlife", "Indigenous and ethnic diversity", "Swahili coast", "Climate", "East African integration"],
    brief: "Kenya should balance wildlife protection and tourism revenue with drought resilience, fair distribution of devolved public services, and urban employment.",
    image: "https://flagcdn.com/w640/ke.png"
  },
  {
    name: "France", region: "Europe", capital: "Paris", population: "68 million",
    area: "551,695 km²", language: "French",
    focus: "culture and philosophy",
    description: "France has influenced art, philosophy, science, fashion, and ideas about rights and citizenship, while maintaining varied regional cultures.",
    background: "France developed from medieval kingdoms into a major European state. The Revolution of 1789 transformed ideas of sovereignty and citizenship.",
    events: [["1789", "French Revolution began"], ["1945", "Postwar Fourth Republic formed"], ["1958", "Fifth Republic established"], ["2002", "Euro entered circulation"]],
    policies: "Centralized public administration, social welfare, nuclear and renewable energy planning, cultural protection, and a strong European Union role.",
    tensions: "Integration and secularism, overseas territory relations, migration, agricultural policy, and differences over European strategic independence.",
    topics: ["Enlightenment", "Revolution", "Secularism", "European Union", "Colonial legacies"],
    brief: "France's policy priorities include reconciling social cohesion and secularism, accelerating the green transition, and preserving influence within a changing Europe.",
    image: "https://flagcdn.com/w640/fr.png"
  },
  {
    name: "Australia", region: "Oceania", capital: "Canberra", population: "26 million",
    area: "7.69 million km²", language: "English",
    focus: "Indigenous history and ecosystems",
    description: "Australia has one of the world's oldest Indigenous cultures, unique wildlife, vast deserts, coastal cities, and several distinct ecosystems.",
    background: "Aboriginal peoples maintained societies across the continent for at least 60,000 years. British colonization began in 1788 and federation occurred in 1901.",
    events: [["1788", "British settlement began"], ["1901", "Federation"], ["1967", "Referendum expanded Commonwealth powers"], ["2023", "Voice referendum held"]],
    policies: "Constitutional monarchy, Indigenous reconciliation efforts, climate adaptation, water management, resource exports, and Indo-Pacific partnerships.",
    tensions: "Indigenous treaty and land issues, wildfire and drought risks, Great Barrier Reef protection, migration policy, and regional security.",
    topics: ["Aboriginal culture", "Colonial history", "Ecology", "Migration", "Pacific relations"],
    brief: "Australia should integrate Indigenous knowledge, climate adaptation, ecological protection, and inclusive constitutional reform with its economic and regional priorities.",
    image: "https://flagcdn.com/w640/au.png"
  },
  {
    name: "Canada", region: "North America", capital: "Ottawa", population: "40 million",
    area: "9.984 million km²", language: "English and French",
    focus: "multicultural identity",
    description: "Canada is a large multicultural country shaped by Indigenous nations, French and British histories, immigration, and vast natural landscapes.",
    background: "Indigenous nations existed across the territory for millennia. French and British colonization led to confederation in 1867 and increasing legal sovereignty.",
    events: [["1867", "Confederation"], ["1965", "Current maple leaf flag adopted"], ["1982", "Constitution Act and Charter"], ["1999", "Nunavut established"]],
    policies: "Federalism, bilingual public institutions, multicultural immigration, Indigenous reconciliation, universal healthcare, and climate regulation.",
    tensions: "Indigenous land rights and reconciliation, Arctic sovereignty, provincial-federal relations, housing costs, immigration capacity, and energy transition.",
    topics: ["Indigenous nations", "Bilingualism", "Immigration", "Arctic policy", "Federalism"],
    brief: "Canada's policy challenge is delivering affordable housing and public services while advancing reconciliation, Arctic stewardship, and a credible clean-energy transition.",
    image: "https://flagcdn.com/w640/ca.png"
  }
];

const regions = ["All regions", "Africa", "Asia", "Europe", "North America", "South America", "Oceania"];
const countryNames = ["Afghanistan","Albania","Algeria","Andorra","Angola","Antigua and Barbuda","Argentina","Armenia","Australia","Austria","Azerbaijan","Bahamas","Bahrain","Bangladesh","Barbados","Belarus","Belgium","Belize","Benin","Bhutan","Bolivia","Bosnia and Herzegovina","Botswana","Brazil","Brunei","Bulgaria","Burkina Faso","Burundi","Cabo Verde","Cambodia","Cameroon","Canada","Central African Republic","Chad","Chile","China","Colombia","Comoros","Costa Rica","Croatia","Cuba","Cyprus","Czechia","Democratic Republic of the Congo","Denmark","Djibouti","Dominica","Dominican Republic","Ecuador","Egypt","El Salvador","Equatorial Guinea","Eritrea","Estonia","Eswatini","Ethiopia","Fiji","Finland","France","Gabon","Gambia","Georgia","Germany","Ghana","Greece","Grenada","Guatemala","Guinea","Guinea-Bissau","Guyana","Haiti","Honduras","Hungary","Iceland","India","Indonesia","Iran","Iraq","Ireland","Israel","Italy","Ivory Coast","Jamaica","Japan","Jordan","Kazakhstan","Kenya","Kiribati","Kuwait","Kyrgyzstan","Laos","Latvia","Lebanon","Lesotho","Liberia","Libya","Liechtenstein","Lithuania","Luxembourg","Madagascar","Malawi","Malaysia","Maldives","Mali","Malta","Marshall Islands","Mauritania","Mauritius","Mexico","Micronesia","Moldova","Monaco","Mongolia","Montenegro","Morocco","Mozambique","Myanmar","Namibia","Nauru","Nepal","Netherlands","New Zealand","Nicaragua","Niger","Nigeria","North Korea","North Macedonia","Norway","Oman","Pakistan","Palau","Palestine","Panama","Papua New Guinea","Paraguay","Peru","Philippines","Poland","Portugal","Qatar","Republic of the Congo","Romania","Russia","Rwanda","Saint Kitts and Nevis","Saint Lucia","Saint Vincent and the Grenadines","Samoa","San Marino","Sao Tome and Principe","Saudi Arabia","Senegal","Serbia","Seychelles","Sierra Leone","Singapore","Slovakia","Slovenia","Solomon Islands","Somalia","South Africa","South Korea","South Sudan","Spain","Sri Lanka","Sudan","Suriname","Sweden","Switzerland","Syria","Taiwan","Tajikistan","Tanzania","Thailand","Timor-Leste","Togo","Tonga","Trinidad and Tobago","Tunisia","Turkey","Turkmenistan","Tuvalu","Uganda","Ukraine","United Arab Emirates","United Kingdom","United States","Uruguay","Uzbekistan","Vanuatu","Vatican City","Venezuela","Vietnam","Yemen","Zambia","Zimbabwe"];
let activeRegion = "All regions";
let saved = new Set();
let selectedCountry = null;

const grid = document.querySelector("#countryGrid");
const regionList = document.querySelector("#regionList");
const searchInput = document.querySelector("#searchInput");
const detailPanel = document.querySelector("#detailPanel");
const chatPanel = document.querySelector("#chatPanel");

function renderRegions() {
  regionList.innerHTML = regions.map(region =>
    `<button class="region-button ${region === activeRegion ? "active" : ""}" data-region="${region}">${region}</button>`
  ).join("");
}

function renderCountries() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = countries.filter(country =>
    (activeRegion === "All regions" || country.region === activeRegion) &&
    (country.name.toLowerCase().includes(query) || country.region.toLowerCase().includes(query))
  );

  grid.innerHTML = filtered.map(country => `
    <div class="country-card" data-country="${country.name}" role="button" tabindex="0" aria-label="Explore ${country.name}">
      <img src="${country.image}" alt="${country.name}" />
      <button class="save-card ${saved.has(country.name) ? "saved" : ""}" data-save="${country.name}" aria-label="Save ${country.name}">
        ${saved.has(country.name) ? "♥" : "♡"}
      </button>
      <div class="card-info">
        <h3>${country.name}</h3>
        <p>${country.region} · ${country.focus}</p>
      </div>
    </div>
  `).join("");

  if (!filtered.length) grid.innerHTML = '<p style="color:#748078;font-size:13px">No countries match your search.</p>';
}

function showDetail(countryName) {
  const country = countries.find(item => item.name === countryName);
  if (!country) return;
  selectedCountry = country;
  detailPanel.className = "detail-panel open";
  detailPanel.innerHTML = `
    <div class="detail-hero">
      <img src="${country.image}" alt="${country.name}" />
      <div class="detail-save-label">${country.region}</div>
    </div>
    <div class="detail-main">
      <h2>${country.name}</h2>
      <p class="detail-region">Capital: ${country.capital} · ${country.focus}</p>
      <div class="fact-grid">
        <div class="fact"><span>Population</span><strong>${country.population}</strong></div>
        <div class="fact"><span>Area</span><strong>${country.area}</strong></div>
        <div class="fact"><span>Language</span><strong>${country.language}</strong></div>
      </div>
      <div class="detail-tabs" role="tablist">
        <button class="detail-tab active" data-tab="about">About</button>
        <button class="detail-tab" data-tab="events">Major events</button>
        <button class="detail-tab" data-tab="topics">Topics</button>
        <button class="detail-tab" data-tab="policies">Policies</button>
        <button class="detail-tab" data-tab="brief">Policy brief</button>
      </div>
      <div class="detail-copy" id="detailCopy"></div>
    </div>
  `;

  const detailCopy = detailPanel.querySelector("#detailCopy");
  const eventList = (country.events || []).map(([date, text]) =>
    `<li><time>${date}</time><span>${text}</span></li>`
  ).join("");
  const topicList = (country.topics || ["Culture", "Geography", "History", "Economy", "Public policy"])
    .map(topic => `<span class="topic-chip">${topic}</span>`).join("");

  const tabContent = {
    about: `
      <p class="detail-description"><strong>Overview</strong><br>${country.description}</p>
      <p class="detail-description"><strong>Background</strong><br>${country.background}</p>
      <p class="detail-description"><strong>Geographical tensions</strong><br>${country.tensions}</p>
    `,
    events: `<ol class="timeline">${eventList}</ol>`,
    topics: `
      <div class="topic-chips">${topicList}</div>
      <p class="detail-description">${country.description} Key humanities themes include ${(country.topics || ["Culture", "Geography", "History", "Economy", "Public policy"]).join(", ").toLowerCase()}.</p>
    `,
    policies: `
      <p class="detail-description"><strong>Policy landscape</strong><br>${country.policies}</p>
      <p class="detail-description"><strong>Geography and security</strong><br>${country.tensions}</p>
    `,
    brief: `
      <article class="policy-brief">
        <p class="brief-kicker">POLICY BRIEF · ${country.name.toUpperCase()}</p>
        <h3>${country.focus[0].toUpperCase() + country.focus.slice(1)}: a human perspective</h3>
        <p>${country.brief}</p>
        <h4>Key evidence</h4>
        <ul><li>Population: ${country.population}</li><li>Area: ${country.area}</li><li>Major policy themes: ${country.policies}</li></ul>
        <h4>Recommendations</h4>
        <p>Use integrated, locally informed policy that protects civil rights, improves public services, and accounts for geographic and historical inequalities.</p>
      </article>
    `
  };

  detailCopy.innerHTML = tabContent.about;
  detailPanel.querySelectorAll(".detail-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      detailPanel.querySelectorAll(".detail-tab").forEach(item => item.classList.remove("active"));
      tab.classList.add("active");
      detailCopy.innerHTML = tabContent[tab.dataset.tab];
    });
  });
  detailPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

regionList.addEventListener("click", event => {
  const button = event.target.closest("[data-region]");
  if (!button) return;
  activeRegion = button.dataset.region;
  document.querySelector("#viewTitle").textContent = activeRegion === "All regions" ? "Discover a country" : activeRegion;
  renderRegions();
  renderCountries();
});

grid.addEventListener("click", event => {
  const saveButton = event.target.closest("[data-save]");
  if (saveButton) {
    event.stopPropagation();
    const name = saveButton.dataset.save;
    saved.has(name) ? saved.delete(name) : saved.add(name);
    renderCountries();
    return;
  }
  const card = event.target.closest("[data-country]");
  if (card) showDetail(card.dataset.country);
});
grid.addEventListener("keydown", event => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest("[data-country]");
  if (card) {
    event.preventDefault();
    showDetail(card.dataset.country);
  }
});

searchInput.addEventListener("input", renderCountries);

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    if (button.dataset.view === "saved") {
      activeRegion = "All regions";
      searchInput.value = "";
      document.querySelector("#viewTitle").textContent = "Saved countries";
      renderRegions();
      const savedCountries = countries.filter(country => saved.has(country.name));
      grid.innerHTML = savedCountries.length ? savedCountries.map(country => `
        <div class="country-card" data-country="${country.name}" role="button" tabindex="0">
          <img src="${country.image}" alt="${country.name}" />
          <button class="save-card saved" data-save="${country.name}" aria-label="Remove ${country.name}">♥</button>
          <div class="card-info"><h3>${country.name}</h3><p>${country.region} · ${country.focus}</p></div>
        </div>
      `).join("") : '<p style="color:#748078;font-size:13px">You have not saved any countries yet.</p>';
    } else {
      document.querySelector("#viewTitle").textContent = "Discover a country";
      renderCountries();
    }
  });
});

document.querySelector("#chatToggle").addEventListener("click", () => chatPanel.classList.toggle("open"));
document.querySelector("#closeChat").addEventListener("click", () => chatPanel.classList.remove("open"));

const accountModal = document.querySelector("#accountModal");
document.querySelector("#accountButton").addEventListener("click", () => {
  const accountLabel = document.querySelector("#accountLabel");
  if (accountLabel.textContent !== "Sign in") {
    window.location.href = "/api/auth/logout";
    return;
  }
  accountModal.hidden = false;
});
document.querySelector("#accountModalClose").addEventListener("click", () => {
  accountModal.hidden = true;
});
accountModal.addEventListener("click", event => {
  if (event.target === accountModal) accountModal.hidden = true;
});
document.querySelector("#googleSignIn").addEventListener("click", () => {
  window.location.href = "/api/auth/google";
});

async function loadAccount() {
  try {
    const response = await fetch("/api/auth/me");
    if (!response.ok) return;
    const data = await response.json();
    if (data.user) {
      document.querySelector("#accountLabel").textContent = data.user.name.split(" ")[0];
      document.querySelector("#accountModal").hidden = true;
    }
  } catch {
    // The static preview can run without serverless authentication APIs.
  }
}

const modalBackdrop = document.querySelector("#modalBackdrop");
document.querySelector("#aboutButton").addEventListener("click", () => {
  modalBackdrop.hidden = false;
});
document.querySelector("#modalClose").addEventListener("click", () => {
  modalBackdrop.hidden = true;
});
modalBackdrop.addEventListener("click", event => {
  if (event.target === modalBackdrop) modalBackdrop.hidden = true;
});

const chatMessages = document.querySelector("#chatMessages");
const chatInput = document.querySelector("#chatInput");
const chatHistory = [];

function addMessage(text, sender, source = null) {
  const message = document.createElement("div");
  message.className = `message ${sender}`;
  message.textContent = text;
  if (source) {
    const sourceLink = document.createElement("a");
    sourceLink.href = source;
    sourceLink.target = "_blank";
    sourceLink.rel = "noopener";
    sourceLink.textContent = "Source";
    sourceLink.style.display = "block";
    sourceLink.style.marginTop = "8px";
    message.appendChild(sourceLink);
  }
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

async function answerQuestion(question) {
  const text = question.toLowerCase();
  if (/^(hi|hello|hey|good (morning|afternoon|evening))[!.,\s]*$/.test(text)) {
    return "Hello! I am Atlas. Ask me about any country, compare countries, or ask a general knowledge question.";
  }
  if (/which country.*pyramid|egypt/.test(text)) return "Egypt is famous for the pyramids of Giza and ancient Egyptian civilization.";

  const found = countries.find(country => text.includes(country.name.toLowerCase()));
  if (found) {
    if (/capital/.test(text)) return `The capital of ${found.name} is ${found.capital}.`;
    if (/population|people/.test(text)) return `${found.name} has approximately ${found.population} people.`;
    if (/area|big|size/.test(text)) return `${found.name} covers about ${found.area}.`;
    if (/language|speak/.test(text)) return `The main language in ${found.name} is ${found.language}.`;
    if (/history|background|independ/.test(text)) return found.background;
    if (/event|timeline|when|date/.test(text)) return `${found.name} major events include ${(found.events || []).map(([date, text]) => `${date}: ${text}`).join("; ")}.`;
    if (/policy|government|brief/.test(text)) return `Policy overview: ${found.policies} Policy brief: ${found.brief}`;
    if (/tension|border|conflict|geograph/.test(text)) return `${found.name} has these geographical or geopolitical tensions: ${found.tensions}`;
    if (/topic|culture|religion|economy/.test(text)) return `${found.name} can be studied through these topics: ${(found.topics || ["culture", "history", "geography", "economy"]).join(", ")}. ${found.description}`;
    if (/focus|known|culture|history|econom/.test(text)) return `${found.name} is especially known for ${found.focus}. ${found.description}`;
    return `${found.name} — capital: ${found.capital}; population: ${found.population}; area: ${found.area}. ${found.description}`;
  }

  try {
    const dynamicName = countryNames.find(name => text.includes(name.toLowerCase()));
    if (!dynamicName) throw new Error("No country named");
    const wikiName = encodeURIComponent(dynamicName.replace(/ /g, "_"));
    const response = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${wikiName}`);
    if (response.ok) {
      const summary = await response.json();
      return `${summary.title}: ${summary.extract}`;
    }
  } catch {
    // Keep the existing local guide response.
  }

  if (/capital/.test(text)) return "Try asking: “What is the capital of Japan?”";
  if (/largest/.test(text)) return "Among the countries in this guide, Brazil is much larger in area than Japan or Italy, while Australia and Canada are also among the world's largest countries.";
  if (/africa/.test(text)) return "This guide includes Egypt and Kenya, both in Africa. Ask me about either country for more detail.";
  if (/asia/.test(text)) return "This guide includes Japan and India in Asia.";
  return "I can answer from the country information on this page. Try a name such as Japan, Brazil, Egypt, India, or Kenya.";
}

document.querySelector("#chatForm").addEventListener("submit", event => {
  event.preventDefault();
  const question = chatInput.value.trim();
  if (!question) return;
  addMessage(question, "user");
  chatHistory.push({ role: "user", text: question });
  chatInput.value = "";
  window.setTimeout(async () => {
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: question,
          country: selectedCountry,
          history: chatHistory.slice(-10, -1)
        })
      });
      if (response.ok) {
        const data = await response.json();
        addMessage(data.answer, "bot", data.source);
        chatHistory.push({ role: "assistant", text: data.answer });
        return;
      }
    } catch {
      // Use the built-in guide when the preview is not running through Vercel.
    }
    addMessage(await answerQuestion(question), "bot");
  }, 350);
});

document.querySelector("#chatSuggestions").addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  chatInput.value = button.textContent;
  document.querySelector("#chatForm").requestSubmit();
});

renderRegions();
renderCountries();
loadAccount();
