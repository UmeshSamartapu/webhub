// Protect home page
if (!localStorage.getItem("auth")) {
  window.location = "index.html";
}

// Logout
document.getElementById("logout").onclick = () => {
  localStorage.removeItem("auth");
  window.location = "index.html";
};

const domainsDiv = document.getElementById("domains");
let domains = JSON.parse(localStorage.getItem("domains")) || {};

function renderDomains() {
  domainsDiv.innerHTML = "";
  Object.keys(domains).forEach(domain => {
    const domainBox = document.createElement("div");
    domainBox.className = "domain";

    const title = document.createElement("h3");
    title.textContent = domain;

    const siteList = document.createElement("div");
    domains[domain].forEach((site, i) => {
      const div = document.createElement("div");
      div.className = "website";
      div.innerHTML = `<a href="${site.url}" target="_blank">${site.name}</a>
        <button onclick="removeSite('${domain}', ${i})">❌</button>`;
      siteList.appendChild(div);
    });

    const addSection = document.createElement("div");
    addSection.innerHTML = `
      <input placeholder="Site Name" id="name-${domain}" />
      <input placeholder="URL" id="url-${domain}" />
      <button onclick="addSite('${domain}')">Add</button>
      <button onclick="removeDomain('${domain}')">🗑️ Remove Domain</button>
    `;

    domainBox.append(title, siteList, addSection);
    domainsDiv.appendChild(domainBox);
  });

  localStorage.setItem("domains", JSON.stringify(domains));
}

function addDomain() {
  const name = document.getElementById("domainName").value.trim();
  if (!name) return alert("Enter a domain name!");
  if (!domains[name]) domains[name] = [];
  document.getElementById("domainName").value = "";
  renderDomains();
}

function addSite(domain) {
  const name = document.getElementById(`name-${domain}`).value.trim();
  const url = document.getElementById(`url-${domain}`).value.trim();
  if (!name || !url) return alert("Enter both name and URL!");
  domains[domain].push({ name, url });
  renderDomains();
}

function removeSite(domain, index) {
  domains[domain].splice(index, 1);
  renderDomains();
}

function removeDomain(domain) {
  if (confirm(`Delete ${domain}?`)) {
    delete domains[domain];
    renderDomains();
  }
}

renderDomains();
