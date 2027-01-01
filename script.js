const STORAGE_KEY = "orderUpOrders";
const CHEF_STORAGE_KEY = "orderUpChefs";

const initialOrders = [
    {
        id: "1",
        title: "Design Event Posters",
        description: "Create promotional posters for the upcoming club event.",
        deadline: "2027-01-01",
        priority: "High",
        chef: "Rahul",
        status: "todo"
    },
    {
        id: "2",
        title: "Book Auditorium",
        description: "Contact administration and confirm the event venue.",
        deadline: "2027-01-01",
        priority: "High",
        chef: "Aditi",
        status: "progress"
    },
    {
        id: "3",
        title: "Create Instagram Reel",
        description: "Prepare a promotional reel for social media.",
        deadline: "2027-01-02",
        priority: "Medium",
        chef: "Arjun",
        status: "todo"
    },
    {
        id: "4",
        title: "Finalize Event Theme",
        description: "Confirm the theme and colour palette.",
        deadline: "2026-12-30",
        priority: "Low",
        chef: "Priya",
        status: "served"
    }
];

const defaultChefs = [
    "Rahul",
    "Aditi",
    "Arjun",
    "Priya",
    "You"
];

function loadOrders() {

    try {

        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved === null) {
            return initialOrders;
        }

        const parsed = JSON.parse(saved);

        return Array.isArray(parsed) ? parsed : initialOrders;

    } catch (error) {

        return initialOrders;

    }

}

let orders = loadOrders();

function loadChefs() {

    try {

        const saved = localStorage.getItem(CHEF_STORAGE_KEY);

        if (saved === null) {
            return defaultChefs;
        }

        const parsed = JSON.parse(saved);

        if (!Array.isArray(parsed)) {
            return defaultChefs;
        }

        return [...new Set(
            parsed.filter(
                chef => typeof chef === "string" && chef.trim() !== ""
            )
        )];

    } catch (error) {

        return defaultChefs;

    }

}

let chefs = loadChefs();

function saveOrders() {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(orders)
        );

    } catch (error) {

        alert("Unable to save orders in this browser.");

    }

}

function saveChefs() {

    try {

        localStorage.setItem(
            CHEF_STORAGE_KEY,
            JSON.stringify(chefs)
        );

    } catch (error) {

        alert("Unable to save chef information.");

    }

}

const todoList = document.getElementById("todoList");
const progressList = document.getElementById("progressList");
const servedList = document.getElementById("servedList");

const orderModal = document.getElementById("orderModal");
const orderForm = document.getElementById("orderForm");

const searchInput = document.getElementById("searchInput");
const priorityFilter = document.getElementById("priorityFilter");

function generateId() {

    return Date.now().toString() +
        Math.random().toString(36).slice(2);

}

function getToday() {

    const now = new Date();

    const year = now.getFullYear();

    const month = String(now.getMonth() + 1).padStart(2, "0");

    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;

}

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[character];

    });

}

function formatDeadline(date) {

    return new Date(date + "T00:00:00").toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );

}

function isOverdue(order) {

    if (order.status === "served") {
        return false;
    }

    return order.deadline < getToday();

}

document.getElementById("today").textContent =
    new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

function renderChefOptions() {

    const chefSelect = document.getElementById("orderChef");

    const currentValue = chefSelect.value;

    chefSelect.innerHTML = `
        <option value="">Select a chef</option>
    `;

    chefs.forEach(chef => {

        const option = document.createElement("option");

        option.value = chef;
        option.textContent = chef;

        chefSelect.appendChild(option);

    });

    if (chefs.includes(currentValue)) {
        chefSelect.value = currentValue;
    }

}

function addChef() {

    const input = document.getElementById("newChefName");

    const message = document.getElementById("chefMessage");

    const name = input.value.trim();

    message.textContent = "";

    if (!name) {

        message.textContent = "Please enter a chef's name.";

        return;

    }

    const alreadyExists = chefs.some(
        chef => chef.toLowerCase() === name.toLowerCase()
    );

    if (alreadyExists) {

        message.textContent = "This chef already exists.";

        return;

    }

    chefs.push(name);

    saveChefs();

    input.value = "";

    message.textContent = name + " has joined the kitchen!";

    renderChefOptions();

    updateSummary();

}

document.getElementById("addChefBtn").addEventListener(
    "click",
    addChef
);

document.getElementById("newChefName").addEventListener(
    "keydown",
    event => {

        if (event.key === "Enter") {

            event.preventDefault();

            addChef();

        }

    }
);

