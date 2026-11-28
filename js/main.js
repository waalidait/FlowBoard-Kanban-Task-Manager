import { modifiercartcard, suprimmercard } from "./api.js";

import {
    getdata,
    ajouterTask,
    ouvrirModal
} from "./ui.js";

let errmodification = document.querySelector('#erreur')

// Les éléments HTML
let select = document.querySelector("#select");
let input = document.querySelector("#search");
let form = document.querySelector("#form-card");
let modefier = document.querySelector("#modify");


// Afficher les tasks au démarrage
getdata(select.value, input.value);

// Recherche
input.addEventListener("input", () => {
    getdata(select.value, input.value);
});

// Filtrer par priorité
select.addEventListener("change", () => {
    getdata(select.value, input.value);
});

// Ajouter une task
form.addEventListener("submit", ajouterTask);

// Ouvrir le modal de modification

document.addEventListener("click", (e) => {
    if (e.target.classList.contains("modifier")) {
        btnadd_1.classList.add("hidden")
        ouvrirModal(e.target.dataset.id);
    }
});

// Modifier une task
modefier.addEventListener("click", async () => {

    let data = {
        id: my_modal_1.querySelector('[name="idd"]').value,
        title: my_modal_1.querySelector('[name="title"]').value,
        description: my_modal_1.querySelector('[name="description"]').value,
        priority: my_modal_1.querySelector('[name="select"]').value,
        assignee: my_modal_1.querySelector('[name="name"]').value,
        status: my_modal_1.querySelector('[name="status"]').value
    };

    try {
        await modifiercartcard(data.id, data);
        my_modal_1.close()
        getdata(select.value, input.value);

    } catch (error) {
        Swal.fire({
            icon: "error",
            title: "Erreur !",
            text: "La modification a échoué."
        });

        console.log(error);
    }

});

//suprimer une task

document.addEventListener("click", async (e) => {

    if (e.target.classList.contains("supprimer")) {
        console.log(e.target.dataset.id)

        try {
            await suprimmercard(e.target.dataset.id)
            getdata(select.value, input.value);
        } catch(error){
              Swal.fire({
                icon: "error",
                title: "Erreur !",
                text: "La suppression a échoué."
            });

            console.log(error);
        }
         
    }

})

let btnadd = document.querySelector(".btn")
let btnmodefier = document.querySelector("#modify")
let btnadd_1 = document.querySelector("#ajouter")

btnadd.addEventListener("click", () => {
    btnadd_1.classList.remove("hidden");
    btnmodefier.classList.add("hidden");

    my_modal_1.showModal();
});

document.addEventListener("click", (e) => {
    if (e.target.classList.contains("modifier")) {

        btnadd_1.classList.add("hidden");
        btnmodefier.classList.remove("hidden");

        ouvrirModal(e.target.dataset.id);
    }
});