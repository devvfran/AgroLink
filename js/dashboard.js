/**
 * AgroLink — Dashboard Controller
 * Handles sidebar navigation, module rendering, charts, and maps
 */
document.addEventListener('DOMContentLoaded', () => {
    const data = window.MOCK_DATA;

    // ========================================
    // SIDEBAR NAVIGATION
    // ========================================
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    const modulePanels = document.querySelectorAll('.module-panel');
    const topbarTitle = document.getElementById('topbarTitle');
    const topbarBreadcrumb = document.getElementById('topbarBreadcrumb');

    const moduleTitles = {
        'overview': 'Dashboard',
        'fields': 'Gestión de Campos',
        'drone-mapping': 'Mapeo con Drones',
        'weather': 'Clima y Tormentas',
        'pests': 'Detección de Plagas',
        'sensors': 'Sensores IoT y GPS',
        'planting': 'Fecha de Siembra',
        'crops': 'Mejor Cultivo por Zona',
        'yield': 'Análisis de Rendimiento',
        'productivity': 'Mapa de Productividad',
        'fumigation': 'Fumigación con Drones',
        'variability': 'Tasas de Variabilidad',
        'soil': 'Análisis de Suelo'
    };

    const moduleCategories = {
        'overview': 'Principal',
        'fields': 'Principal',
        'drone-mapping': 'Monitoreo',
        'weather': 'Monitoreo',
        'pests': 'Monitoreo',
        'sensors': 'Monitoreo',
        'planting': 'Análisis',
        'crops': 'Análisis',
        'yield': 'Análisis',
        'productivity': 'Análisis',
        'fumigation': 'Operaciones',
        'variability': 'Operaciones',
        'soil': 'Operaciones'
    };

    // Module initialization flags
    const initializedModules = new Set();

    function switchModule(moduleId) {
        sidebarLinks.forEach(l => l.classList.remove('active'));
        modulePanels.forEach(p => p.classList.remove('active'));

        const activeLink = document.querySelector(`.sidebar-link[data-module="${moduleId}"]`);
        const activePanel = document.getElementById(`module-${moduleId}`);

        if (activeLink) activeLink.classList.add('active');
        if (activePanel) activePanel.classList.add('active');

        topbarTitle.textContent = moduleTitles[moduleId] || 'Dashboard';
        topbarBreadcrumb.textContent = `AgroLink / ${moduleCategories[moduleId] || 'Principal'} / ${moduleTitles[moduleId]}`;

        // Initialize module if first time
        if (!initializedModules.has(moduleId)) {
            initModule(moduleId);
            initializedModules.add(moduleId);
        }

        // Close mobile sidebar
        document.getElementById('sidebar').classList.remove('open');
        document.getElementById('sidebarOverlay').classList.remove('active');
    }

    sidebarLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const moduleId = link.dataset.module;
            switchModule(moduleId);
        });
    });

    // Mobile sidebar toggle
    const topbarToggle = document.getElementById('topbarToggle');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');

    topbarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        sidebarOverlay.classList.toggle('active');
    });

    sidebarOverlay.addEventListener('click', () => {
        sidebar.classList.remove('open');
        sidebarOverlay.classList.remove('active');
    });

    // ========================================
    // CHART.JS DEFAULTS
    // ========================================
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.font.size = 12;
    Chart.defaults.color = '#888';
    Chart.defaults.plugins.legend.labels.usePointStyle = true;
    Chart.defaults.plugins.legend.labels.padding = 16;
    Chart.defaults.elements.line.tension = 0.4;
    Chart.defaults.elements.line.borderWidth = 2;
    Chart.defaults.elements.point.radius = 3;
    Chart.defaults.elements.point.hoverRadius = 6;
    Chart.defaults.scale.grid = { color: 'rgba(0,0,0,0.04)' };

    // ========================================
    // MODULE INITIALIZERS
    // ========================================
    function initModule(moduleId) {
        switch (moduleId) {
            case 'overview': initOverview(); break;
            case 'fields': initFields(); break;
            case 'drone-mapping': initDroneMapping(); break;
            case 'weather': initWeather(); break;
            case 'pests': initPests(); break;
            case 'sensors': initSensors(); break;
            case 'planting': initPlanting(); break;
            case 'crops': initCrops(); break;
            case 'yield': initYield(); break;
            case 'productivity': initProductivity(); break;
            case 'fumigation': initFumigation(); break;
            case 'variability': initVariability(); break;
            case 'soil': initSoil(); break;
        }
    }

    // ========================================
    // HELPER: Create Leaflet Map
    // ========================================
    function createMap(containerId, center = [-31.42, -62.08], zoom = 12) {
        const container = document.getElementById(containerId);
        if (!container) return null;
        // Clear any existing map
        container.innerHTML = '';

        const map = L.map(containerId, { zoomControl: true, attributionControl: false }).setView(center, zoom);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap'
        }).addTo(map);

        // Fix rendering
        setTimeout(() => map.invalidateSize(), 200);
        return map;
    }

    // ========================================
    // HELPER: Add field polygons to map
    // ========================================
    function addFieldPolygons(map) {
        const colors = ['#2E7D32', '#4CAF50', '#8BC34A', '#66BB6A'];
        data.fields.forEach((field, i) => {
            const lat = field.location[0];
            const lng = field.location[1];
            const offset = Math.sqrt(field.area) * 0.005;
            const polygon = L.polygon([
                [lat - offset, lng - offset],
                [lat - offset, lng + offset],
                [lat + offset * 0.7, lng + offset * 1.2],
                [lat + offset, lng - offset * 0.5]
            ], {
                color: colors[i % colors.length],
                fillColor: colors[i % colors.length],
                fillOpacity: 0.25,
                weight: 2
            }).addTo(map);

            polygon.bindPopup(`
                <strong>${field.name}</strong><br>
                <span style="color:#888;">${field.area} ha — ${field.crop}</span><br>
                <span style="color:#888;">Suelo: ${field.soilType}</span>
            `);
        });
    }

    // ========================================
    // MODULE: OVERVIEW
    // ========================================
    function initOverview() {
        // Map
        const map = createMap('overviewMap', [-31.45, -62.15], 11);
        if (map) addFieldPolygons(map);

        // Forecast
        const forecastEl = document.getElementById('overviewForecast');
        if (forecastEl) {
            forecastEl.innerHTML = data.weather.forecast.map(d => `
                <div class="forecast-day">
                    <div class="day-name">${d.day}</div>
                    <div class="day-icon"><i class="fa-solid ${d.icon}"></i></div>
                    <div class="day-temp">${d.high}° <span>${d.low}°</span></div>
                </div>
            `).join('');
        }

        // Alerts
        const alertsEl = document.getElementById('overviewAlerts');
        if (alertsEl) {
            alertsEl.innerHTML = data.weather.alerts.map(a => `
                <div class="alert-item">
                    <div class="alert-dot ${a.type}"></div>
                    <div class="alert-text">
                        <div class="alert-title">${a.title}</div>
                        <div class="alert-desc">${a.desc}</div>
                    </div>
                    <div class="alert-time">${a.time}</div>
                </div>
            `).join('');
        }

        // Yield Chart
        const ctx = document.getElementById('overviewYieldChart');
        if (ctx) {
            new Chart(ctx, {
                type: 'line',
                data: {
                    labels: data.yields.historical.labels,
                    datasets: [
                        {
                            label: 'Soja (tn/ha)',
                            data: data.yields.historical.soja,
                            borderColor: '#2E7D32',
                            backgroundColor: 'rgba(46,125,50,0.08)',
                            fill: true
                        },
                        {
                            label: 'Maíz (tn/ha)',
                            data: data.yields.historical.maiz,
                            borderColor: '#FF9800',
                            backgroundColor: 'rgba(255,152,0,0.08)',
                            fill: true
                        },
                        {
                            label: 'Trigo (tn/ha)',
                            data: data.yields.historical.trigo,
                            borderColor: '#2196F3',
                            backgroundColor: 'rgba(33,150,243,0.08)',
                            fill: true
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { position: 'top' } },
                    scales: { y: { beginAtZero: false } }
                }
            });
        }
    }

    // ========================================
    // MODULE: FIELDS
    // ========================================
    function initFields() {
        const fieldList = document.getElementById('fieldList');
        if (fieldList) {
            const statusLabels = { active: 'Activo', harvested: 'Cosechado', preparing: 'Preparación' };
            const statusClasses = { active: 'success', harvested: 'info', preparing: 'warning' };
            fieldList.innerHTML = data.fields.map(f => `
                <div class="field-card">
                    <div class="field-card-map">
                        <div class="field-shape"></div>
                    </div>
                    <div class="field-card-body">
                        <h4>${f.name}</h4>
                        <div class="field-meta">
                            <span><i class="fa-solid fa-expand"></i> ${f.area} ha</span>
                            <span><i class="fa-solid fa-seedling"></i> ${f.crop}</span>
                            <span class="badge badge-${statusClasses[f.status]}">${statusLabels[f.status]}</span>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        const map = createMap('fieldsMap', [-31.45, -62.15], 11);
        if (map) addFieldPolygons(map);
    }

    // ========================================
    // MODULE: DRONE MAPPING
    // ========================================
    function initDroneMapping() {
        const map = createMap('droneMap', [-31.4, -62.1], 13);
        if (map) {
            // Simulate NDVI zones
            const ndviColors = ['#d32f2f', '#ff9800', '#ffeb3b', '#8bc34a', '#2e7d32'];
            const center = [-31.4, -62.1];
            for (let i = 0; i < 40; i++) {
                const lat = center[0] + (Math.random() - 0.5) * 0.06;
                const lng = center[1] + (Math.random() - 0.5) * 0.08;
                const ndvi = Math.random();
                const colorIdx = Math.floor(ndvi * 5);
                L.circle([lat, lng], {
                    radius: 150 + Math.random() * 200,
                    color: ndviColors[Math.min(colorIdx, 4)],
                    fillColor: ndviColors[Math.min(colorIdx, 4)],
                    fillOpacity: 0.45,
                    weight: 0
                }).addTo(map).bindPopup(`NDVI: ${ndvi.toFixed(2)}`);
            }
        }

        // NDVI distribution chart
        const ndviCtx = document.getElementById('ndviChart');
        if (ndviCtx) {
            new Chart(ndviCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Estrés severo', 'Estrés moderado', 'Normal', 'Buen vigor', 'Excelente'],
                    datasets: [{
                        data: [5, 12, 25, 35, 23],
                        backgroundColor: ['#d32f2f', '#ff9800', '#ffeb3b', '#8bc34a', '#2e7d32'],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { position: 'bottom', labels: { font: { size: 11 } } }
                    },
                    cutout: '65%'
                }
            });
        }
    }

    // ========================================
    // MODULE: WEATHER
    // ========================================
    function initWeather() {
        // 7-day forecast
        const forecastEl = document.getElementById('weatherForecast7');
        if (forecastEl) {
            forecastEl.innerHTML = data.weather.forecast.map(d => `
                <div class="forecast-day">
                    <div class="day-name">${d.day}</div>
                    <div class="day-icon"><i class="fa-solid ${d.icon}"></i></div>
                    <div class="day-temp">${d.high}° <span>${d.low}°</span></div>
                </div>
            `).join('');
        }

        // Alerts
        const alertsEl = document.getElementById('weatherAlerts');
        if (alertsEl) {
            alertsEl.innerHTML = data.weather.alerts.map(a => `
                <div class="alert-item">
                    <div class="alert-dot ${a.type}"></div>
                    <div class="alert-text">
                        <div class="alert-title">${a.title}</div>
                        <div class="alert-desc">${a.desc}</div>
                    </div>
                    <div class="alert-time">${a.time}</div>
                </div>
            `).join('');
        }

        // Chart
        const ctx = document.getElementById('weatherChart');
        if (ctx) {
            new Chart(ctx, {
                type: 'line',
                data: {
                    labels: data.weather.forecast.map(d => d.day),
                    datasets: [
                        {
                            label: 'Máxima (°C)',
                            data: data.weather.forecast.map(d => d.high),
                            borderColor: '#FF5722',
                            backgroundColor: 'rgba(255,87,34,0.08)',
                            fill: true
                        },
                        {
                            label: 'Mínima (°C)',
                            data: data.weather.forecast.map(d => d.low),
                            borderColor: '#2196F3',
                            backgroundColor: 'rgba(33,150,243,0.08)',
                            fill: true
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { position: 'top' } },
                    scales: { y: { beginAtZero: false } }
                }
            });
        }

        // Weather map
        const map = createMap('weatherMap', [-31.45, -62.15], 10);
        if (map) {
            // Simulate rain radar
            const rainAreas = [
                { lat: -31.3, lng: -62.4, radius: 8000, opacity: 0.3 },
                { lat: -31.5, lng: -62.2, radius: 12000, opacity: 0.2 },
                { lat: -31.2, lng: -61.9, radius: 6000, opacity: 0.4 }
            ];
            rainAreas.forEach(r => {
                L.circle([r.lat, r.lng], {
                    radius: r.radius,
                    color: '#2196F3',
                    fillColor: '#2196F3',
                    fillOpacity: r.opacity,
                    weight: 1
                }).addTo(map);
            });
            addFieldPolygons(map);
        }
    }

    // ========================================
    // MODULE: PESTS
    // ========================================
    function initPests() {
        const map = createMap('pestsMap', [-31.45, -62.15], 12);
        if (map) {
            const pestColors = { high: '#d32f2f', medium: '#ff9800', low: '#4caf50' };
            data.pests.zones.forEach((z, i) => {
                const field = data.fields[i];
                if (field) {
                    L.circle(field.location, {
                        radius: z.area * 30,
                        color: pestColors[z.risk],
                        fillColor: pestColors[z.risk],
                        fillOpacity: 0.35,
                        weight: 2
                    }).addTo(map).bindPopup(`
                        <strong>${z.name}</strong><br>
                        Plaga: ${z.pest}<br>
                        Riesgo: <span style="color:${pestColors[z.risk]};font-weight:700;">${z.risk.toUpperCase()}</span><br>
                        Acción: ${z.action}
                    `);
                }
            });
        }

        // Zones list
        const zonesEl = document.getElementById('pestZonesList');
        if (zonesEl) {
            const riskColors = { high: 'var(--status-danger)', medium: 'var(--status-warning)', low: 'var(--status-success)' };
            const riskBg = { high: 'rgba(244,67,54,0.1)', medium: 'rgba(255,152,0,0.1)', low: 'rgba(76,175,80,0.1)' };
            const riskLabels = { high: 'Alto', medium: 'Medio', low: 'Bajo' };
            zonesEl.innerHTML = data.pests.zones.map(z => `
                <div class="list-item">
                    <div class="list-item-icon" style="background:${riskBg[z.risk]};color:${riskColors[z.risk]};"><i class="fa-solid fa-bug"></i></div>
                    <div class="list-item-content">
                        <div class="list-item-title">${z.name}</div>
                        <div class="list-item-subtitle">${z.pest} — ${z.area} ha — ${z.action}</div>
                    </div>
                    <span class="badge badge-${z.risk === 'high' ? 'danger' : z.risk === 'medium' ? 'warning' : 'success'}">${riskLabels[z.risk]}</span>
                </div>
            `).join('');
        }

        // Scans table
        const scansEl = document.getElementById('pestScansTable');
        if (scansEl) {
            scansEl.innerHTML = data.pests.recentScans.map(s => `
                <tr>
                    <td>${s.date}</td>
                    <td>${s.field}</td>
                    <td>${s.method}</td>
                    <td><strong>${s.findings}</strong></td>
                    <td><span class="badge ${s.findings > 0 ? 'badge-warning' : 'badge-success'}">${s.findings > 0 ? 'Hallazgos' : 'Limpio'}</span></td>
                </tr>
            `).join('');
        }
    }

    // ========================================
    // MODULE: SENSORS
    // ========================================
    function initSensors() {
        const sensorGrid = document.getElementById('sensorGrid');
        if (sensorGrid) {
            const typeIcons = {
                soil_moisture: 'fa-droplet',
                soil_temp: 'fa-temperature-half',
                weather_station: 'fa-cloud-sun',
                gps: 'fa-location-dot',
                rain: 'fa-cloud-rain',
                wind: 'fa-wind'
            };
            const typeColors = {
                soil_moisture: '#2196F3',
                soil_temp: '#FF9800',
                weather_station: '#4CAF50',
                gps: '#9C27B0',
                rain: '#00BCD4',
                wind: '#607D8B'
            };
            sensorGrid.innerHTML = data.sensors.map(s => `
                <div class="sensor-card">
                    <div class="sensor-icon" style="color:${typeColors[s.type] || '#888'};"><i class="fa-solid ${typeIcons[s.type] || 'fa-microchip'}"></i></div>
                    <div class="sensor-value">${s.value}${s.unit}</div>
                    <div class="sensor-label">${s.name}</div>
                    <div class="sensor-status">
                        <span class="badge ${s.status === 'online' ? 'badge-success' : 'badge-danger'}">
                            <i class="fa-solid fa-circle" style="font-size:6px;"></i> ${s.status === 'online' ? 'Online' : 'Offline'}
                        </span>
                    </div>
                </div>
            `).join('');
        }

        // Moisture chart
        const moistureCtx = document.getElementById('sensorMoistureChart');
        if (moistureCtx) {
            const hours = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, '0')}:00`);
            const moistureData = hours.map(() => 35 + Math.random() * 15);
            new Chart(moistureCtx, {
                type: 'line',
                data: {
                    labels: hours,
                    datasets: [{
                        label: 'Humedad del suelo (%)',
                        data: moistureData,
                        borderColor: '#2196F3',
                        backgroundColor: 'rgba(33,150,243,0.1)',
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                        x: { ticks: { maxTicksLimit: 8 } },
                        y: { min: 20, max: 60 }
                    }
                }
            });
        }

        // Temperature chart
        const tempCtx = document.getElementById('sensorTempChart');
        if (tempCtx) {
            const hours = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, '0')}:00`);
            const tempData = hours.map((_, i) => 18 + Math.sin(i / 24 * Math.PI * 2 - Math.PI / 2) * 5 + Math.random() * 1.5);
            new Chart(tempCtx, {
                type: 'line',
                data: {
                    labels: hours,
                    datasets: [{
                        label: 'Temperatura del suelo (°C)',
                        data: tempData,
                        borderColor: '#FF9800',
                        backgroundColor: 'rgba(255,152,0,0.1)',
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                        x: { ticks: { maxTicksLimit: 8 } },
                        y: { min: 12, max: 30 }
                    }
                }
            });
        }
    }

    // ========================================
    // MODULE: PLANTING
    // ========================================
    function initPlanting() {
        const tableEl = document.getElementById('plantingTable');
        if (tableEl) {
            const statusLabels = { optimal: 'Óptimo', late: 'Tarde', future: 'Futuro' };
            const statusClasses = { optimal: 'success', late: 'warning', future: 'info' };
            tableEl.innerHTML = data.planting.recommendations.map(r => `
                <tr>
                    <td><strong>${r.crop}</strong></td>
                    <td>${r.optimalStart} — ${r.optimalEnd}</td>
                    <td>${r.windowStart} — ${r.windowEnd}</td>
                    <td>
                        <div style="display:flex;align-items:center;gap:8px;">
                            <div class="progress-bar" style="width:80px;"><div class="progress-fill green" style="width:${r.confidence}%;"></div></div>
                            <span style="font-weight:600;">${r.confidence}%</span>
                        </div>
                    </td>
                    <td><span class="badge badge-${statusClasses[r.status]}">${statusLabels[r.status]}</span></td>
                </tr>
            `).join('');
        }

        // Planting chart
        const ctx = document.getElementById('plantingChart');
        if (ctx) {
            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: data.planting.recommendations.map(r => r.crop),
                    datasets: [{
                        label: 'Confianza (%)',
                        data: data.planting.recommendations.map(r => r.confidence),
                        backgroundColor: ['#2E7D32', '#FF9800', '#2196F3', '#8BC34A'],
                        borderRadius: 8,
                        barThickness: 40
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: { y: { max: 100, beginAtZero: true } }
                }
            });
        }
    }

    // ========================================
    // MODULE: CROPS
    // ========================================
    function initCrops() {
        const rankingEl = document.getElementById('cropRanking');
        if (rankingEl) {
            rankingEl.innerHTML = data.cropRecommendations.map((c, i) => `
                <div class="crop-rank">
                    <div class="crop-rank-number ${i < 3 ? `rank-${i + 1}` : 'rank-other'}">${i + 1}</div>
                    <div class="crop-rank-info">
                        <div class="crop-rank-name">${c.name}</div>
                        <div class="crop-rank-desc">${c.desc}</div>
                    </div>
                    <div class="crop-rank-profit">${c.profit}</div>
                </div>
            `).join('');
        }

        // Profit chart
        const ctx = document.getElementById('cropProfitChart');
        if (ctx) {
            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: data.cropRecommendations.map(c => c.name),
                    datasets: [{
                        label: 'Score de aptitud',
                        data: data.cropRecommendations.map(c => c.score),
                        backgroundColor: data.cropRecommendations.map((_, i) =>
                            `hsl(${120 + i * 8}, ${60 - i * 5}%, ${35 + i * 5}%)`
                        ),
                        borderRadius: 6,
                        barThickness: 32
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    indexAxis: 'y',
                    plugins: { legend: { display: false } },
                    scales: { x: { max: 100, beginAtZero: true } }
                }
            });
        }

        // Crops map
        const map = createMap('cropsMap', [-31.45, -62.15], 11);
        if (map) addFieldPolygons(map);
    }

    // ========================================
    // MODULE: YIELD
    // ========================================
    function initYield() {
        // History chart
        const histCtx = document.getElementById('yieldHistoryChart');
        if (histCtx) {
            new Chart(histCtx, {
                type: 'line',
                data: {
                    labels: data.yields.historical.labels,
                    datasets: [
                        {
                            label: 'Soja (tn/ha)',
                            data: data.yields.historical.soja,
                            borderColor: '#2E7D32',
                            backgroundColor: 'rgba(46,125,50,0.05)',
                            fill: true
                        },
                        {
                            label: 'Maíz (tn/ha)',
                            data: data.yields.historical.maiz,
                            borderColor: '#FF9800',
                            backgroundColor: 'rgba(255,152,0,0.05)',
                            fill: true
                        },
                        {
                            label: 'Trigo (tn/ha)',
                            data: data.yields.historical.trigo,
                            borderColor: '#2196F3',
                            backgroundColor: 'rgba(33,150,243,0.05)',
                            fill: true
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { position: 'top' } },
                    scales: { y: { beginAtZero: false } }
                }
            });
        }

        // Compare chart
        const cmpCtx = document.getElementById('yieldCompareChart');
        if (cmpCtx) {
            new Chart(cmpCtx, {
                type: 'bar',
                data: {
                    labels: ['Soja', 'Maíz', 'Trigo'],
                    datasets: [
                        {
                            label: 'Estimado 2025',
                            data: [3.8, 9.2, 4.1],
                            backgroundColor: '#2E7D32',
                            borderRadius: 6,
                            barThickness: 28
                        },
                        {
                            label: 'Promedio histórico',
                            data: [3.5, 8.7, 3.9],
                            backgroundColor: '#BDBDBD',
                            borderRadius: 6,
                            barThickness: 28
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { position: 'top' } },
                    scales: { y: { beginAtZero: false } }
                }
            });
        }
    }

    // ========================================
    // MODULE: PRODUCTIVITY
    // ========================================
    function initProductivity() {
        const map = createMap('productivityMap', [-31.4, -62.1], 13);
        if (map) {
            const prodColors = ['#2e7d32', '#ffeb3b', '#d32f2f'];
            const zones = [
                { center: [-31.38, -62.08], radius: 800, color: prodColors[0], label: 'Alta' },
                { center: [-31.40, -62.10], radius: 1000, color: prodColors[1], label: 'Media' },
                { center: [-31.39, -62.12], radius: 600, color: prodColors[1], label: 'Media' },
                { center: [-31.41, -62.09], radius: 900, color: prodColors[0], label: 'Alta' },
                { center: [-31.42, -62.11], radius: 500, color: prodColors[2], label: 'Baja' },
                { center: [-31.37, -62.11], radius: 700, color: prodColors[0], label: 'Alta' },
                { center: [-31.40, -62.07], radius: 850, color: prodColors[1], label: 'Media' },
                { center: [-31.43, -62.08], radius: 400, color: prodColors[2], label: 'Baja' }
            ];
            zones.forEach(z => {
                L.circle(z.center, {
                    radius: z.radius,
                    color: z.color,
                    fillColor: z.color,
                    fillOpacity: 0.4,
                    weight: 1
                }).addTo(map).bindPopup(`Productividad: <strong>${z.label}</strong>`);
            });
        }

        // Distribution chart
        const ctx = document.getElementById('productivityDistChart');
        if (ctx) {
            new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: ['Alta', 'Media', 'Baja'],
                    datasets: [{
                        data: [35, 43, 22],
                        backgroundColor: ['#2e7d32', '#ffeb3b', '#d32f2f'],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: '65%',
                    plugins: { legend: { position: 'bottom' } }
                }
            });
        }
    }

    // ========================================
    // MODULE: FUMIGATION
    // ========================================
    function initFumigation() {
        const map = createMap('fumigationMap', [-31.4, -62.1], 13);
        if (map) {
            // Fumigation zones
            L.circle([-31.38, -62.08], { radius: 500, color: '#d32f2f', fillColor: '#d32f2f', fillOpacity: 0.3, weight: 2 })
                .addTo(map).bindPopup('Zona prioridad alta — 45 ha');
            L.circle([-31.41, -62.11], { radius: 400, color: '#ff9800', fillColor: '#ff9800', fillOpacity: 0.3, weight: 2 })
                .addTo(map).bindPopup('Zona prioridad media — 22 ha');
            L.circle([-31.40, -62.13], { radius: 300, color: '#ff9800', fillColor: '#ff9800', fillOpacity: 0.3, weight: 2 })
                .addTo(map).bindPopup('Zona prioridad media — 8 ha');

            // Drone route
            const route = [
                [-31.375, -62.075],
                [-31.38, -62.085],
                [-31.385, -62.075],
                [-31.39, -62.085],
                [-31.395, -62.075],
                [-31.40, -62.10],
                [-31.405, -62.11],
                [-31.41, -62.105],
                [-31.415, -62.115],
                [-31.40, -62.125],
                [-31.405, -62.135]
            ];
            L.polyline(route, { color: '#2196F3', weight: 3, dashArray: '8 6', opacity: 0.8 }).addTo(map);
            L.marker(route[0]).addTo(map).bindPopup('Inicio de ruta');
        }
    }

    // ========================================
    // MODULE: VARIABILITY
    // ========================================
    function initVariability() {
        const map = createMap('variabilityMap', [-31.4, -62.1], 13);
        if (map) {
            L.circle([-31.38, -62.08], { radius: 800, color: '#2e7d32', fillColor: '#2e7d32', fillOpacity: 0.35, weight: 1 })
                .addTo(map).bindPopup('Alta productividad — N: 120, P: 30, K: 0');
            L.circle([-31.40, -62.10], { radius: 1000, color: '#ff9800', fillColor: '#ff9800', fillOpacity: 0.35, weight: 1 })
                .addTo(map).bindPopup('Media productividad — N: 150, P: 45, K: 20');
            L.circle([-31.42, -62.12], { radius: 600, color: '#d32f2f', fillColor: '#d32f2f', fillOpacity: 0.35, weight: 1 })
                .addTo(map).bindPopup('Baja productividad — N: 180, P: 60, K: 40');
        }

        // Table
        const tableEl = document.getElementById('variabilityTable');
        if (tableEl) {
            tableEl.innerHTML = data.variability.fertilization.map(v => `
                <tr>
                    <td><strong>${v.zone}</strong></td>
                    <td>${v.area} ha</td>
                    <td>${v.nitrogen} kg/ha</td>
                    <td>${v.phosphorus} kg/ha</td>
                    <td>${v.potassium} kg/ha</td>
                </tr>
            `).join('');
        }

        // Chart
        const ctx = document.getElementById('variabilityChart');
        if (ctx) {
            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: data.variability.fertilization.map(v => v.zone),
                    datasets: [
                        { label: 'Nitrógeno (kg/ha)', data: data.variability.fertilization.map(v => v.nitrogen), backgroundColor: '#2E7D32', borderRadius: 4 },
                        { label: 'Fósforo (kg/ha)', data: data.variability.fertilization.map(v => v.phosphorus), backgroundColor: '#FF9800', borderRadius: 4 },
                        { label: 'Potasio (kg/ha)', data: data.variability.fertilization.map(v => v.potassium), backgroundColor: '#2196F3', borderRadius: 4 }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { position: 'top' } },
                    scales: { y: { beginAtZero: true } }
                }
            });
        }
    }

    // ========================================
    // MODULE: SOIL ANALYSIS
    // ========================================
    function initSoil() {
        const nutrientsEl = document.getElementById('soilNutrients');
        if (nutrientsEl) {
            const sa = data.soilAnalysis;
            const nutrients = [
                { key: 'nitrogen', label: 'Nitrógeno (N)', icon: 'N' },
                { key: 'phosphorus', label: 'Fósforo (P)', icon: 'P' },
                { key: 'potassium', label: 'Potasio (K)', icon: 'K' },
                { key: 'ph', label: 'pH', icon: 'pH' },
                { key: 'organicMatter', label: 'Materia Orgánica', icon: 'MO' },
                { key: 'sulfur', label: 'Azufre (S)', icon: 'S' },
                { key: 'zinc', label: 'Zinc (Zn)', icon: 'Zn' },
                { key: 'boron', label: 'Boro (B)', icon: 'B' }
            ];

            const statusColors = { optimal: 'green', low: 'yellow', high: 'red' };
            const statusLabels = { optimal: 'Óptimo', low: 'Bajo', high: 'Alto' };

            // Calculate percentage for progress
            function getPercent(n) {
                const range = n.optimal.split('-').map(Number);
                if (range.length === 2) {
                    const mid = (range[0] + range[1]) / 2;
                    return Math.min(100, (n.value / (range[1] * 1.3)) * 100);
                }
                return 50;
            }

            nutrientsEl.innerHTML = nutrients.map(n => {
                const val = sa[n.key];
                return `
                    <div class="nutrient-bar">
                        <div class="nutrient-header">
                            <span class="nutrient-name">${n.label}</span>
                            <span class="nutrient-value">${val.value}${val.unit ? ' ' + val.unit : ''} <span class="badge badge-${val.status === 'optimal' ? 'success' : 'warning'}" style="margin-left:4px;">${statusLabels[val.status]}</span></span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-fill ${statusColors[val.status]}" style="width:${getPercent(val)}%;"></div>
                        </div>
                        <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">Rango óptimo: ${val.optimal}${val.unit ? ' ' + val.unit : ''}</div>
                    </div>
                `;
            }).join('');
        }

        // Radar chart
        const radarCtx = document.getElementById('soilRadarChart');
        if (radarCtx) {
            const sa = data.soilAnalysis;
            new Chart(radarCtx, {
                type: 'radar',
                data: {
                    labels: ['Nitrógeno', 'Fósforo', 'Potasio', 'pH', 'M. Orgánica', 'Azufre', 'Zinc', 'Boro'],
                    datasets: [{
                        label: 'Nivel actual',
                        data: [
                            sa.nitrogen.value / 60 * 100,
                            sa.phosphorus.value / 40 * 100,
                            sa.potassium.value / 350 * 100,
                            sa.ph.value / 7 * 100,
                            sa.organicMatter.value / 5 * 100,
                            sa.sulfur.value / 15 * 100,
                            sa.zinc.value / 3 * 100,
                            sa.boron.value / 2 * 100
                        ],
                        borderColor: '#2E7D32',
                        backgroundColor: 'rgba(46,125,50,0.15)',
                        borderWidth: 2,
                        pointBackgroundColor: '#2E7D32'
                    }, {
                        label: 'Nivel óptimo',
                        data: [83, 75, 78, 93, 80, 83, 75, 63],
                        borderColor: '#BDBDBD',
                        backgroundColor: 'rgba(189,189,189,0.08)',
                        borderWidth: 1,
                        borderDash: [4, 4],
                        pointBackgroundColor: '#BDBDBD'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        r: {
                            beginAtZero: true,
                            max: 100,
                            ticks: { display: false },
                            grid: { color: 'rgba(0,0,0,0.06)' }
                        }
                    },
                    plugins: { legend: { position: 'bottom' } }
                }
            });
        }
    }

    // ========================================
    // INITIALIZE DEFAULT MODULE
    // ========================================
    initModule('overview');
    initializedModules.add('overview');

    // ========================================
    // MODULE TABS (generic handler)
    // ========================================
    document.querySelectorAll('.module-tabs').forEach(tabBar => {
        const tabs = tabBar.querySelectorAll('.module-tab');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
            });
        });
    });
});