function removeChef(name) {

    const assignedOrders = orders.filter(
        order => order.chef === name
    );

    if (assignedOrders.length > 0) {

        alert(
            "This chef has " +
            assignedOrders.length +
            " assigned order(s). Reassign or delete these orders first."
        );

        return;

    }

    const confirmation = confirm(
        "Are you sure you want to remove Chef " + name + "?"
    );

    if (!confirmation) {
        return;
    }

    chefs = chefs.filter(chef => chef !== name);

    saveChefs();

    document.getElementById("chefMessage").textContent =
        name + " has been removed from the kitchen.";

    renderChefOptions();

    updateSummary();

}

function updateSummary() {

    const total = orders.length;

    const served = orders.filter(
        order => order.status === "served"
    ).length;

    const pending = total - served;

    const activeChefNames = new Set(
        orders
            .filter(order => order.status !== "served")
            .map(order => order.chef)
    );

    document.getElementById("totalOrders").textContent = total;

    document.getElementById("pendingOrders").textContent = pending;

    document.getElementById("servedOrders").textContent = served;

    document.getElementById("activeChefs").textContent =
        activeChefNames.size;

    const chefStats = document.getElementById("chefStats");

    chefStats.innerHTML = "";

    chefs.forEach(chef => {

        const assigned = orders.filter(
            order => order.chef === chef
        );

        const pendingCount = assigned.filter(
            order => order.status !== "served"
        ).length;

        const chefCard = document.createElement("div");

        chefCard.className = "chef-card";

        chefCard.innerHTML = `
            <div class="chef-avatar"></div>

            <div class="chef-card-info">
                <h4>${escapeHTML(chef)}</h4>

                <p>
                    ${assigned.length} orders ·
                    ${pendingCount} pending
                </p>
            </div>

            <button
                class="remove-chef-btn"
                type="button"
                ${assigned.length > 0 ? "disabled" : ""}
                title="${assigned.length > 0
                    ? "Reassign orders before removing"
                    : "Remove chef"}"
            >
                Remove
            </button>
        `;

        chefCard.querySelector(".remove-chef-btn")
            .addEventListener("click", () => removeChef(chef));

        chefStats.appendChild(chefCard);

    });

}
function updateCounts() {

    const count = status => {

        return orders.filter(
            order => order.status === status
        ).length;

    };

    document.getElementById("todoCount").textContent =
        count("todo");

    document.getElementById("progressCount").textContent =
        count("progress");

    document.getElementById("servedCount").textContent =
        count("served");

}

let draggedOrderId = null;

function renderOrders() {

    todoList.innerHTML = "";

    progressList.innerHTML = "";

    servedList.innerHTML = "";

    const search = searchInput.value.toLowerCase().trim();

    const priority = priorityFilter.value;

    const filteredOrders = orders.filter(order => {

        const matchesSearch =

            order.title.toLowerCase().includes(search) ||

            order.chef.toLowerCase().includes(search) ||

            order.description.toLowerCase().includes(search);

        const matchesPriority =

            priority === "All" ||

            order.priority === priority;

        return matchesSearch && matchesPriority;

    });

    const columns = {

        todo: todoList,

        progress: progressList,

        served: servedList

    };

    filteredOrders.forEach(order => {

        const card = document.createElement("article");

        card.className = "order-card";

        card.draggable = true;

        card.dataset.id = order.id;

        if (isOverdue(order)) {

            card.classList.add("overdue");

        }

        const overdueText = isOverdue(order)

            ? `<span class="overdue-label"> OVERDUE</span>`

            : "";

        let movementButtons = "";

        if (order.status === "todo") {

            movementButtons = `

                <button
                    data-action="move"
                    data-target="progress"
                >
                    Move to In Progress →
                </button>

            `;

        }

        if (order.status === "progress") {

            movementButtons = `

                <button
                    data-action="move"
                    data-target="todo"
                >
                    ← Move to To Do
                </button>

                <button
                    data-action="move"
                    data-target="served"
                >
                    Move to Served →
                </button>

            `;

        }

        if (order.status === "served") {

            movementButtons = `

                <button
                    data-action="move"
                    data-target="progress"
                >
                    ← Move to In Progress
                </button>

            `;

        }

        card.innerHTML = `

            <span class="priority ${order.priority}">
                ${order.priority} Priority
            </span>

            <h4>${escapeHTML(order.title)}</h4>

            <p class="description">
                ${escapeHTML(
                    order.description || "No description provided."
                )}
            </p>

            <div class="order-details">

                <span>
                     ${formatDeadline(order.deadline)}
                </span>

                <span>
                     Chef ${escapeHTML(order.chef)}
                </span>

                ${overdueText}

            </div>

            <div class="card-actions">

                ${movementButtons}

                <button data-action="edit">
                    Edit
                </button>

                <button
                    data-action="delete"
                    class="delete-btn"
                >
                    Delete
                </button>

            </div>

        `;

        card.querySelectorAll("button").forEach(button => {

            button.addEventListener("click", () => {

                const action = button.dataset.action;

                if (action === "move") {

                    moveOrderToStatus(
                        order.id,
                        button.dataset.target
                    );

                }

                if (action === "edit") {

                    editOrder(order.id);

                }

                if (action === "delete") {

                    deleteOrder(order.id);

                }

            });

        });

        card.addEventListener("dragstart", event => {

            draggedOrderId = order.id;

            event.dataTransfer.setData(
                "text/plain",
                String(order.id)
            );

            event.dataTransfer.effectAllowed = "move";

            setTimeout(() => {

                card.classList.add("dragging");

            }, 0);

        });

        card.addEventListener("dragend", () => {

            draggedOrderId = null;

            card.classList.remove("dragging");

            document.querySelectorAll(".order-list")
                .forEach(list => {

                    list.classList.remove("drag-over");

                });

        });

        columns[order.status].appendChild(card);

    });

    updateEmptyMessages();

    updateCounts();

    updateSummary();

}

