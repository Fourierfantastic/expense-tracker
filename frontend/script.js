
// =====================================
// 1. USER REGISTRATION
// =====================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const username = document.getElementById("username").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        try {
            const response = await fetch(
                "http://127.0.0.1:8000/users/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ username, email, password })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.detail || "Registration failed");
                return;
            }

            alert("Registration successful!");
            registerForm.reset();
            window.location.href = "login.html";

        } catch (error) {
            console.error("Registration error:", error);
            alert("Backend se connection nahi ho pa raha.");
        }
    });
}


// =====================================
// 2. USER LOGIN
// =====================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;

        try {
            const response = await fetch(
                "http://127.0.0.1:8000/users/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ username, password })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.detail || "Login failed");
                return;
            }

            sessionStorage.setItem("access_token", data.access_token);

            alert("Login successful!");
            window.location.href = "index.html";

        } catch (error) {
            console.error("Login error:", error);
            alert("Backend se connection nahi ho pa raha.");
        }
    });
}


// =====================================
// 3. DASHBOARD ELEMENTS
// =====================================

const totalBalance = document.getElementById("totalBalance");


// =====================================
// 4. DASHBOARD SUMMARY
// =====================================

async function loadDashboard() {

    const token = sessionStorage.getItem("access_token");

    if (!token) {
        alert("Please login first.");
        window.location.href = "login.html";
        return;
    }

    try {
        const response = await fetch(
            "http://127.0.0.1:8000/expenses/summary",
            {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        if (response.status === 401) {
            alert("Session expired. Please login again.");
            sessionStorage.removeItem("access_token");
            window.location.href = "login.html";
            return;
        }

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "Dashboard loading failed");
        }

        document.getElementById("totalBalance").textContent =
            `₹${data.balance}`;

        document.getElementById("totalIncome").textContent =
            `₹${data.total_income}`;

        document.getElementById("totalExpense").textContent =
            `₹${data.total_expense}`;

    } catch (error) {
        console.error("Dashboard error:", error);
        alert("Dashboard data load nahi ho paya.");
    }
}


// =====================================
// 5. TRANSACTION FORM ELEMENTS
// =====================================

const addTransactionBtn = document.getElementById("addTransactionBtn");
const transactionSection = document.getElementById("transactionSection");
const transactionForm = document.getElementById("transactionForm");
const cancelTransactionBtn = document.getElementById("cancelTransactionBtn");

let editingTransactionId = null;


// =====================================
// 6. OPEN TRANSACTION FORM
// =====================================

if (addTransactionBtn) {
    addTransactionBtn.addEventListener("click", function () {

        editingTransactionId = null;

        transactionForm.reset();

        transactionForm.querySelector('button[type="submit"]').textContent =
            "Save Transaction";

        transactionSection.style.display = "block";
    });
}


// =====================================
// 7. CANCEL TRANSACTION FORM
// =====================================

if (cancelTransactionBtn) {
    cancelTransactionBtn.addEventListener("click", function () {

        editingTransactionId = null;

        transactionForm.reset();

        transactionForm.querySelector('button[type="submit"]').textContent =
            "Save Transaction";

        transactionSection.style.display = "none";
    });
}


// =====================================
// 8. LOAD TRANSACTION HISTORY
// =====================================

async function loadTransactions(filters = {}) {

    const transactionList = document.getElementById("transactionList");

    if (!transactionList) return;

    const token = sessionStorage.getItem("access_token");

    if (!token) return;

    try {

        const params = new URLSearchParams();

        if (filters.category) {
            params.append("category", filters.category);
        }

        if (filters.min_amount !== undefined && filters.min_amount !== "") {
            params.append("min_amount", filters.min_amount);
        }

        if (filters.max_amount !== undefined && filters.max_amount !== "") {
            params.append("max_amount", filters.max_amount);
        }

        if (filters.transaction_type) {
            params.append("transaction_type", filters.transaction_type);
        }

        const queryString = params.toString();

        const url = `http://127.0.0.1:8000/expenses/${queryString ? "?" + queryString : ""}`;

        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (response.status === 401) {
            sessionStorage.removeItem("access_token");
            alert("Session expired. Please login again.");
            window.location.href = "login.html";
            return;
        }

        if (!response.ok) {
            throw new Error("Transactions could not be loaded");
        }

        const transactions = await response.json();

        transactionList.innerHTML = "";

        if (transactions.length === 0) {
            transactionList.textContent = "No transactions found.";
            return;
        }

        transactions.forEach(function (item) {

            const row = document.createElement("tr");

            const titleCell = document.createElement("td");
            const categoryCell = document.createElement("td");
            const dateCell = document.createElement("td");
            const typeCell = document.createElement("td");
            const amountCell = document.createElement("td");
            const actionCell = document.createElement("td");

            titleCell.textContent = item.title;
            categoryCell.textContent = item.category;
            dateCell.textContent = item.transaction_date;
            typeCell.textContent = item.transaction_type;
            amountCell.textContent = `₹${item.amount}`;

            typeCell.style.color =
                item.transaction_type === "income" ? "green" : "red";

            amountCell.style.color =
                item.transaction_type === "income" ? "green" : "red";

            // EDIT BUTTON
            const editButton = document.createElement("button");

            editButton.textContent = "Edit";
            editButton.className = "btn btn-primary";

            editButton.addEventListener("click", function () {

                editingTransactionId = item.id;

                document.getElementById("transactionTitle").value = item.title;
                document.getElementById("transactionAmount").value = item.amount;
                document.getElementById("transactionCategory").value = item.category;
                document.getElementById("transactionType").value = item.transaction_type;
                document.getElementById("transactionDate").value = item.transaction_date;
                document.getElementById("paymentMethod").value = item.payment_method || "";

                transactionForm.querySelector('button[type="submit"]').textContent =
                    "Update Transaction";

                transactionSection.style.display = "block";

                transactionSection.scrollIntoView({
                    behavior: "smooth"
                });
            });

            // DELETE BUTTON
            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.className = "btn";
            deleteButton.style.marginLeft = "8px";
            deleteButton.style.backgroundColor = "#dc3545";
            deleteButton.style.color = "white";

            deleteButton.addEventListener("click", async function () {

                const confirmDelete = confirm(
                    `Are you sure you want to delete "${item.title}"?`
                );

                if (!confirmDelete) return;

                await deleteTransaction(item.id);
            });

            [titleCell, categoryCell, dateCell, typeCell, amountCell]
                .forEach(function (cell) {
                    cell.style.padding = "12px";
                    row.appendChild(cell);
                });

            actionCell.style.padding = "12px";

            actionCell.appendChild(editButton);
            actionCell.appendChild(deleteButton);

            row.appendChild(actionCell);

            transactionList.appendChild(row);

        });

    } catch (error) {

        console.error("Transaction history error:", error);
        transactionList.textContent = "Unable to load transactions.";

    }
}


