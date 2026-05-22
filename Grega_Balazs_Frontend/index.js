const API = "http://localhost:8000/api/";

const kartyak = document.querySelector(".kartyak");
const enIsResztVeszekGomb = document.querySelector("#reszvetel");
const container = document.getElementById('event-container');
container.innerHTML='';

leker();


enIsResztVeszekGomb.addEventListener("click", reszvetel);


async function loadPage() {
    const [kategoriaRes,esemenyRes] = await Promise.all([
        fetch(`${API}/esemenyek`),
        fetch(`${API}/kategoriak`)
        
    ]);
        const kategoriak = await kategoriaRes.json();
        const esemenyek = await esemenyRes.json();

        kategoriak.forEach(cat =>{
    const catActivities = activities.filter(a=> a.kategoria_id == kategoria.id);
    console.log(catActivities)
})
}

function leker() {
    fetch(API)
        .then(response => response.json())
        .then(adatok => {
            megjelenit(adatok);
        });
}

function megjelenit(adatok) {

    kartyak.innerHTML = "";

    adatok.forEach(adat => {
        kartyak.innerHTML += `
            <div class="kartya">
            <li> ${adat.kepUrl}
                </li>
                <h2>
                    ${adat.esemeny_nev}
                </h2>
                <ul>
                
                    <li>
                        <a href="${adat.kategoria_nev}"
                           target="_blank">
                            ${adat.kategoria_nev}
                        </a>
                    </li>
                    <li>
                        <a href="${adat.leiras}"
                           target="_blank">
                            ${adat.leiras}
                        </a>
                    </li>
                    <li>
                        <strong>Ár:</strong>
                        ${adat.ar}
                        <strong>Ft</strong>

                    </li>
                </ul>

                <div class="gombok">
                    <button onclick="modosit(${adat.id})">
                        Én is részt veszek
                </div>
            </div>
        `;
        container.appendChild(adatok);
    });
}

function reszvetel() {

    document.addEventListener("gombok")
    const resztvevok = document.querySelector("#reszvetel").value;
    const adat = {

        resztvevok: resztvevok,

    };

    if (id) {
        fetch(`${esemeny}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(adat)

        })
        .then(response => response.json())
        .then(() => {
            leker();
            urlapTorles();
        });
    }
}

function torol(id) {
    fetch(`${esemenyek}/${id}`, {
        method: "DELETE"
    })
    .then(response => response.json())
    .then(() => {
        leker();
    });
}

function modosit(resztvevok) {

    document.querySelector("resztvevok").value = resztvevok;
   
}



loadPage();