function updateEmptyMessages() {

    const lists = [
        todoList,
        progressList,
        servedList
    ];

    lists.forEach(list => {

        if (list.children.length === 0) {

            const message = document.createElement("p");

            message.className = "empty-message";

            const messages = {

                todo: "No pending orders!",

                progress: "Nothing cooking yet!",

                served: "No orders served yet!"

            };

            message.textContent = messages[list.dataset.status];

            list.appendChild(message);

        }

    });

}

function moveOrderToStatus(id, newStatus) {

    const order = orders.find(
        item => String(item.id) === String(id)
    );

    if (!order) {
        return;
    }

    const validStatuses = [
        "todo",
        "progress",
        "served"
    ];

    if (!validStatuses.includes(newStatus)) {
        return;
    }

    order.status = newStatus;

    saveOrders();

    renderOrders();

}

document.querySelectorAll(".order-list").forEach(list => {

    list.addEventListener("dragover", event => {

        event.preventDefault();

        list.classList.add("drag-over");

    });

    list.addEventListener("dragleave", event => {

        if (!list.contains(event.relatedTarget)) {

            list.classList.remove("drag-over");

        }

    });

    list.addEventListener("drop", event => {

        event.preventDefault();

        const id =

            event.dataTransfer.getData("text/plain") ||

            String(draggedOrderId);

        const order = orders.find(
            item => String(item.id) === String(id)
        );

        if (order) {

            order.status = list.dataset.status;

            saveOrders();

            renderOrders();

        }

        list.classList.remove("drag-over");

    });

});

function openModal() {

    orderForm.reset();

    document.getElementById("orderId").value = "";

    document.getElementById("modalTitle").textContent =
        "Create New Order";

    document.getElementById("saveOrderBtn").textContent =
        "Create Order";

    document.getElementById("formError").textContent = "";

    document.getElementById("orderDeadline").min = getToday();

    renderChefOptions();

    orderModal.classList.remove("hidden");

}

document.getElementById("addOrderBtn").addEventListener(
    "click",
    openModal
);

function closeModal() {

    orderModal.classList.add("hidden");

}

document.getElementById("closeModal").addEventListener(
    "click",
    closeModal
);

document.getElementById("cancelModal").addEventListener(
    "click",
    closeModal
);

orderModal.addEventListener("click", event => {

    if (event.target === orderModal) {

        closeModal();

    }

});

