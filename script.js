"use strict";

const STORAGE_KEY = "jobApplications";
const ALLOWED_STATUSES = ["Applied", "Interview", "Selected", "Rejected"];

let applications = loadApplications();
let editingIndex = null;

/* HTML elements */
const jobForm = document.getElementById("jobForm");
const formHeading = document.getElementById("formHeading");
const companyInput = document.getElementById("company");
const jobTitleInput = document.getElementById("jobTitle");
const applyDateInput = document.getElementById("applyDate");
const statusInput = document.getElementById("status");
const submitButton = document.getElementById("submitButton");
const cancelEditButton = document.getElementById("cancelEditButton");
const formMessage = document.getElementById("formMessage");
const applicationList = document.getElementById("applicationList");

const searchInput = document.getElementById("searchInput");
const filterStatus = document.getElementById("filterStatus");

/* Storage helpers */
function normalizeApplication(item) {
    const rawStatus = String(item.status || "Applied").trim();
    const matchedStatus = ALLOWED_STATUSES.find(
        s => s.toLowerCase() === rawStatus.toLowerCase()
    ) || "Applied";

    return {
        company: String(item.company || "").trim(),
        jobTitle: String(item.jobTitle || "").trim(),
        date: String(item.date || "").trim(),
        status: matchedStatus
    };
}

function loadApplications() {
    try {
        const savedData = localStorage.getItem(STORAGE_KEY);
        const parsedData = savedData ? JSON.parse(savedData) : [];
        if (!Array.isArray(parsedData)) return [];
        return parsedData
            .filter(item => item && typeof item === "object")
            .map(normalizeApplication);
    } catch (error) {
        console.error("Unable to load saved applications:", error);
        return [];
    }
}

function saveApplications() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
        return true;
    } catch (error) {
        console.error("Unable to save applications:", error);
        showMessage("Could not save data. Check browser storage.", true);
        return false;
    }
}

function showMessage(message, isError = false) {
    formMessage.textContent = message;
    formMessage.classList.toggle("error", isError);
}

function resetForm() {
    jobForm.reset();
    editingIndex = null;
    formHeading.textContent = "Add Job Application";
    submitButton.textContent = "Add Application";
    cancelEditButton.hidden = true;
}

/* Add or update application */
jobForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const company = companyInput.value.trim();
    const jobTitle = jobTitleInput.value.trim();
    const date = applyDateInput.value.trim();
    const status = statusInput.value;

    if (!company || !jobTitle || !date) {
        showMessage("Please fill in all fields.", true);
        return;
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        showMessage("Please select a valid application date.", true);
        applyDateInput.focus();
        return;
    }

    if (!ALLOWED_STATUSES.includes(status)) {
        showMessage("Please select a valid application status.", true);
        return;
    }

    const application = { company, jobTitle, date, status };
    const isEditing = editingIndex !== null;

    if (isEditing) {
        if (!applications[editingIndex]) {
            resetForm();
            showMessage("Application record not found.", true);
            return;
        }
        applications[editingIndex] = application;
    } else {
        applications.push(application);
    }

    if (!saveApplications()) {
        return;
    }

    resetForm();
    displayApplications();
    updateStatistics();
    showMessage(
        isEditing
            ? "Application updated successfully!"
            : "Application added successfully!"
    );
});

cancelEditButton.addEventListener("click", function() {
    resetForm();
    showMessage("Editing cancelled.");
});

/* Display applications */
function displayApplications() {
    applicationList.replaceChildren();

    const searchText = searchInput.value.toLowerCase().trim();
    const selectedStatus = filterStatus.value;

    const filteredApplications = applications
        .map((app, index) => ({ app, index }))
        .filter(({ app }) => {
            const matchesSearch =
                app.company.toLowerCase().includes(searchText) ||
                app.jobTitle.toLowerCase().includes(searchText);

            const matchesStatus =
                selectedStatus === "All" || app.status === selectedStatus;

            return matchesSearch && matchesStatus;
        });

    if (filteredApplications.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        cell.colSpan = 5;
        cell.className = "empty-message";
        cell.textContent =
            applications.length === 0
                ? "No applications yet."
                : "No matching applications found.";
        row.appendChild(cell);
        applicationList.appendChild(row);
        return;
    }

    filteredApplications.forEach(({ app, index }) => {
        const row = document.createElement("tr");

        const companyCell = document.createElement("td");
        const titleCell = document.createElement("td");
        const dateCell = document.createElement("td");
        const statusCell = document.createElement("td");
        const actionCell = document.createElement("td");

        companyCell.textContent = app.company;
        titleCell.textContent = app.jobTitle;
        dateCell.textContent = app.date;

        const statusBadge = document.createElement("span");
        statusBadge.textContent = app.status;
        statusBadge.className = "status-badge " + app.status.toLowerCase();
        statusCell.appendChild(statusBadge);

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.type = "button";
        editButton.addEventListener("click", () => startEdit(index));

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";
        deleteButton.addEventListener("click", () => deleteApplication(index));

        actionCell.append(editButton, deleteButton);
        row.append(companyCell, titleCell, dateCell, statusCell, actionCell);
        applicationList.appendChild(row);
    });
}

/* Edit application using the main form */
function startEdit(index) {
    const app = applications[index];
    if (!app) return;

    editingIndex = index;
    companyInput.value = app.company;
    jobTitleInput.value = app.jobTitle;
    applyDateInput.value = app.date;
    statusInput.value = app.status;

    formHeading.textContent = "Edit Job Application";
    submitButton.textContent = "Update Application";
    cancelEditButton.hidden = false;

    showMessage(`Editing application for ${app.company}.`);
    companyInput.focus();
    jobForm.scrollIntoView({ behavior: "smooth", block: "center" });
}

/* Delete application */
function deleteApplication(index) {
    const app = applications[index];
    if (!app) return;

    if (!confirm(`Delete the application for ${app.company}?`)) {
        return;
    }

    applications.splice(index, 1);

    if (editingIndex === index) {
        resetForm();
    } else if (editingIndex !== null && index < editingIndex) {
        editingIndex -= 1;
    }

    if (!saveApplications()) return;

    displayApplications();
    updateStatistics();
    showMessage("Application deleted successfully!");
}

/* Update dashboard statistics */
function updateStatistics() {
    document.getElementById("totalCount").textContent = String(applications.length);
    document.getElementById("interviewCount").textContent = String(
        applications.filter(app => app.status === "Interview").length
    );
    document.getElementById("selectedCount").textContent = String(
        applications.filter(app => app.status === "Selected").length
    );
    document.getElementById("rejectedCount").textContent = String(
        applications.filter(app => app.status === "Rejected").length
    );
}

/* Search & filter */
searchInput.addEventListener("input", displayApplications);
filterStatus.addEventListener("change", displayApplications);

/* Initial display */
displayApplications();
updateStatistics();
