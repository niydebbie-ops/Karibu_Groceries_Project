// Placeholder JS for frontend dashboards
console.log("Main JS loaded");

const token = localStorage.getItem("token");

// ---------------- Login check and logout ----------------
function checkLogin() {
    if (!token) {
        window.location.href = "login.html";
    }
}

function logout() {
    localStorage.removeItem("token");
    window.location.href = "login.html";
}

// ---------------- Director Dashboard ----------------
async function loadDirectorDashboard() {
    try {
        const produceRes = await fetch("/api/produce", {
            headers: { "Authorization": "Bearer " + token }
        });
        const produceData = await produceRes.json();
        const totalStock = produceData.reduce((sum, p) => sum + p.totalKgs, 0);
        document.getElementById("totalStock").innerText = totalStock;

        const salesRes = await fetch("/api/sales", {
            headers: { "Authorization": "Bearer " + token }
        });
        const salesData = await salesRes.json();
        const totalSales = salesData.reduce((sum, s) => sum + s.amountPaid, 0);
        document.getElementById("totalSales").innerText = totalSales;

        const branches = {};
        salesData.forEach(s => {
            branches[s.branch] = (branches[s.branch] || 0) + s.amountPaid;
        });
        const tbody = document.getElementById("branchTable").querySelector("tbody");
        tbody.innerHTML = "";
        for (let branch in branches) {
            //const row = '<tr><td>${branch}</td><td>${branches[branch]}</td></tr>';
            tbody.innerHTML += row;
        }

        const creditRes = await fetch("/api/credit-sales", {
            headers: { "Authorization": "Bearer " + token }
        });
        const creditData = await creditRes.json();
        const totalCredit = creditData.reduce((sum, c) => sum + c.amountDue, 0);
        document.getElementById("totalCredit").innerText = totalCredit;

    } catch (err) {
        console.error(err);
        alert("Error loading dashboard");
    }
}

// ---------------- Manager Dashboard ----------------
async function loadProduceTable() {
    try {
        const res = await fetch("/api/produce", { headers: { "Authorization": "Bearer " + token } });
        const data = await res.json();
        const tbody = document.getElementById("produceTable").querySelector("tbody");
        tbody.innerHTML = "";
        data.forEach(p => {
            const row = <tr>
                <td>${p.name}</td>
                <td>${p.type}</td>
                <td>${p.price}</td>
                <td>${p.totalKgs}</td>
                <td>${p.branch}</td>
            </tr> ;
            tbody.innerHTML += row;
        });
    } catch (err) {
        console.error(err);
        alert("Error loading produce table");
    }
}

async function addProduce() {
    const name = document.getElementById("produceName").value.trim();
    const type = document.getElementById("produceType").value.trim();
    const price = Number(document.getElementById("producePrice").value);
    const totalKgs = Number(document.getElementById("produceKgs").value);
    const branch = document.getElementById("produceBranch").value.trim();

    if (!name || !type || !price || !totalKgs || !branch) {
        alert("All fields are required");
        return;
    }

    try {
        const res = await fetch("/api/produce/add", {
            method: "POST",
            headers: { "Content-Type": "application/json", "Authorization": "Bearer " + token },
            body: JSON.stringify({ name, type, price, totalKgs, branch })
        });
        const data = await res.json();
        alert(data.msg || data.error);
        loadProduceTable();
    } catch (err) {
        console.error(err);
        alert("Error adding produce");
    }
}

// ---------------- Agent Dashboard ----------------
async function recordSale() {
    const produceName = document.getElementById("saleProduce").value.trim();
    const kgsSold = Number(document.getElementById("saleKgs").value);
    const amountPaid = Number(document.getElementById("saleAmount").value);
    const buyerName = document.getElementById("saleBuyer").value.trim();
    const branch = document.getElementById("saleBranch").value.trim();

    if (!produceName || !kgsSold || !amountPaid || !buyerName || !branch) {
        alert("All fields are required");
        return;
    }

    try {
        const res = await fetch("/api/sales/add", {
            method: "POST",
            headers: { "Content-Type": "application/json", "Authorization": "Bearer " + token },
            body: JSON.stringify({ produceName, kgsSold, amountPaid, buyerName, agentName: "Agent", branch })
        });
        const data = await res.json();
        alert(data.msg || data.error);
    } catch (err) {
        console.error(err);
        alert("Error recording sale");
    }
}

async function recordCredit() {
    const buyerName = document.getElementById("creditBuyer").value.trim();
    const nin = document.getElementById("creditNIN").value.trim();
    const location = document.getElementById("creditLocation").value.trim();
    const contact = document.getElementById("creditContact").value.trim();
    const amountDue = Number(document.getElementById("creditAmount").value);
    const produceName = document.getElementById("creditProduce").value.trim();
    const tonnage = Number(document.getElementById("creditTonnage").value);

    if (!buyerName || !nin || !location || !contact || !amountDue || !produceName || !tonnage) {
        alert("All fields are required");
        return;
    }

    const today = new Date();
    const dueDate = new Date(today.setDate(today.getDate() + 30));
    const dispatchDate = new Date();

    try {
        const res = await fetch("/api/credit-sales/add", {
            method: "POST",
            headers: { "Content-Type": "application/json", "Authorization": "Bearer " + token },
            body: JSON.stringify({
                buyerName,
                nin,
                location,
                contact,
                amountDue,
                agentName: "Agent",
                produceName,
                tonnage,
                type: "Type",
                dispatchDate,
                dueDate
            })
        });
        const data = await res.json();
        alert(data.msg || data.error);
    } catch (err) {
        console.error(err);
        alert("Error recording credit sale");
    }
} 
