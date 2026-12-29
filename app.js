
const containers = [
    {
        id: 1,
        name: "Frontend UI",
        platform: "ECS Fargate",
        status: "Running"
    },
    {
        id: 2,
        name: "Backend API",
        platform: "ECS Fargate",
        status: "Running"
    },
    {
        id: 3,
        name: "Background Worker",
        platform: "EKS",
        status: "Running"
    },
    {
        id: 4,
        name: "MySQL Database",
        platform: "ECS",
        status: "Stopped"
    }
];

const images = [
    "fde-frontend:v1",
    "fde-backend:v1",
    "fde-worker:v1"
];

const table = document.getElementById("containerTable");
const imageList = document.getElementById("imageList");
const message = document.getElementById("message");

// Render container workloads
function renderContainers() {
    table.innerHTML = "";

    containers.forEach(container => {
        const row = document.createElement("tr");

        const name = document.createElement("td");
        name.textContent = container.name;

        const platform = document.createElement("td");
        platform.textContent = container.platform;

        const statusCell = document.createElement("td");
        const status = document.createElement("span");
        status.className = "status " +
            container.status.toLowerCase();
        status.textContent = container.status;
        statusCell.appendChild(status);

        const actionCell = document.createElement("td");
        const button = document.createElement("button");
        button.className = "action-btn";
        button.textContent =
            container.status === "Running" ? "Stop" : "Start";

        button.addEventListener("click", () => {
            container.status =
                container.status === "Running"
                    ? "Stopped"
                    : "Running";

            updateDashboard();
            showMessage(
                container.name + " is now " + container.status
            );
        });

        actionCell.appendChild(button);

        row.append(name, platform, statusCell, actionCell);
        table.appendChild(row);
    });
}

// Render ECR images
function renderImages() {
    imageList.innerHTML = "";

    images.forEach(image => {
        const item = document.createElement("div");
        item.className = "image-item";

        const name = document.createElement("span");
        name.textContent = image;

        const label = document.createElement("strong");
        label.textContent = "ECR";

        item.append(name, label);
        imageList.appendChild(item);
    });
}

// Update dashboard statistics
function updateDashboard() {
    document.getElementById("totalContainers").textContent =
        containers.length;

    document.getElementById("runningContainers").textContent =
        containers.filter(c => c.status === "Running").length;

    document.getElementById("totalImages").textContent =
        images.length;

    document.getElementById("activeServices").textContent =
        new Set(
            containers
                .filter(c => c.status === "Running")
                .map(c => c.platform)
        ).size;

    renderContainers();
}

// Display notifications
function showMessage(text) {
    message.textContent = text;
}

// Demo deployment actions
document.getElementById("deployEcs")
    .addEventListener("click", () => {
        showMessage("Demo: ECS deployment requested!");
    });

document.getElementById("deployEks")
    .addEventListener("click", () => {
        showMessage("Demo: Kubernetes deployment requested!");
    });

document.getElementById("buildImage")
    .addEventListener("click", () => {
        showMessage("Demo: Docker image build requested!");
    });

document.getElementById("refreshBtn")
    .addEventListener("click", () => {
        updateDashboard();
        renderImages();
        showMessage("Dashboard refreshed successfully!");
    });

// Initial rendering
updateDashboard();
renderImages();