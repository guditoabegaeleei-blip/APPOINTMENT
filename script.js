// ELEMENTS
const wardName = document.getElementById("wardName");
const wardType = document.getElementById("wardType");
const capacity = document.getElementById("capacity");

const patient = document.getElementById("patient");
const wardSelect = document.getElementById("wardSelect");

const list = document.getElementById("list");

const addWardBtn = document.getElementById("addWardBtn");
const assignBtn = document.getElementById("assignBtn");

// DATA
let wards = JSON.parse(localStorage.getItem("wards")) || [];

// ADD WARD
function addWard() {
    let name = wardName.value.trim();
    let type = wardType.value.trim();
    let cap = parseInt(capacity.value);

    if (!name || !type || cap <= 0) {
        alert("Fill all ward details!");
        return;
    }

    wards.push({
        name,
        type,
        capacity: cap,
        occupied: 0,
        patients: []
    });

    saveData();
    clearWardInputs();
    updateDropdown();
    display();

    wardName.focus(); // balik sa una
}

// ASSIGN BED
function assignBed() {
    let p = patient.value.trim();
    let w = wardSelect.value;

    if (!p) {
        alert("Enter patient name!");
        return;
    }

    let ward = wards.find(x => x.name === w);

    if (!ward) {
        alert("Select a ward!");
        return;
    }

    if (ward.occupied >= ward.capacity) {
        alert("Ward FULL!");
        return;
    }

    ward.patients.push(p);
    ward.occupied++;

    saveData();
    patient.value = "";
    display();

    patient.focus();
}

// DISCHARGE
function dischargePatient(wIndex, pIndex) {
    wards[wIndex].patients.splice(pIndex, 1);
    wards[wIndex].occupied--;

    saveData();
    display();
}

// DISPLAY
function display() {
    list.innerHTML = "";

    wards.forEach((w, i) => {
        let available = w.capacity - w.occupied;

        let status = available > 0
            ? <span class="free">${available} Beds Available</span>
            : <span class="full">FULL</span>;

        let patientsHTML = w.patients.map((p, j) => `
            ${p}
            <button class="small-btn" onclick="dischargePatient(${i}, ${j})">Discharge</button><br>
        `).join("");

        list.innerHTML += `
        <li>
            <b>${w.name}</b> (${w.type})<br>
            Capacity: ${w.capacity}<br>
            Occupied: ${w.occupied}<br>
            ${status}<br><br>

            <b>Patients:</b><br>
            ${patientsHTML || "No patients yet"}
        </li>`;
    });
}

// DROPDOWN
function updateDropdown() {
    wardSelect.innerHTML = <option value="">Select Ward</option>;

    wards.forEach(w => {
        wardSelect.innerHTML += <option value="${w.name}">${w.name}</option>;
    });
}

// SAVE
function saveData() {
    localStorage.setItem("wards", JSON.stringify(wards));
}

// CLEAR
function clearWardInputs() {
    wardName.value = "";
    wardType.value = "";
    capacity.value = "";
}

// BUTTON EVENTS
addWardBtn.addEventListener("click", addWard);
assignBtn.addEventListener("click", assignBed);


// 🔥 ENTER FLOW (AUTO NEXT + AUTO SUBMIT)

// WARD FLOW
wardName.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        e.preventDefault();
        wardType.focus();
    }
});

wardType.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        e.preventDefault();
        capacity.focus();
    }
});

capacity.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        e.preventDefault();
        addWard(); // auto add
    }
});

// ASSIGN FLOW
patient.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        e.preventDefault();
        wardSelect.focus();
    }
});

wardSelect.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        e.preventDefault();
        assignBed(); // auto assign
    }
});

// INIT
updateDropdown();
display();
wardName.focus();