orderForm.addEventListener("submit", event => {

    event.preventDefault();

    const id = document.getElementById("orderId").value;

    const title = document.getElementById("orderTitle")
        .value.trim();

    const description = document.getElementById("orderDescription")
        .value.trim();

    const deadline = document.getElementById("orderDeadline")
        .value;

    const priority = document.getElementById("orderPriority")
        .value;

    const chef = document.getElementById("orderChef")
        .value;

    const error = document.getElementById("formError");

    error.textContent = "";

    if (!title || !deadline || !priority || !chef) {

        error.textContent =
            "Please fill in all required fields.";

        return;

    }

    if (!chefs.includes(chef)) {

        error.textContent =
            "Please select a valid chef.";

        return;

    }

    const selectedDate = new Date(deadline + "T00:00:00");

    if (isNaN(selectedDate.getTime())) {

        error.textContent =
            "Please enter a valid deadline.";

        return;

    }

    if (!id && deadline < getToday()) {

        error.textContent =
            "Deadline cannot be in the past.";

        return;

    }

    if (id) {

        const existingOrder = orders.find(
            order => String(order.id) === String(id)
        );

        if (!existingOrder) {

            error.textContent = "Order not found.";

            return;

        }

        existingOrder.title = title;

        existingOrder.description = description;

        existingOrder.deadline = deadline;

        existingOrder.priority = priority;

        existingOrder.chef = chef;

    } else {

        const newOrder = {

            id: generateId(),

            title: title,

            description: description,

            deadline: deadline,

            priority: priority,

            chef: chef,

            status: "todo"

        };

        orders.push(newOrder);

    }

    saveOrders();

    renderOrders();

    closeModal();

});
function editOrder(id) {

    const order = orders.find(
        item => String(item.id) === String(id)
    );

    if (!order) {
        return;
    }

    document.getElementById("orderId").value = order.id;

    document.getElementById("orderTitle").value =
        order.title;

    document.getElementById("orderDescription").value =
        order.description;

    document.getElementById("orderDeadline").value =
        order.deadline;

    document.getElementById("orderPriority").value =
        order.priority;

    renderChefOptions();

    document.getElementById("orderChef").value =
        order.chef;

    document.getElementById("modalTitle").textContent =
        "Edit Order";

    document.getElementById("saveOrderBtn").textContent =
        "Save Changes";

    document.getElementById("formError").textContent = "";

    document.getElementById("orderDeadline").removeAttribute("min");

    orderModal.classList.remove("hidden");

}

function deleteOrder(id) {

    const confirmation = confirm(
        "Are you sure you want to delete this order?"
    );

    if (!confirmation) {
        return;
    }

    orders = orders.filter(
        order => String(order.id) !== String(id)
    );

    saveOrders();

    renderOrders();

}

searchInput.addEventListener(
    "input",
    renderOrders
);

priorityFilter.addEventListener(
    "change",
    renderOrders
);

const qrInput = document.getElementById("registrationLink");

const qrImage = document.getElementById("qrImage");

const qrPlaceholder = document.getElementById("qrPlaceholder");

const qrStatus = document.getElementById("qrStatus");

const retryQR = document.getElementById("retryQR");

const downloadQR = document.getElementById("downloadQR");

let qrRequestNumber = 0;

function generateQRCode() {

    const link = qrInput.value.trim();

    if (!link) {

        qrStatus.textContent =
            "Please enter an event registration URL.";

        retryQR.classList.add("hidden");

        return;

    }

    let validURL;

    try {

        validURL = new URL(link);

        if (
            validURL.protocol !== "http:" &&
            validURL.protocol !== "https:"
        ) {

            throw new Error("Invalid URL protocol");

        }

    } catch (error) {

        qrStatus.textContent =
            "Please enter a valid HTTP or HTTPS URL.";

        retryQR.classList.add("hidden");

        return;

    }

    const requestNumber = ++qrRequestNumber;

    qrStatus.textContent =
        "Preparing your QR code...";

    retryQR.classList.add("hidden");

    qrImage.classList.add("hidden");

    downloadQR.classList.add("hidden");

    qrPlaceholder.classList.remove("hidden");

    qrPlaceholder.querySelector("p").textContent =
        "Generating QR code...";

    const imageURL =
        "https://api.qrserver.com/v1/create-qr-code/" +
        "?size=250x250&data=" +
        encodeURIComponent(validURL.href);

    const image = new Image();

    image.onload = function() {

        if (requestNumber !== qrRequestNumber) {
            return;
        }

        qrImage.src = image.src;

        qrImage.classList.remove("hidden");

        qrPlaceholder.classList.add("hidden");

        downloadQR.href = image.src;

        downloadQR.classList.remove("hidden");

        qrStatus.textContent =
            "QR code generated successfully!";

    };

    image.onerror = function() {

        if (requestNumber !== qrRequestNumber) {
            return;
        }

        qrStatus.textContent =
            "Could not generate QR code. Check your internet connection.";

        qrPlaceholder.querySelector("p").textContent =
            "QR code unavailable.";

        qrPlaceholder.classList.remove("hidden");

        retryQR.classList.remove("hidden");

    };

    image.src = imageURL;

}

document.getElementById("generateQR").addEventListener(
    "click",
    generateQRCode
);

retryQR.addEventListener(
    "click",
    generateQRCode
);

renderChefOptions();

renderOrders();