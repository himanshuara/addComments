(function () {
    "use strict";

    var tasks = [
        {
            refId: "55259",
            indusId: "IN-1058743",
            siteName: "Pune-South-GBT-17",
            siteType: "GBT",
            taskType: "Maintenance",
            circle: "West",
            vendor: "Skyline Infra",
            createdAt: "2026-02-09T09:30:00",
            completionAt: "2026-02-10T17:45:00",
            defectsFound: 0,
            defectTotal: 10,
            aiRecommendation: false,
            status: "Pending",
            signedAt: null,
            aiReportUrl: "#"
        },
        {
            refId: "55300",
            indusId: "IN-1058780",
            siteName: "Jaipur-RTP-08",
            siteType: "RTP",
            taskType: "Installation",
            circle: "North",
            vendor: "Apex Towers",
            createdAt: "2026-02-06T10:45:00",
            completionAt: "2026-02-08T15:45:00",
            defectsFound: 5,
            defectTotal: 10,
            aiRecommendation: true,
            status: "Approved",
            signedAt: "2026-02-09T09:10:00",
            aiReportUrl: "#"
        },
        {
            refId: "55321",
            indusId: "IN-1058900",
            siteName: "Chennai-GBM-22",
            siteType: "GBM",
            taskType: "Maintenance",
            circle: "South",
            vendor: "Nexa Telecom Works",
            createdAt: "2026-02-04T11:00:00",
            completionAt: "2026-02-06T16:30:00",
            defectsFound: 3,
            defectTotal: 10,
            aiRecommendation: true,
            status: "Approved",
            signedAt: "2026-02-07T19:00:00",
            aiReportUrl: "#"
        },
        {
            refId: "55398",
            indusId: "IN-1059021",
            siteName: "Patna-RTT-11",
            siteType: "RTT",
            taskType: "Maintenance",
            circle: "East",
            vendor: "Horizon Buildcom",
            createdAt: "2026-02-03T08:20:00",
            completionAt: "2026-02-05T18:10:00",
            defectsFound: 6,
            defectTotal: 10,
            aiRecommendation: true,
            status: "Rejected",
            signedAt: "2026-02-06T11:45:00",
            aiReportUrl: "#"
        },
        {
            refId: "55410",
            indusId: "IN-1059154",
            siteName: "Ahmedabad-GBT-31",
            siteType: "GBT",
            taskType: "Installation",
            circle: "West",
            vendor: "Skyline Infra",
            createdAt: "2026-02-10T10:00:00",
            completionAt: "2026-02-12T09:15:00",
            defectsFound: 1,
            defectTotal: 10,
            aiRecommendation: false,
            status: "Pending",
            signedAt: null,
            aiReportUrl: "#"
        },
        {
            refId: "55433",
            indusId: "IN-1059215",
            siteName: "Lucknow-GBT-13",
            siteType: "GBT",
            taskType: "Maintenance",
            circle: "North",
            vendor: "Axon Field Services",
            createdAt: "2026-02-01T09:00:00",
            completionAt: "2026-02-03T12:20:00",
            defectsFound: 7,
            defectTotal: 10,
            aiRecommendation: true,
            status: "Pending",
            signedAt: null,
            aiReportUrl: "#"
        },
        {
            refId: "55458",
            indusId: "IN-1059350",
            siteName: "Coimbatore-RTP-07",
            siteType: "RTP",
            taskType: "Installation",
            circle: "South",
            vendor: "TowerServe Projects",
            createdAt: "2026-01-29T15:45:00",
            completionAt: "2026-02-01T11:30:00",
            defectsFound: 2,
            defectTotal: 10,
            aiRecommendation: false,
            status: "Approved",
            signedAt: "2026-02-04T14:00:00",
            aiReportUrl: "#"
        },
        {
            refId: "55482",
            indusId: "IN-1059433",
            siteName: "Kolkata-GBM-04",
            siteType: "GBM",
            taskType: "Maintenance",
            circle: "East",
            vendor: "Radar Civiltech",
            createdAt: "2026-02-07T13:20:00",
            completionAt: "2026-02-09T16:05:00",
            defectsFound: 4,
            defectTotal: 10,
            aiRecommendation: false,
            status: "Approved",
            signedAt: "2026-02-10T00:10:00",
            aiReportUrl: "#"
        },
        {
            refId: "55504",
            indusId: "IN-1059561",
            siteName: "Mumbai-RTT-09",
            siteType: "RTT",
            taskType: "Installation",
            circle: "West",
            vendor: "Hexa Networks",
            createdAt: "2026-01-28T09:40:00",
            completionAt: "2026-01-30T17:55:00",
            defectsFound: 8,
            defectTotal: 10,
            aiRecommendation: true,
            status: "Rejected",
            signedAt: "2026-02-01T13:30:00",
            aiReportUrl: "#"
        },
        {
            refId: "55529",
            indusId: "IN-1059675",
            siteName: "Bhopal-GBT-18",
            siteType: "GBT",
            taskType: "Maintenance",
            circle: "Central",
            vendor: "Ujjwal Power Infra",
            createdAt: "2026-02-08T10:50:00",
            completionAt: "2026-02-11T10:00:00",
            defectsFound: 2,
            defectTotal: 10,
            aiRecommendation: false,
            status: "Pending",
            signedAt: null,
            aiReportUrl: "#"
        },
        {
            refId: "55567",
            indusId: "IN-1059800",
            siteName: "Delhi-GBT-03",
            siteType: "GBT",
            taskType: "Maintenance",
            circle: "North",
            vendor: "Axon Field Services",
            createdAt: "2026-02-05T07:10:00",
            completionAt: "2026-02-07T14:00:00",
            defectsFound: 1,
            defectTotal: 10,
            aiRecommendation: false,
            status: "Approved",
            signedAt: "2026-02-07T18:15:00",
            aiReportUrl: "#"
        },
        {
            refId: "55601",
            indusId: "IN-1059904",
            siteName: "Hyderabad-RTP-19",
            siteType: "RTP",
            taskType: "Installation",
            circle: "South",
            vendor: "Skyline Infra",
            createdAt: "2026-02-02T12:00:00",
            completionAt: "2026-02-04T17:10:00",
            defectsFound: 5,
            defectTotal: 10,
            aiRecommendation: true,
            status: "Pending",
            signedAt: null,
            aiReportUrl: "#"
        }
    ];

    var state = {
        filteredTasks: tasks.slice()
    };

    var dom = {};

    function byId(id) {
        return document.getElementById(id);
    }

    function initDomRefs() {
        dom.lastUpdated = byId("lastUpdated");
        dom.exportCsv = byId("exportCsv");
        dom.searchInput = byId("searchInput");
        dom.circleFilter = byId("circleFilter");
        dom.vendorFilter = byId("vendorFilter");
        dom.taskTypeFilter = byId("taskTypeFilter");
        dom.statusFilter = byId("statusFilter");
        dom.aiFilter = byId("aiFilter");
        dom.dateFrom = byId("dateFrom");
        dom.dateTo = byId("dateTo");
        dom.pendingOnly = byId("pendingOnly");
        dom.overdueOnly = byId("overdueOnly");
        dom.applyFilters = byId("applyFilters");
        dom.resetFilters = byId("resetFilters");
        dom.resultCount = byId("resultCount");
        dom.taskTableBody = byId("taskTableBody");
        dom.kpiTotal = byId("kpiTotal");
        dom.kpiPending = byId("kpiPending");
        dom.kpiOverdue = byId("kpiOverdue");
        dom.kpiApproved = byId("kpiApproved");
        dom.kpiRejected = byId("kpiRejected");
        dom.kpiAiEscalated = byId("kpiAiEscalated");
        dom.installCount = byId("installCount");
        dom.maintenanceCount = byId("maintenanceCount");
        dom.installBar = byId("installBar");
        dom.maintenanceBar = byId("maintenanceBar");
        dom.slaWithin24 = byId("slaWithin24");
        dom.slaAfter24 = byId("slaAfter24");
        dom.slaOpenWithin24 = byId("slaOpenWithin24");
        dom.slaOpenAfter24 = byId("slaOpenAfter24");
    }

    function setLastUpdated() {
        var now = new Date();
        dom.lastUpdated.textContent = "Last updated: " + formatDateTime(now.toISOString());
    }

    function uniqueValues(fieldName) {
        var seen = {};
        var values = [];
        tasks.forEach(function (task) {
            if (!seen[task[fieldName]]) {
                seen[task[fieldName]] = true;
                values.push(task[fieldName]);
            }
        });
        values.sort();
        return values;
    }

    function populateSelect(selectEl, values) {
        values.forEach(function (value) {
            var option = document.createElement("option");
            option.value = value;
            option.textContent = value;
            selectEl.appendChild(option);
        });
    }

    function bindEvents() {
        var liveInputs = [
            dom.searchInput,
            dom.circleFilter,
            dom.vendorFilter,
            dom.taskTypeFilter,
            dom.statusFilter,
            dom.aiFilter,
            dom.dateFrom,
            dom.dateTo,
            dom.pendingOnly,
            dom.overdueOnly
        ];

        liveInputs.forEach(function (input) {
            var eventName = input.type === "text" ? "input" : "change";
            input.addEventListener(eventName, renderDashboard);
        });

        dom.searchInput.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                event.preventDefault();
                renderDashboard();
            }
        });

        dom.applyFilters.addEventListener("click", renderDashboard);
        dom.resetFilters.addEventListener("click", resetFilters);
        dom.exportCsv.addEventListener("click", exportCurrentViewAsCsv);
    }

    function parseDateInput(dateValue, isEndOfDay) {
        if (!dateValue) {
            return null;
        }
        var suffix = isEndOfDay ? "T23:59:59" : "T00:00:00";
        return new Date(dateValue + suffix);
    }

    function applyFilters() {
        var searchValue = dom.searchInput.value.trim().toLowerCase();
        var circleValue = dom.circleFilter.value;
        var vendorValue = dom.vendorFilter.value;
        var taskTypeValue = dom.taskTypeFilter.value;
        var statusValue = dom.statusFilter.value;
        var aiValue = dom.aiFilter.value;
        var fromDate = parseDateInput(dom.dateFrom.value, false);
        var toDate = parseDateInput(dom.dateTo.value, true);
        var pendingOnly = dom.pendingOnly.checked;
        var overdueOnly = dom.overdueOnly.checked;

        return tasks.filter(function (task) {
            if (searchValue) {
                var searchable = [
                    task.refId,
                    task.indusId,
                    task.siteName,
                    task.siteType,
                    task.vendor,
                    task.circle
                ].join(" ").toLowerCase();
                if (searchable.indexOf(searchValue) === -1) {
                    return false;
                }
            }

            if (circleValue && task.circle !== circleValue) {
                return false;
            }

            if (vendorValue && task.vendor !== vendorValue) {
                return false;
            }

            if (taskTypeValue && task.taskType !== taskTypeValue) {
                return false;
            }

            if (statusValue && task.status !== statusValue) {
                return false;
            }

            if (aiValue) {
                var taskAiValue = task.aiRecommendation ? "Yes" : "No";
                if (taskAiValue !== aiValue) {
                    return false;
                }
            }

            if (fromDate && new Date(task.completionAt) < fromDate) {
                return false;
            }

            if (toDate && new Date(task.completionAt) > toDate) {
                return false;
            }

            if (pendingOnly && task.status !== "Pending") {
                return false;
            }

            if (overdueOnly && !isOverdue(task)) {
                return false;
            }

            return true;
        });
    }

    function getSignOffHours(task) {
        if (!task.signedAt) {
            return null;
        }
        var completion = new Date(task.completionAt);
        var signOff = new Date(task.signedAt);
        return (signOff.getTime() - completion.getTime()) / 3600000;
    }

    function isOverdue(task) {
        if (task.status !== "Pending") {
            return false;
        }
        var completion = new Date(task.completionAt);
        var now = new Date();
        var elapsedHours = (now.getTime() - completion.getTime()) / 3600000;
        return elapsedHours > 24;
    }

    function renderKpis(records) {
        var pending = 0;
        var approved = 0;
        var rejected = 0;
        var overdue = 0;
        var aiEscalated = 0;

        records.forEach(function (record) {
            if (record.status === "Pending") {
                pending += 1;
            } else if (record.status === "Approved") {
                approved += 1;
            } else if (record.status === "Rejected") {
                rejected += 1;
            }

            if (isOverdue(record)) {
                overdue += 1;
            }

            if (record.aiRecommendation) {
                aiEscalated += 1;
            }
        });

        dom.kpiTotal.textContent = String(records.length);
        dom.kpiPending.textContent = String(pending);
        dom.kpiApproved.textContent = String(approved);
        dom.kpiRejected.textContent = String(rejected);
        dom.kpiOverdue.textContent = String(overdue);
        dom.kpiAiEscalated.textContent = String(aiEscalated);
    }

    function renderInsights(records) {
        var installationCount = 0;
        var maintenanceCount = 0;
        var signedWithin24 = 0;
        var signedAfter24 = 0;
        var openWithin24 = 0;
        var openAfter24 = 0;

        records.forEach(function (record) {
            if (record.taskType === "Installation") {
                installationCount += 1;
            } else {
                maintenanceCount += 1;
            }

            if (record.status === "Pending") {
                if (isOverdue(record)) {
                    openAfter24 += 1;
                } else {
                    openWithin24 += 1;
                }
                return;
            }

            var signOffHours = getSignOffHours(record);
            if (signOffHours !== null && signOffHours <= 24) {
                signedWithin24 += 1;
            } else {
                signedAfter24 += 1;
            }
        });

        var totalRecords = records.length || 1;
        dom.installCount.textContent = String(installationCount);
        dom.maintenanceCount.textContent = String(maintenanceCount);
        dom.installBar.style.width = ((installationCount / totalRecords) * 100).toFixed(1) + "%";
        dom.maintenanceBar.style.width = ((maintenanceCount / totalRecords) * 100).toFixed(1) + "%";

        dom.slaWithin24.textContent = String(signedWithin24);
        dom.slaAfter24.textContent = String(signedAfter24);
        dom.slaOpenWithin24.textContent = String(openWithin24);
        dom.slaOpenAfter24.textContent = String(openAfter24);
    }

    function statusClass(status) {
        if (status === "Approved") {
            return "status-approved";
        }
        if (status === "Rejected") {
            return "status-rejected";
        }
        return "status-pending";
    }

    function defectClass(record) {
        var ratio = record.defectTotal ? record.defectsFound / record.defectTotal : 0;
        if (ratio >= 0.6) {
            return "defect-high";
        }
        if (ratio >= 0.3) {
            return "defect-medium";
        }
        return "defect-low";
    }

    function escapeHtml(value) {
        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function pad(number) {
        return number < 10 ? "0" + number : String(number);
    }

    function formatDateTime(isoString) {
        var date = new Date(isoString);
        if (isNaN(date.getTime())) {
            return "-";
        }

        var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        var day = pad(date.getDate());
        var month = months[date.getMonth()];
        var year = String(date.getFullYear()).slice(-2);
        var hours24 = date.getHours();
        var minutes = pad(date.getMinutes());
        var period = hours24 >= 12 ? "PM" : "AM";
        var hours12 = hours24 % 12;
        if (hours12 === 0) {
            hours12 = 12;
        }

        return day + "-" + month + "-" + year + " " + pad(hours12) + ":" + minutes + " " + period;
    }

    function renderTable(records) {
        if (!records.length) {
            dom.taskTableBody.innerHTML = '<tr class="empty-row"><td colspan="14">No records found for the selected filters.</td></tr>';
            dom.resultCount.textContent = "0 records";
            return;
        }

        var html = records.map(function (task) {
            var overdueRowClass = isOverdue(task) ? " row-overdue" : "";
            var aiText = task.aiRecommendation ? "Yes" : "No";
            var aiClass = task.aiRecommendation ? "recommend-yes" : "recommend-no";
            var actionClass = task.status === "Pending" ? "action-btn action-signoff" : "action-btn";
            var actionLabel = task.status === "Pending" ? "Sign Off" : "View";

            return [
                '<tr class="' + overdueRowClass.trim() + '">',
                "<td>" + escapeHtml(task.refId) + "</td>",
                "<td>" + escapeHtml(task.indusId) + "</td>",
                "<td>" + escapeHtml(task.siteName) + "</td>",
                "<td>" + escapeHtml(task.siteType) + "</td>",
                "<td>" + escapeHtml(task.taskType) + "</td>",
                "<td>" + escapeHtml(task.circle) + "</td>",
                "<td>" + escapeHtml(task.vendor) + "</td>",
                "<td>" + formatDateTime(task.createdAt) + "</td>",
                "<td>" + formatDateTime(task.completionAt) + "</td>",
                '<td><span class="pill ' + defectClass(task) + '">' + task.defectsFound + "/" + task.defectTotal + "</span></td>",
                '<td><span class="' + aiClass + '">' + aiText + "</span></td>",
                '<td><span class="pill ' + statusClass(task.status) + '">' + escapeHtml(task.status) + "</span></td>",
                '<td><a class="report-link" href="' + escapeHtml(task.aiReportUrl) + '" target="_blank" rel="noopener noreferrer">View report</a></td>',
                '<td><button class="' + actionClass + '" type="button">' + actionLabel + "</button></td>",
                "</tr>"
            ].join("");
        }).join("");

        dom.taskTableBody.innerHTML = html;
        dom.resultCount.textContent = records.length + (records.length === 1 ? " record" : " records");
    }

    function renderDashboard() {
        var filtered = applyFilters();
        state.filteredTasks = filtered;
        renderKpis(filtered);
        renderInsights(filtered);
        renderTable(filtered);
    }

    function resetFilters() {
        dom.searchInput.value = "";
        dom.circleFilter.value = "";
        dom.vendorFilter.value = "";
        dom.taskTypeFilter.value = "";
        dom.statusFilter.value = "";
        dom.aiFilter.value = "";
        dom.dateFrom.value = "";
        dom.dateTo.value = "";
        dom.pendingOnly.checked = false;
        dom.overdueOnly.checked = false;
        renderDashboard();
    }

    function escapeCsv(value) {
        if (value === null || value === undefined) {
            return "";
        }
        var text = String(value);
        if (/[",\n]/.test(text)) {
            return '"' + text.replace(/"/g, '""') + '"';
        }
        return text;
    }

    function exportCurrentViewAsCsv() {
        if (!state.filteredTasks.length) {
            return;
        }

        var columns = [
            "Ref ID",
            "Indus ID",
            "Site Name",
            "Site Type",
            "Task Type",
            "Circle",
            "Vendor",
            "Created Date",
            "TM Completion Date",
            "Defects Observed",
            "AI Recommendation",
            "Safety Sign-Off"
        ];

        var lines = [columns.join(",")];
        state.filteredTasks.forEach(function (task) {
            var row = [
                task.refId,
                task.indusId,
                task.siteName,
                task.siteType,
                task.taskType,
                task.circle,
                task.vendor,
                formatDateTime(task.createdAt),
                formatDateTime(task.completionAt),
                task.defectsFound + "/" + task.defectTotal,
                task.aiRecommendation ? "Yes" : "No",
                task.status
            ].map(escapeCsv).join(",");
            lines.push(row);
        });

        var csvContent = lines.join("\n");
        var blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        var url = window.URL.createObjectURL(blob);
        var link = document.createElement("a");

        link.href = url;
        link.download = "tower-safety-signoff-dashboard.csv";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
    }

    function bootstrap() {
        initDomRefs();
        populateSelect(dom.circleFilter, uniqueValues("circle"));
        populateSelect(dom.vendorFilter, uniqueValues("vendor"));
        setLastUpdated();
        bindEvents();
        renderDashboard();
    }

    document.addEventListener("DOMContentLoaded", bootstrap);
})();
