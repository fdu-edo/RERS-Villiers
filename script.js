async function chargerDonnees() {
    const response = await fetch("donnees.json");
    return await response.json();
}

document.addEventListener("DOMContentLoaded", async () => {
    const data = await chargerDonnees();

    // Remplir le titre et le résumé sur toutes les pages
    const accueil = data.Accueil?.[0] || {};
    if (document.getElementById("titre")) {
        document.getElementById("titre").textContent = accueil.Titre || "";
    }
    if (document.getElementById("resume")) {
        document.getElementById("resume").textContent = accueil.Résumé || accueil.Resume || "";
    }

    // Page d'accueil
    if (document.getElementById("liste-evenements")) {
        const liste = document.getElementById("liste-evenements");
        const evenements = data.Événements || data.Evenements || [];

        evenements.sort((a, b) => new Date(a.Date) - new Date(b.Date));

        evenements.forEach(ev => {
            const li = document.createElement("li");
            li.innerHTML = `<strong>${ev.Nom}</strong><br>${ev.Date} — ${ev.Lieu || ""}`;
            liste.appendChild(li);
        });
    }

    // Page Propositions
    if (document.getElementById("liste-propositions")) {
        const liste = document.getElementById("liste-propositions");
        const propositions = data.Propositions || [];

        propositions.forEach(p => {
            const li = document.createElement("li");
            li.innerHTML = `
                <div class="meta">Par <strong>${p.Prenom}</strong> — publié le ${p.Publication}</div>
                <strong>${p.Titre}</strong><br>
                ${p.Description || ""}
            `;
            liste.appendChild(li);
        });
    }

    // Page Demandes
    if (document.getElementById("liste-demandes")) {
        const liste = document.getElementById("liste-demandes");
        const demandes = data.Demandes || [];

        demandes.forEach(d => {
            const li = document.createElement("li");
            li.innerHTML = `
                <div class="meta">Par <strong>${d.Prenom}</strong> — publié le ${d.Publication}</div>
                <strong>${d.Titre}</strong><br>
                ${d.Description || ""}
            `;
            liste.appendChild(li);
        });
    }
});