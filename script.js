
// ========================================
// Kuvitteelliset esimerkkitiedot
// ========================================

const employees = [
    "Anna",
    "Mikko",
    "Laura",
    "Emma",
    "Joonas"
];

const initialShifts = [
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

let shifts = initialShifts.map(function (shift) {
    return { ...shift };
});

let absentEmployees = [];

const storageKey = "siistivuoro-demo";


// ========================================
// HTML-elementit
// ========================================

const shiftList = document.getElementById("shift-list");
const shiftForm = document.getElementById("shift-form");
const alerts = document.getElementById("alerts");
const message = document.getElementById("message");
const employeeList = document.getElementById("employee-list");
const resetButton = document.getElementById("reset-demo");


// ========================================
// Tietojen tallentaminen selaimeen
// ========================================

function saveData() {
    const data = {
        shifts: shifts,
        absentEmployees: absentEmployees
    };

    try {
        localStorage.setItem(storageKey, JSON.stringify(data));
    } catch (error) {
        console.warn("Tietojen tallentaminen ei onnistunut.", error);
        showMessage(
            "Selaintallennus ei onnistunut. Muutokset eivät välttämättä säily.",
            true
        );
    }
}

function loadData() {
    try {
        const savedData = localStorage.getItem(storageKey);

        if (savedData) {
            const data = JSON.parse(savedData);

            if (
                Array.isArray(data.shifts) &&
                Array.isArray(data.absentEmployees)
            ) {
                shifts = data.shifts;
                absentEmployees = data.absentEmployees;
            }
        }
    } catch (error) {
        console.warn("Tallennettuja tietoja ei voitu ladata.", error);
    }
}


// ========================================
// Ilmoitusten näyttäminen
// ========================================

function showMessage(text, isError = false) {
    message.textContent = text;

    message.className = isError
        ? "error-message"
        : "success-message";
}


// ========================================
// Työvuorojen näyttäminen
// ========================================

function renderShifts() {
    shiftList.innerHTML = "";

    shifts.forEach(function (shift) {
        const row = document.createElement("tr");

        if (!shift.employee) {
            row.className = "open-row";
        }

        const values = [
            shift.location,
            shift.employee || "Ei työntekijää",
            shift.start,
            shift.end
        ];

        values.forEach(function (value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        // Työvuoron tila

        const statusCell = document.createElement("td");
        const status = document.createElement("span");

        if (shift.employee) {
            status.textContent = "Miehitetty";
            status.className = "status-assigned";
        } else {
            status.textContent = "Avoin";
            status.className = "status-open";
        }

        statusCell.appendChild(status);
        row.appendChild(statusCell);

        // Poissaolopainike

        const actionCell = document.createElement("td");
        const button = document.createElement("button");

        if (shift.employee) {
            button.textContent = "Merkitse poissaolo";

            button.addEventListener("click", function () {
                markAbsent(shift.employee);
            });
        } else {
            button.textContent = "Odottaa sijaista";
            button.disabled = true;
        }

        actionCell.appendChild(button);
        row.appendChild(actionCell);

        shiftList.appendChild(row);
    });
}


// ========================================
// Yhteenvetolukujen päivittäminen
// ========================================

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


// ========================================
// Päällekkäisten työvuorojen tarkistus
// ========================================

function hasOverlap(employee, start, end) {
    return shifts.some(function (shift) {
        return (
            shift.employee === employee &&
            start < shift.end &&
            end > shift.start
        );
    });
}


// ========================================
// Uuden työvuoron lisääminen
// ========================================

shiftForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const location = document.getElementById("location").value.trim();
    const employee = document.getElementById("employee").value;
    const start = document.getElementById("start-time").value;
    const end = document.getElementById("end-time").value;

    if (!location || !employee || !start || !end) {
        showMessage("Täytä kaikki lomakkeen kentät.", true);
        return;
    }

    if (start >= end) {
        showMessage(
            "Lopetusajan täytyy olla aloitusajan jälkeen.",
            true
        );
        return;
    }

    if (absentEmployees.includes(employee)) {
        showMessage(
            "Työntekijä on merkitty poissaolevaksi.",
            true
        );
        return;
    }

    if (hasOverlap(employee, start, end)) {
        showMessage(
            "Työntekijällä on jo työvuoro kyseisenä aikana.",
            true
        );
        return;
    }

    const newShift = {
        id: Date.now(),
        location: location,
        employee: employee,
        start: start,
        end: end
    };

    shifts.push(newShift);

    shiftForm.reset();

    showMessage("Työvuoro lisätty onnistuneesti.");

    updateApp();
});


// ========================================
// Poissaolon merkitseminen
// ========================================

function markAbsent(employee) {
    if (absentEmployees.includes(employee)) {
        return;
    }

    const confirmed = confirm(
        "Merkitäänkö " + employee +
        " poissaolevaksi koko päiväksi?"
    );

    if (!confirmed) {
        return;
    }

    absentEmployees.push(employee);

    shifts.forEach(function (shift) {
        if (shift.employee === employee) {
            shift.absentEmployee = employee;
            shift.employee = "";
        }
    });

    message.textContent = "";

    updateApp();
}


// ========================================
// Vapaiden sijaisten etsiminen
// ========================================

function findAvailableEmployees(shift) {
    return employees.filter(function (employee) {
        return (
            !absentEmployees.includes(employee) &&
            !hasOverlap(employee, shift.start, shift.end)
        );
    });
}


// ========================================
// Poikkeustilanteiden näyttäminen
// ========================================

function renderAlerts() {
    alerts.innerHTML = "";

    const openShifts = shifts.filter(function (shift) {
        return shift.employee === "";
    });

    if (openShifts.length === 0) {
        alerts.textContent = "Ei avoimia poikkeustilanteita.";
        return;
    }

    openShifts.forEach(function (shift) {
        const card = document.createElement("div");
        card.className = "alert-card";

        const title = document.createElement("h3");
        title.textContent = shift.location;

        const description = document.createElement("p");

        description.textContent =
            shift.absentEmployee + " on poissa. " +
            "Työvuoro " + shift.start + "–" + shift.end +
            " tarvitsee sijaisen.";

        card.appendChild(title);
        card.appendChild(description);

        const available = findAvailableEmployees(shift);

        if (available.length === 0) {
            const warning = document.createElement("p");

            warning.textContent =
                "Ei vapaita sijaisia. Työvuoro jää avoimeksi.";

            warning.className = "warning";

            card.appendChild(warning);
        } else {
            const label = document.createElement("label");
            label.textContent = "Saatavilla olevat sijaiset";
            label.htmlFor = "replacement-" + shift.id;

            const select = document.createElement("select");
            select.id = "replacement-" + shift.id;

            available.forEach(function (employee) {
                const option = document.createElement("option");

                option.value = employee;
                option.textContent = employee;

                select.appendChild(option);
            });

            const button = document.createElement("button");
            button.textContent = "Vahvista sijainen";

            button.addEventListener("click", function () {
                assignReplacement(shift.id, select.value);
            });

            card.appendChild(label);
            card.appendChild(select);
            card.appendChild(button);
        }

        alerts.appendChild(card);
    });
}


// ========================================
// Sijaisen vahvistaminen
// ========================================

function assignReplacement(shiftId, employee) {
    const shift = shifts.find(function (shift) {
        return shift.id === shiftId;
    });

    if (!shift || shift.employee !== "") {
        return;
    }

    if (!findAvailableEmployees(shift).includes(employee)) {
        alert("Työntekijä ei ole käytettävissä.");
        return;
    }

    shift.employee = employee;

    delete shift.absentEmployee;

    updateApp();
}


// ========================================
// Työntekijöiden tilanteen näyttäminen
// ========================================

function renderEmployees() {
    employeeList.innerHTML = "";

    employees.forEach(function (employee) {
        const card = document.createElement("div");
        card.className = "employee-card";

        const name = document.createElement("span");
        name.textContent = employee;
        name.className = "employee-name";

        const status = document.createElement("span");

        const isAbsent = absentEmployees.includes(employee);

        if (isAbsent) {
            status.textContent = "Poissa";
            status.className = "status-absent";
        } else {
            const shiftCount = shifts.filter(function (shift) {
                return shift.employee === employee;
            }).length;

            status.textContent = "Työvuoroja: " + shiftCount;
            status.className = "status-assigned";
        }

        const button = document.createElement("button");

        if (isAbsent) {
            button.textContent = "Poista poissaolo";

            button.addEventListener("click", function () {
                removeAbsence(employee);
            });
        } else {
            button.textContent = "Merkitse poissaolo";

            button.addEventListener("click", function () {
                markAbsent(employee);
            });
        }

        card.appendChild(name);
        card.appendChild(status);
        card.appendChild(button);

        employeeList.appendChild(card);
    });
}


// ========================================
// Poissaolon poistaminen
// ========================================

function removeAbsence(employee) {
    absentEmployees = absentEmployees.filter(function (name) {
        return name !== employee;
    });

    updateApp();
}


// ========================================
// Demotietojen palauttaminen
// ========================================

resetButton.addEventListener("click", function () {
    const confirmed = confirm(
        "Palautetaanko alkuperäiset demotiedot? " +
        "Kaikki tekemäsi muutokset poistetaan."
    );

    if (!confirmed) {
        return;
    }

    shifts = initialShifts.map(function (shift) {
        return { ...shift };
    });

    absentEmployees = [];

    shiftForm.reset();

    message.textContent = "";

    updateApp();
});


// ========================================
// Koko sovelluksen päivittäminen
// ========================================

function updateApp() {
    renderShifts();
    updateSummary();
    renderAlerts();
    renderEmployees();
    saveData();
}


// ========================================
// Sovelluksen käynnistäminen
// ========================================

loadData();
updateApp();
