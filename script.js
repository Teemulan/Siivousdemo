
// Kuvitteelliset työvuorot

let shifts = [
    {
        id: 1,
        location: "Toimisto A",
        employee: "Anna",
        start: "06:00",
        end: "10:00"
    },
    {
        id: 2,
        location: "Kauppakeskus B",
        employee: "Mikko",
        start: "08:00",
        end: "12:00"
    },
    {
        id: 3,
        location: "Koulu C",
        employee: "Laura",
        start: "12:00",
        end: "16:00"
    }
];

// Haetaan HTML-elementit

const shiftList = document.getElementById("shift-list");
const shiftForm = document.getElementById("shift-form");

// Näytetään työvuorot taulukossa

function renderShifts() {
    shiftList.innerHTML = "";

    shifts.forEach(function (shift) {
        const row = document.createElement("tr");

        const values = [
            shift.location,
            shift.employee,
            shift.start,
            shift.end,
            shift.employee ? "Miehitetty" : "Avoin"
        ];

        values.forEach(function (value) {
            const cell = document.createElement("td");
            cell.textContent = value || "-";
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const button = document.createElement("button");

        button.textContent = "Merkitse poissaolo";
        button.disabled = true;

        actionCell.appendChild(button);
        row.appendChild(actionCell);

        shiftList.appendChild(row);
    });

    updateSummary();
}

// Päivitetään yhteenvetoluvut

function updateSummary() {
    const total = shifts.length;

    const assigned = shifts.filter(function (shift) {
        return shift.employee !== "";
    }).length;

    const open = total - assigned;

    document.getElementById("total-shifts").textContent = total;
    document.getElementById("assigned-shifts").textContent = assigned;
    document.getElementById("open-shifts").textContent = open;
}

// Tarkistetaan päällekkäiset työvuorot

function hasOverlap(employee, start, end) {
    return shifts.some(function (shift) {
        return (
            shift.employee === employee &&
            start < shift.end &&
            end > shift.start
        );
    });
}

// Lisätään uusi työvuoro

shiftForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const location = document.getElementById("location").value.trim();
    const employee = document.getElementById("employee").value;
    const start = document.getElementById("start-time").value;
    const end = document.getElementById("end-time").value;

    // Tarkistetaan siivouskohde

    if (location === "") {
        alert("Syötä siivouskohteen nimi.");
        return;
    }

    // Tarkistetaan työajat

    if (start >= end) {
        alert("Lopetusajan täytyy olla aloitusajan jälkeen.");
        return;
    }

    // Tarkistetaan työntekijän saatavuus

    if (hasOverlap(employee, start, end)) {
        alert("Työntekijällä on jo työvuoro kyseisenä aikana.");
        return;
    }

    // Luodaan uusi työvuoro

    const newShift = {
        id: Date.now(),
        location: location,
        employee: employee,
        start: start,
        end: end
    };

    shifts.push(newShift);

    renderShifts();

    shiftForm.reset();
});

// Näytetään työvuorot sivun avautuessa

renderShifts();
