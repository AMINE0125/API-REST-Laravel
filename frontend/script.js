const API_URL = "http://127.0.0.1:8000/api/livres";

const livreForm = document.getElementById("livreForm");
const livresTable = document.getElementById("livresTable");
const message = document.getElementById("message");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");

async function chargerLivres() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Impossible de charger les livres.");
        }

        const livres = await response.json();

        livresTable.innerHTML = "";

        livres.forEach(livre => {
            const ligne = document.createElement("tr");

            ligne.innerHTML = `
                <td>${livre.id}</td>
                <td>${echapperHTML(livre.titre)}</td>
                <td>${echapperHTML(livre.auteur)}</td>
                <td>${livre.prix}</td>
                <td>${livre.quantite}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="modifierLivre(${livre.id})">
                        Modifier
                    </button>
                    <button class="btn btn-danger btn-sm" onclick="supprimerLivre(${livre.id})">
                        Supprimer
                    </button>
                </td>
            `;

            livresTable.appendChild(ligne);
        });

    } catch (error) {
        afficherMessage(error.message, "danger");
    }
}

function echapperHTML(valeur) {
    return String(valeur).replace(/[&<>"']/g, caractere => {
        const caracteres = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return caracteres[caractere];
    });
}

function afficherMessage(texte, type) {
    message.innerHTML = `
        <div class="alert alert-${type}">
            ${echapperHTML(texte)}
        </div>
    `;
}

livreForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const id = document.getElementById("livreId").value;

    const livre = {
        titre: document.getElementById("titre").value.trim(),
        auteur: document.getElementById("auteur").value.trim(),
        prix: document.getElementById("prix").value,
        quantite: document.getElementById("quantite").value
    };

    const url = id ? `${API_URL}/${id}` : API_URL;
    const methode = id ? "PUT" : "POST";

    try {
        const response = await fetch(url, {
            method: methode,
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify(livre)
        });

        const resultat = await response.json();

        if (!response.ok) {
            const erreurs = resultat.errors
                ? Object.values(resultat.errors).flat().join(" ")
                : resultat.message || "Une erreur est survenue.";

            throw new Error(erreurs);
        }

        afficherMessage(
            id ? "Livre modifié avec succès." : "Livre ajouté avec succès.",
            "success"
        );

        livreForm.reset();
        document.getElementById("livreId").value = "";
        submitBtn.textContent = "Ajouter";

        await chargerLivres();

    } catch (error) {
        afficherMessage(error.message, "danger");
    }
});

async function modifierLivre(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            headers: {
                "Accept": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error("Impossible de récupérer ce livre.");
        }

        const livre = await response.json();

        document.getElementById("livreId").value = livre.id;
        document.getElementById("titre").value = livre.titre;
        document.getElementById("auteur").value = livre.auteur;
        document.getElementById("prix").value = livre.prix;
        document.getElementById("quantite").value = livre.quantite;

        submitBtn.textContent = "Modifier";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } catch (error) {
        afficherMessage(error.message, "danger");
    }
}

async function supprimerLivre(id) {
    if (!confirm("Voulez-vous vraiment supprimer ce livre ?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE",
            headers: {
                "Accept": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error("Impossible de supprimer ce livre.");
        }

        afficherMessage("Livre supprimé avec succès.", "success");

        await chargerLivres();

    } catch (error) {
        afficherMessage(error.message, "danger");
    }
}

cancelBtn.addEventListener("click", function() {
    livreForm.reset();
    document.getElementById("livreId").value = "";
    submitBtn.textContent = "Ajouter";
    message.innerHTML = "";
});

chargerLivres();