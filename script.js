


let applications = [];

try {
    const savedData = localStorage.getItem("jobApplications");
    const parsedData = savedData ? JSON.parse(savedData) : [];

    applications = Array.isArray(parsedData) ? parsedData : [];
} catch (error) {
    console.error("Unable to load saved applications:", error);
    applications = [];
}

/* Get HTML elements */

const jobForm = document.getElementById("jobForm");
const companyInput = document.getElementById("company");
const jobTitleInput = document.getElementById("jobTitle");
const applyDateInput = document.getElementById("applyDate");
const statusInput = document.getElementById("status");
const applicationList = document.getElementById("applicationList");

const searchInput = document.getElementById("searchInput");
const filterStatus = document.getElementById("filterStatus");

/* Save applications */

function saveApplications() {
    localStorage.setItem(
        "jobApplications",
        JSON.stringify(applications)
    );
}

/* Add application */

jobForm.addEventListener("submit", function(event) {
    event.preventDefault();

    /** @type {JobApplication} */
    const application = {
        company: companyInput.value.trim(),
        jobTitle: jobTitleInput.value.trim(),
        date: applyDateInput.value,
        status: statusInput.value
    };

    if (
        !application.company ||
        !application.jobTitle ||
        !application.date
    ) {
        alert("Please fill in all fields.");
        return;
    }

    applications.push(application);

    saveApplications();
    displayApplications();
    updateStatistics();

    jobForm.reset();

    alert("Application Added Successfully!");
});

/* Display applications */

function displayApplications() {
    applicationList.innerHTML = "";

    const searchText = searchInput.value.toLowerCase().trim();
    const selectedStatus = filterStatus.value;

    const filteredApplications = applications
        .map(function(app, index) {
            return {
                app: app,
                index: index
            };
        })
        .filter(function(item) {
            const app = item.app;

            const matchesSearch =
                app.company.toLowerCase().includes(searchText) ||
                app.jobTitle.toLowerCase().includes(searchText);

            const matchesStatus =
                selectedStatus === "All" ||
                app.status === selectedStatus;

            return matchesSearch && matchesStatus;
        });

    if (filteredApplications.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 5;
        cell.className = "empty-message";

        if (applications.length === 0) {
            cell.textContent = "No applications yet.";
        } else {
            cell.textContent = "No matching applications found.";
        }

        row.appendChild(cell);
        applicationList.appendChild(row);

        return;
    }

    filteredApplications.forEach(function(item) {
        const app = item.app;
        const index = item.index;

        const row = document.createElement("tr");

        const companyCell = document.createElement("td");
        const titleCell = document.createElement("td");
        const dateCell = document.createElement("td");
        const statusCell = document.createElement("td");
        const actionCell = document.createElement("td");

        companyCell.textContent = app.company;
        titleCell.textContent = app.jobTitle;
        dateCell.textContent = app.date;

        /* Create status badge */

        const statusBadge = document.createElement("span");

        statusBadge.textContent = app.status;
        statusBadge.className =
            "status-badge " + app.status.toLowerCase();

        statusCell.appendChild(statusBadge);

        /* Edit button */

        const editButton = document.createElement("button");

        editButton.textContent = "Edit";
        editButton.type = "button";

        editButton.addEventListener("click", function() {
            editApplication(index);
        });

        /* Delete button */

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.type = "button";

        deleteButton.addEventListener("click", function() {
            deleteApplication(index);
        });

        /* Add buttons to table */

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(companyCell);
        row.appendChild(titleCell);
        row.appendChild(dateCell);
        row.appendChild(statusCell);
        row.appendChild(actionCell);

        applicationList.appendChild(row);
    });
}

/* Edit application */

/**
 * @param {number} index
 */
function editApplication(index) {
    const app = applications[index];

    if (!app) {
        return;
    }

    const newCompany = prompt(
        "Enter company name:",
        app.company
    );

    if (newCompany === null) {
        return;
    }

    const newTitle = prompt(
        "Enter job title:",
        app.jobTitle
    );

    if (newTitle === null) {
        return;
    }

    const newDate = prompt(
        "Enter application date (YYYY-MM-DD):",
        app.date
    );

    if (newDate === null) {
        return;
    }

    const newStatus = prompt(
        "Enter status: Applied, Interview, Selected, Rejected",
        app.status
    );

    if (newStatus === null) {
        return;
    }

    const allowedStatuses = [
        "Applied",
        "Interview",
        "Selected",
        "Rejected"
    ];

    if (
        newCompany.trim() === "" ||
        newTitle.trim() === "" ||
        newDate.trim() === "" ||
        !allowedStatuses.includes(newStatus.trim())
    ) {
        alert("Invalid details. Please try again.");
        return;
    }

    app.company = newCompany.trim();
    app.jobTitle = newTitle.trim();
    app.date = newDate.trim();
    app.status = newStatus.trim();

    saveApplications();
    displayApplications();
    updateStatistics();

    alert("Application Updated Successfully!");
}

/* Delete application */

/**
 * @param {number} index
 */
function deleteApplication(index) {
    if (!applications[index]) {
        return;
    }

    const confirmDelete = confirm(
        "Are you sure you want to delete this application?"
    );

    if (confirmDelete) {
        applications.splice(index, 1);

        saveApplications();
        displayApplications();
        updateStatistics();

        alert("Application Deleted Successfully!");
    }
}

/* Update dashboard statistics */

function updateStatistics() {
    document.getElementById("totalCount").textContent =
        applications.length;

    document.getElementById("interviewCount").textContent =
        applications.filter(function(app) {
            return app.status === "Interview";
        }).length;

    document.getElementById("selectedCount").textContent =
        applications.filter(function(app) {
            return app.status === "Selected";
        }).length;

    document.getElementById("rejectedCount").textContent =
        applications.filter(function(app) {
            return app.status === "Rejected";
        }).length;
}

/* Search applications */

searchInput.addEventListener("input", function() {
    displayApplications();
});

/* Filter applications */

filterStatus.addEventListener("change", function() {
    displayApplications();
});

/* Initial display */

displayApplications();
updateStatistics();

console.log("Job Application Tracker is running successfully!");
