class Dashboard {
    constructor() {
        this.sidebar = document.getElementById("sidebar")
        this.menuToggle = document.getElementById("menuToggle")
        this.darkModeToggle = document.getElementById("darkModeToggle")
        this.darkModeIcon = document.getElementById("darkModeIcon")
        this.searchInput = document.getElementById("searchInput")
        this.mobileSearchInput = document.getElementById("mobileSearchInput")
        this.tableSearchInput = document.getElementById("tableSearchInput")
        this.notificationDropdown = document.getElementById("notificationDropdown")
        this.userDropdown = document.getElementById("userDropdown")
        this.overlay = document.getElementById("overlay")
        this.resizeTimeoutId = null

        this.isDarkMode = localStorage.getItem("darkMode") === "true"
        this.isSidebarCollapsed = false

        this.init()
    }

    init() {
        this.setupEventListeners()
        this.initDarkMode()
        this.initCharts()
        this.setupDropdowns()
        this.finishLoading()
    }

    setupEventListeners() {
        // Sidebar toggle
        this.menuToggle.addEventListener("click", () => this.toggleSidebar())

        // Dark mode toggle
        this.darkModeToggle.addEventListener("click", () => this.toggleDarkMode())

        // Search
        if (this.searchInput) {
            this.searchInput.addEventListener("input", (e) => this.handleSearch(e.target.value))
        }
        if (this.mobileSearchInput) {
            this.mobileSearchInput.addEventListener("input", (e) => this.handleSearch(e.target.value))
        }
        if (this.tableSearchInput) {
            this.tableSearchInput.addEventListener("input", (e) => this.handleSearch(e.target.value))
        }

        // Nav items
        document.querySelectorAll(".nav-item").forEach((item) => {
            item.addEventListener("click", () => {
                this.handleNavigation(item)
                // Close on mobile
                if (window.innerWidth <= 768) {
                    this.closeMobileSidebar()
                }
            })
        })

        // Close dropdowns on outside click
        document.addEventListener("click", (e) => this.handleOutsideClick(e))

        // Chart resize on window resize
        window.addEventListener("resize", () => this.scheduleChartResize())

        // Chart resize after sidebar transition
        this.sidebar.addEventListener("transitionend", (e) => {
            if (e.propertyName === "width" || e.propertyName === "left") {
                this.resizeCharts()
            }
        })

        // Overlay closes sidebar
        if (this.overlay) {
            this.overlay.addEventListener("click", () => this.closeMobileSidebar())
        }
    }

    toggleSidebar() {
        const isMobile = window.innerWidth <= 768
        if (isMobile) {
            // Mobile: 'open' only
            this.sidebar.classList.toggle("open")
            this.toggleOverlay(this.sidebar.classList.contains("open"))
        } else {
            this.isSidebarCollapsed = !this.isSidebarCollapsed
            this.sidebar.classList.toggle("collapsed", this.isSidebarCollapsed)
            // Remove mobile class on desktop
            this.sidebar.classList.remove("open")
            this.toggleOverlay(false)
        }

        // Schedule chart resize
        this.scheduleChartResize()
    }

    closeMobileSidebar() {
        this.sidebar.classList.remove("open")
        this.toggleOverlay(false)
    }

    toggleOverlay(shouldShow) {
        if (!this.overlay) return
        this.overlay.classList.toggle("active", shouldShow)
    }

    toggleDarkMode() {
        this.isDarkMode = !this.isDarkMode
        document.documentElement.classList.toggle("dark", this.isDarkMode)
        localStorage.setItem("darkMode", this.isDarkMode)

        // Update icon
        this.darkModeIcon.className = this.isDarkMode ? "fas fa-sun" : "fas fa-moon"

        // Update charts for dark mode
        this.updateChartsForTheme()
    }

    initDarkMode() {
        if (this.isDarkMode) {
            document.documentElement.classList.add("dark")
            this.darkModeIcon.className = "fas fa-sun"
        }
    }

    setupDropdowns() {
        // Notification dropdown
        this.notificationDropdown.querySelector(".navbar-button").addEventListener("click", (e) => {
            e.stopPropagation()
            this.toggleDropdown(this.notificationDropdown)
        })

        // User dropdown
        this.userDropdown.querySelector(".navbar-button").addEventListener("click", (e) => {
            e.stopPropagation()
            this.toggleDropdown(this.userDropdown)
        })
    }

    toggleDropdown(dropdown) {
        // Close other dropdowns
        document.querySelectorAll(".dropdown").forEach((d) => {
            if (d !== dropdown) {
                d.classList.remove("active")
            }
        })

        dropdown.classList.toggle("active")
    }