// =====================================
// DELETE TRANSACTION
// =====================================

async function deleteTransaction(transactionId) {

    const token = sessionStorage.getItem("access_token");

    if (!token) {
        alert("Please login first.");
        window.location.href = "login.html";
        return;
    }

    try {

        const response = await fetch(
            `http://127.0.0.1:8000/expenses/${transactionId}`,
            {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        if (response.status === 401) {

            sessionStorage.removeItem("access_token");

            alert("Session expired. Please login again.");

            window.location.href = "login.html";

            return;
        }

        if (!response.ok) {

            const data = await response.json().catch(() => ({}));

            alert(data.detail || "Transaction deletion failed.");

            return;
        }

        alert("Transaction deleted successfully!");

        // Refresh dashboard and transaction history
        await loadDashboard();
        await loadTransactions();

    } catch (error) {

        console.error("Delete transaction error:", error);

        alert("Unable to delete transaction. Please try again.");
    }
}

// =====================================
// 9. ADD / UPDATE TRANSACTION
// =====================================

if (transactionForm) {

    transactionForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const token = sessionStorage.getItem("access_token");

        if (!token) {
            alert("Please login first.");
            window.location.href = "login.html";
            return;
        }

        const transactionData = {
            title: document.getElementById("transactionTitle").value.trim(),
            amount: Number(document.getElementById("transactionAmount").value),
            category: document.getElementById("transactionCategory").value.trim(),
            transaction_type: document.getElementById("transactionType").value,
            transaction_date: document.getElementById("transactionDate").value,
            payment_method: document.getElementById("paymentMethod").value || null
        };

        try {

            // POST for new transaction, PUT for editing
            const url = editingTransactionId
                ? `http://127.0.0.1:8000/expenses/${editingTransactionId}`
                : "http://127.0.0.1:8000/expenses/";

            const method = editingTransactionId ? "PUT" : "POST";

            const response = await fetch(url, {
                method: method,
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(transactionData)
            });

            const data = await response.json();

            if (response.status === 401) {
                sessionStorage.removeItem("access_token");
                alert("Session expired. Please login again.");
                window.location.href = "login.html";
                return;
            }

            if (!response.ok) {
                alert(data.detail || "Transaction operation failed.");
                return;
            }

            if (editingTransactionId) {
                alert("Transaction updated successfully!");
            } else {
                alert("Transaction added successfully!");
            }

            editingTransactionId = null;

            transactionForm.reset();

            transactionForm.querySelector('button[type="submit"]').textContent =
                "Save Transaction";

            transactionSection.style.display = "none";

            // Refresh dashboard and history
            await loadDashboard();
            await loadTransactions();

        } catch (error) {
            console.error("Transaction error:", error);
            alert("Backend connection failed.");
        }
    });
}


// =====================================
// TRANSACTION FILTER EVENTS
// =====================================

document.getElementById("applyFiltersBtn").addEventListener("click", function () {

    const filters = {
        category: document.getElementById("categoryFilter").value.trim(),
        transaction_type: document.getElementById("typeFilter").value,
        min_amount: document.getElementById("minAmountFilter").value,
        max_amount: document.getElementById("maxAmountFilter").value
    };

    if (
        filters.min_amount !== "" &&
        filters.max_amount !== "" &&
        Number(filters.min_amount) > Number(filters.max_amount)
    ) {
        alert("Minimum amount cannot be greater than maximum amount.");
        return;
    }

    loadTransactions(filters);
});

document.getElementById("clearFiltersBtn").addEventListener("click", function () {

    document.getElementById("categoryFilter").value = "";
    document.getElementById("typeFilter").value = "";
    document.getElementById("minAmountFilter").value = "";
    document.getElementById("maxAmountFilter").value = "";

    loadTransactions();
});


// =====================================
// 11. LOGOUT FUNCTIONALITY
// =====================================

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function () {

        const confirmLogout = confirm(
            "Are you sure you want to logout?"
        );

        if (!confirmLogout) {
            return;
        }

        // Remove JWT token
        sessionStorage.removeItem("access_token");

        // Redirect to login page
        window.location.href = "login.html";

    });

}


// =====================================
// 10. INITIAL DASHBOARD LOAD
// =====================================

if (totalBalance) {
    loadDashboard();
    loadTransactions();
}