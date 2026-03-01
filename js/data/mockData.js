/**
 * AgroLink - Mock Data for all modules
 * Provides realistic simulated data for the entire platform
 */

const MOCK_DATA = {
    // User data
    user: {
        name: 'Franco Martínez',
        email: 'franco@agrolink.com',
        role: 'Administrador',
        initials: 'FM',
        plan: 'Avanzado',
        fieldsCount: 4
    },

    // Fields
    fields: [
        {
            id: 1,
            name: 'Lote Norte - La Esperanza',
            area: 320,
            crop: 'Soja',
            location: [-31.4, -62.1],
            status: 'active',
            irrigation: 'Secano',
            soilType: 'Franco-arcilloso'
        },
        {
            id: 2,
            name: 'Lote Sur - San Martín',
            area: 180,
            crop: 'Maíz',
            location: [-31.6, -62.3],
            status: 'active',
            irrigation: 'Pivote central',
            soilType: 'Franco-arenoso'
        },
        {
            id: 3,
            name: 'Parcela Este - Los Alamos',
            area: 250,
            crop: 'Trigo',
            location: [-31.5, -61.9],
            status: 'harvested',
            irrigation: 'Secano',
            soilType: 'Franco-limoso'
        },
        {
            id: 4,
            name: 'Campo Oeste - El Porvenir',
            area: 410,
            crop: 'Girasol',
            location: [-31.3, -62.5],
            status: 'preparing',
            irrigation: 'Secano',
            soilType: 'Franco'
        }
    ],

    // Weather
    weather: {
        current: {
            temp: 28,
            condition: 'Parcialmente nublado',
            icon: 'fa-cloud-sun',
            humidity: 65,
            wind: 18,
            windDir: 'SE',
            pressure: 1012,
            uv: 7,
            visibility: 12,
            dewPoint: 19
        },
        forecast: [
            { day: 'Lun', icon: 'fa-sun', high: 32, low: 18 },
            { day: 'Mar', icon: 'fa-cloud-sun', high: 30, low: 17 },
            { day: 'Mié', icon: 'fa-cloud-rain', high: 24, low: 15 },
            { day: 'Jue', icon: 'fa-cloud-bolt', high: 22, low: 14 },
            { day: 'Vie', icon: 'fa-cloud', high: 25, low: 16 },
            { day: 'Sáb', icon: 'fa-sun', high: 29, low: 17 },
            { day: 'Dom', icon: 'fa-sun', high: 31, low: 19 }
        ],
        alerts: [
            {
                type: 'warning',
                title: 'Alerta de tormenta severa',
                desc: 'Probabilidad 75% para Mié-Jue. Granizo posible.',
                time: 'Hace 2h'
            },
            {
                type: 'info',
                title: 'Vientos moderados',
                desc: 'Ráfagas de hasta 45 km/h esperadas mañana.',
                time: 'Hace 5h'
            },
            {
                type: 'critical',
                title: 'Helada probable',
                desc: 'Temperatura mínima de -2°C próximo jueves madrugada.',
                time: 'Hace 8h'
            }
        ]
    },

    // Planting dates
    planting: {
        recommendations: [
            {
                crop: 'Soja',
                optimalStart: '20 Oct',
                optimalEnd: '15 Nov',
                windowStart: '1 Oct',
                windowEnd: '30 Nov',
                confidence: 92,
                status: 'optimal'
            },
            {
                crop: 'Maíz',
                optimalStart: '15 Sep',
                optimalEnd: '20 Oct',
                windowStart: '1 Sep',
                windowEnd: '10 Nov',
                confidence: 88,
                status: 'late'
            },
            {
                crop: 'Trigo',
                optimalStart: '15 May',
                optimalEnd: '30 Jun',
                windowStart: '1 May',
                windowEnd: '15 Jul',
                confidence: 95,
                status: 'future'
            },
            {
                crop: 'Girasol',
                optimalStart: '1 Oct',
                optimalEnd: '20 Nov',
                windowStart: '15 Sep',
                windowEnd: '30 Nov',
                confidence: 85,
                status: 'optimal'
            }
        ]
    },

    // Crop recommendations
    cropRecommendations: [
        { name: 'Soja', profit: '$1,850/ha', score: 95, desc: 'Óptimo para suelo franco-arcilloso' },
        { name: 'Maíz', profit: '$1,620/ha', score: 88, desc: 'Alto rendimiento con riego' },
        { name: 'Trigo', profit: '$1,200/ha', score: 82, desc: 'Excelente rotación con soja' },
        { name: 'Girasol', profit: '$1,100/ha', score: 76, desc: 'Buena tolerancia a sequía' },
        { name: 'Sorgo', profit: '$980/ha', score: 71, desc: 'Alternativa resistente' },
        { name: 'Cebada', profit: '$920/ha', score: 65, desc: 'Buen cultivo de cobertura' }
    ],

    // Yield data
    yields: {
        current: {
            soja: { estimated: 3.8, historical: 3.5, unit: 'tn/ha' },
            maiz: { estimated: 9.2, historical: 8.7, unit: 'tn/ha' },
            trigo: { estimated: 4.1, historical: 3.9, unit: 'tn/ha' }
        },
        historical: {
            labels: ['2019', '2020', '2021', '2022', '2023', '2024', '2025'],
            soja: [3.1, 3.3, 2.8, 3.5, 3.6, 3.5, 3.8],
            maiz: [7.5, 8.0, 7.2, 8.5, 8.9, 8.7, 9.2],
            trigo: [3.5, 3.7, 3.3, 3.8, 4.0, 3.9, 4.1]
        }
    },

    // Pest detection
    pests: {
        zones: [
            { name: 'Sector NE - Lote Norte', risk: 'high', pest: 'Oruga bolillera', area: 45, action: 'Fumigación inmediata' },
            { name: 'Sector S - Lote Sur', risk: 'medium', pest: 'Chinche verde', area: 22, action: 'Monitoreo intensivo' },
            { name: 'Sector O - Los Alamos', risk: 'low', pest: 'Trips', area: 8, action: 'Control biológico' }
        ],
        recentScans: [
            { date: '28 Feb 2026', field: 'Lote Norte', method: 'Drone multispectral', findings: 3 },
            { date: '25 Feb 2026', field: 'Lote Sur', method: 'Imágenes satelitales', findings: 1 },
            { date: '22 Feb 2026', field: 'Los Alamos', method: 'Inspección manual', findings: 0 }
        ]
    },

    // Sensors
    sensors: [
        { id: 'S001', name: 'Humedad Suelo A1', type: 'soil_moisture', value: 42, unit: '%', status: 'online', location: 'Lote Norte' },
        { id: 'S002', name: 'Temp. Suelo A1', type: 'soil_temp', value: 22.5, unit: '°C', status: 'online', location: 'Lote Norte' },
        { id: 'S003', name: 'Est. Meteorológica', type: 'weather_station', value: 28, unit: '°C', status: 'online', location: 'Central' },
        { id: 'S004', name: 'Humedad Suelo B1', type: 'soil_moisture', value: 38, unit: '%', status: 'online', location: 'Lote Sur' },
        { id: 'S005', name: 'GPS Tractor 1', type: 'gps', value: 'Activo', unit: '', status: 'online', location: 'Lote Sur' },
        { id: 'S006', name: 'Pluviómetro', type: 'rain', value: 12, unit: 'mm', status: 'online', location: 'Central' },
        { id: 'S007', name: 'Anemómetro', type: 'wind', value: 18, unit: 'km/h', status: 'offline', location: 'Central' },
        { id: 'S008', name: 'Humedad Suelo C1', type: 'soil_moisture', value: 55, unit: '%', status: 'online', location: 'Los Alamos' }
    ],

    // Soil analysis
    soilAnalysis: {
        nitrogen: { value: 45, optimal: '40-60', unit: 'ppm', status: 'optimal' },
        phosphorus: { value: 18, optimal: '20-40', unit: 'ppm', status: 'low' },
        potassium: { value: 280, optimal: '200-350', unit: 'ppm', status: 'optimal' },
        ph: { value: 6.2, optimal: '6.0-7.0', unit: '', status: 'optimal' },
        organicMatter: { value: 3.1, optimal: '3.0-5.0', unit: '%', status: 'optimal' },
        sulfur: { value: 8, optimal: '10-15', unit: 'ppm', status: 'low' },
        zinc: { value: 1.8, optimal: '1.5-3.0', unit: 'ppm', status: 'optimal' },
        boron: { value: 0.6, optimal: '0.5-2.0', unit: 'ppm', status: 'optimal' }
    },

    // Variability
    variability: {
        fertilization: [
            { zone: 'Alta productividad', area: 180, nitrogen: 120, phosphorus: 30, potassium: 0 },
            { zone: 'Media productividad', area: 220, nitrogen: 150, phosphorus: 45, potassium: 20 },
            { zone: 'Baja productividad', area: 110, nitrogen: 180, phosphorus: 60, potassium: 40 }
        ],
        seeding: [
            { zone: 'Alta productividad', density: 340000, spacing: 52 },
            { zone: 'Media productividad', density: 300000, spacing: 52 },
            { zone: 'Baja productividad', density: 260000, spacing: 52 }
        ]
    },

    // Dashboard stats
    dashboardStats: {
        totalArea: '1,160',
        activeSensors: 7,
        estimatedYield: '4,280 tn',
        alerts: 3
    }
};

// Make it globally available
window.MOCK_DATA = MOCK_DATA;