    handleOutsideClick(e) {
        if (!e.target.closest(".dropdown")) {
            document.querySelectorAll(".dropdown").forEach((d) => {
                d.classList.remove("active")
            })
        }
    }

    handleNavigation(item) {
        // Remove active class from all items
        document.querySelectorAll(".nav-item").forEach((navItem) => {
            navItem.classList.remove("active")
        })

        // Add active class to clicked item
        item.classList.add("active")

        // no-op
    }

    handleSearch(query) {
        console.log("[v0] Search query:", query)

        // Filter table rows based on search
        const tableRows = document.querySelectorAll("#usersTable tbody tr")
        tableRows.forEach((row) => {
            const text = row.textContent.toLowerCase()
            const matches = text.includes(query.toLowerCase())
            row.style.display = matches ? "" : "none"
        })
    }

    initCharts() {
        this.createRevenueChart()
        this.createTrafficChart()
        this.hideChartSkeletons()
    }

    createRevenueChart() {
        const ctx = document.getElementById("revenueChart").getContext("2d")

        this.revenueChart = new Chart(ctx, {
            type: "line",
            data: {
                labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
                datasets: [
                    {
                        label: "Revenue",
                        data: [12000, 19000, 15000, 25000, 22000, 30000],
                        borderColor: "#1f3a5f",
                        backgroundColor: "rgba(31, 58, 95, 0.1)",
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                    },
                ],
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false,
                    },
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: "rgba(0, 0, 0, 0.1)",
                        },
                    },
                    x: {
                        grid: {
                            display: false,
                        },
                    },
                },
            },
        })
    }

    createTrafficChart() {
        const ctx = document.getElementById("trafficChart").getContext("2d")

        this.trafficChart = new Chart(ctx, {
            type: "doughnut",
            data: {
                labels: ["Direct", "Social", "Search", "Email"],
                datasets: [
                    {
                        data: [45, 25, 20, 10],
                        backgroundColor: ["#1f3a5f", "#475569", "#64748b", "#94a3b8"],
                        borderWidth: 0,
                    },
                ],
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: "bottom",
                        labels: {
                            padding: 20,
                            usePointStyle: true,
                        },
                    },
                },
            },
        })
    }

    hideChartSkeletons() {
        document.querySelectorAll(".chart-container.loading-target .skeleton-overlay").forEach((el) => {
            el.style.display = "none"
        })
    }

    finishLoading() {
        document.body.classList.remove("loading")
    }

    updateChartsForTheme() {
        const textColor = this.isDarkMode ? "#f1f5f9" : "#374151"
        const gridColor = this.isDarkMode ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)"

        // Update revenue chart
        if (this.revenueChart) {
            this.revenueChart.options.scales.y.ticks.color = textColor
            this.revenueChart.options.scales.x.ticks.color = textColor
            this.revenueChart.options.scales.y.grid.color = gridColor
            this.revenueChart.data.datasets[0].borderColor = this.isDarkMode ? "#60a5fa" : "#1f3a5f"
            this.revenueChart.data.datasets[0].backgroundColor = this.isDarkMode
                ? "rgba(96, 165, 250, 0.1)"
                : "rgba(31, 58, 95, 0.1)"
            this.revenueChart.update()
        }

        // Update traffic chart
        if (this.trafficChart) {
            this.trafficChart.options.plugins.legend.labels.color = textColor
            this.trafficChart.data.datasets[0].backgroundColor = this.isDarkMode
                ? ["#60a5fa", "#94a3b8", "#64748b", "#475569"]
                : ["#1f3a5f", "#475569", "#64748b", "#94a3b8"]
            this.trafficChart.update()
        }
    }

    scheduleChartResize() {
        if (this.resizeTimeoutId) {
            clearTimeout(this.resizeTimeoutId)
        }
        // Match CSS transition duration (~300ms)
        this.resizeTimeoutId = setTimeout(() => this.resizeCharts(), 350)
    }

    resizeCharts() {
        if (this.revenueChart && typeof this.revenueChart.resize === "function") {
            this.revenueChart.resize()
        }
        if (this.trafficChart && typeof this.trafficChart.resize === "function") {
            this.trafficChart.resize()
        }
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
    new Dashboard()
})

// Handle responsive sidebar on window resize
window.addEventListener("resize", () => {
    const sidebar = document.getElementById("sidebar")
    const overlay = document.getElementById("overlay")
    if (window.innerWidth > 768) {
        // Leaving mobile -> desktop: remove 'open'
        sidebar.classList.remove("open")
        if (overlay) overlay.classList.remove("active")
    } else {
        // Leaving desktop -> mobile: remove 'collapsed' state
        sidebar.classList.remove("collapsed")
    }
})
