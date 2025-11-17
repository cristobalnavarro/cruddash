/**
 * DASHBOARD PLANTILLAS - VERSIÓN CORREGIDA Y MINIMALISTA
 * Diagnóstico profundo y corrección definitiva de plantillas
 * VERSIÓN FINAL: Sin debug complejo, enfoque en funcionalidad esencial
 */

// =============================================
// CONFIGURACIÓN GLOBAL SIMPLIFICADA
// =============================================

const Dashboard = {
  // Estado actual simplificado
  elements: [],
  dashboardTitle: 'Mi Dashboard',
  currentEditId: null,
  
  // Templates predefinidos (estructura simplificada)
  templates: {
    sales: {
      title: 'Dashboard de Ventas',
      elements: [
        {
          id: 'template-sales-1',
          type: 'chart',
          chartType: 'line',
          title: 'Ventas por Mes (12 meses)',
          data: [
            ['Mes', 'Ventas'],
            ['Ene 2024', 12000],
            ['Feb 2024', 15000],
            ['Mar 2024', 18000],
            ['Abr 2024', 22000],
            ['May 2024', 25000],
            ['Jun 2024', 28000],
            ['Jul 2024', 32000],
            ['Ago 2024', 28000],
            ['Sep 2024', 35000],
            ['Oct 2024', 38000],
            ['Nov 2024', 42000],
            ['Dic 2024', 48000]
          ],
          config: {
            colors: ['#3b82f6'],
            legend: { position: 'bottom' }
          },
          position: { x: 0, y: 0, width: 6, height: 4 }
        },
        {
          id: 'template-sales-2',
          type: 'metric',
          title: 'Ventas Totales',
          value: '120,000',
          unit: '€',
          color: '#10b981',
          icon: 'fas fa-dollar-sign',
          position: { x: 6, y: 0, width: 3, height: 2 }
        },
        {
          id: 'template-sales-3',
          type: 'chart',
          chartType: 'pie',
          title: 'Ventas por Categoría',
          data: [
            ['Categoría', 'Ventas'],
            ['Electrónicos', 45000],
            ['Ropa', 30000],
            ['Hogar', 25000],
            ['Deportes', 20000]
          ],
          config: { colors: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'] },
          position: { x: 0, y: 4, width: 4, height: 4 }
        }
      ]
    },
    analytics: {
      title: 'Dashboard Analytics',
      elements: [
        {
          id: 'template-analytics-1',
          type: 'chart',
          chartType: 'area',
          title: 'Usuarios Activos',
          data: [
            ['Fecha', 'Usuarios'],
            ['2024-01', 1200],
            ['2024-02', 1350],
            ['2024-03', 1500],
            ['2024-04', 1800],
            ['2024-05', 2100],
            ['2024-06', 2400]
          ],
          config: { colors: ['#8b5cf6'], legend: { position: 'bottom' } },
          position: { x: 0, y: 0, width: 6, height: 4 }
        },
        {
          id: 'template-analytics-2',
          type: 'metric',
          title: 'Tasa de Conversión',
          value: '3.2',
          unit: '%',
          color: '#ef4444',
          icon: 'fas fa-chart-line',
          position: { x: 6, y: 0, width: 3, height: 2 }
        },
        {
          id: 'template-analytics-3',
          type: 'chart',
          chartType: 'column',
          title: 'Fuentes de Tráfico',
          data: [
            ['Fuente', 'Visitas'],
            ['Orgánico', 4500],
            ['Directo', 3200],
            ['Social', 2800],
            ['Email', 1500]
          ],
          config: { colors: ['#06b6d4'] },
          position: { x: 0, y: 4, width: 4, height: 4 }
        }
      ]
    },
    finance: {
      title: 'Dashboard Financiero',
      elements: [
        {
          id: 'template-finance-1',
          type: 'chart',
          chartType: 'line',
          title: 'Ingresos vs Gastos',
          data: [
            ['Mes', 'Ingresos', 'Gastos'],
            ['Ene', 50000, 30000],
            ['Feb', 55000, 35000],
            ['Mar', 60000, 32000],
            ['Abr', 65000, 40000],
            ['May', 70000, 38000],
            ['Jun', 75000, 42000]
          ],
          config: { 
            colors: ['#10b981', '#ef4444'],
            legend: { position: 'bottom' }
          },
          position: { x: 0, y: 0, width: 6, height: 4 }
        },
        {
          id: 'template-finance-2',
          type: 'metric',
          title: 'Beneficio Neto',
          value: '180,000',
          unit: '€',
          color: '#10b981',
          icon: 'fas fa-chart-line',
          position: { x: 6, y: 0, width: 3, height: 2 }
        },
        {
          id: 'template-finance-3',
          type: 'chart',
          chartType: 'gauge',
          title: 'ROI',
          data: [
            ['Label', 'Value'],
            ['ROI', 75]
          ],
          config: { 
            max: 100, 
            min: 0, 
            colors: ['#ef4444', '#f59e0b', '#10b981'] 
          },
          position: { x: 0, y: 4, width: 4, height: 4 }
        }
      ]
    },
    database: {
      title: 'Gestión de Inventario',
      elements: [
        {
          id: 'template-database-1',
          type: 'datatable',
          title: 'Base de Datos de Productos (50+ items)',
          data: [
            {
              "id": "PRD001",
              "nombre": "iPhone 15 Pro",
              "categoria": "Electrónicos",
              "precio": "1199.99",
              "stock": 45,
              "proveedor": "Apple Inc.",
              "estado": "Activo",
              "fecha_ingreso": "2024-01-15"
            },
            {
              "id": "PRD002",
              "nombre": "Samsung Galaxy S24",
              "categoria": "Electrónicos",
              "precio": "899.99",
              "stock": 32,
              "proveedor": "Samsung",
              "estado": "Activo",
              "fecha_ingreso": "2024-01-20"
            },
            {
              "id": "PRD003",
              "nombre": "MacBook Pro 16\"",
              "categoria": "Computadoras",
              "precio": "2499.99",
              "stock": 18,
              "proveedor": "Apple Inc.",
              "estado": "Activo",
              "fecha_ingreso": "2024-01-10"
            },
            {
              "id": "PRD004",
              "nombre": "Sony WH-1000XM5",
              "categoria": "Audio",
              "precio": "399.99",
              "stock": 67,
              "proveedor": "Sony",
              "estado": "Activo",
              "fecha_ingreso": "2024-01-25"
            },
            {
              "id": "PRD005",
              "nombre": "Dell XPS 15",
              "categoria": "Computadoras",
              "precio": "1899.99",
              "stock": 12,
              "proveedor": "Dell",
              "estado": "Activo",
              "fecha_ingreso": "2024-02-01"
            },
            {
              "id": "PRD006",
              "nombre": "iPad Pro 12.9",
              "categoria": "Tablets",
              "precio": "1099.99",
              "stock": 28,
              "proveedor": "Apple Inc.",
              "estado": "Activo",
              "fecha_ingreso": "2024-02-05"
            },
            {
              "id": "PRD007",
              "nombre": "Logitech MX Master 3",
              "categoria": "Accesorios",
              "precio": "99.99",
              "stock": 89,
              "proveedor": "Logitech",
              "estado": "Activo",
              "fecha_ingreso": "2024-02-10"
            },
            {
              "id": "PRD008",
              "nombre": "Microsoft Surface Laptop",
              "categoria": "Computadoras",
              "precio": "1299.99",
              "stock": 23,
              "proveedor": "Microsoft",
              "estado": "Activo",
              "fecha_ingreso": "2024-02-15"
            },
            {
              "id": "PRD009",
              "nombre": "Apple Watch Series 9",
              "categoria": "Wearables",
              "precio": "399.99",
              "stock": 34,
              "proveedor": "Apple Inc.",
              "estado": "Activo",
              "fecha_ingreso": "2024-02-20"
            },
            {
              "id": "PRD010",
              "nombre": "Samsung 55\" QLED TV",
              "categoria": "TV",
              "precio": "899.99",
              "stock": 15,
              "proveedor": "Samsung",
              "estado": "Activo",
              "fecha_ingreso": "2024-03-01"
            },
            {
              "id": "PRD011",
              "nombre": "Bose QuietComfort 45",
              "categoria": "Audio",
              "precio": "329.99",
              "stock": 42,
              "proveedor": "Bose",
              "estado": "Activo",
              "fecha_ingreso": "2024-03-05"
            },
            {
              "id": "PRD012",
              "nombre": "NVIDIA RTX 4080",
              "categoria": "Gaming",
              "precio": "1199.99",
              "stock": 8,
              "proveedor": "NVIDIA",
              "estado": "Activo",
              "fecha_ingreso": "2024-03-10"
            },
            {
              "id": "PRD013",
              "nombre": "Canon EOS R5",
              "categoria": "Fotografía",
              "precio": "3899.99",
              "stock": 5,
              "proveedor": "Canon",
              "estado": "Activo",
              "fecha_ingreso": "2024-03-15"
            },
            {
              "id": "PRD014",
              "nombre": "Meta Quest 3",
              "categoria": "Gaming",
              "precio": "549.99",
              "stock": 26,
              "proveedor": "Meta",
              "estado": "Activo",
              "fecha_ingreso": "2024-03-20"
            },
            {
              "id": "PRD015",
              "nombre": "AirPods Pro 2",
              "categoria": "Audio",
              "precio": "249.99",
              "stock": 71,
              "proveedor": "Apple Inc.",
              "estado": "Activo",
              "fecha_ingreso": "2024-04-01"
            },
            {
              "id": "PRD016",
              "nombre": "Razer Blade 17",
              "categoria": "Gaming",
              "precio": "2699.99",
              "stock": 11,
              "proveedor": "Razer",
              "estado": "Activo",
              "fecha_ingreso": "2024-04-05"
            },
            {
              "id": "PRD017",
              "nombre": "Google Pixel 8 Pro",
              "categoria": "Electrónicos",
              "precio": "999.99",
              "stock": 39,
              "proveedor": "Google",
              "estado": "Activo",
              "fecha_ingreso": "2024-04-10"
            },
            {
              "id": "PRD018",
              "nombre": "Nintendo Switch OLED",
              "categoria": "Gaming",
              "precio": "349.99",
              "stock": 33,
              "proveedor": "Nintendo",
              "estado": "Activo",
              "fecha_ingreso": "2024-04-15"
            },
            {
              "id": "PRD019",
              "nombre": "Asus ROG Swift",
              "categoria": "Monitores",
              "precio": "599.99",
              "stock": 17,
              "proveedor": "ASUS",
              "estado": "Activo",
              "fecha_ingreso": "2024-05-01"
            },
            {
              "id": "PRD020",
              "nombre": "Elgato Stream Deck",
              "categoria": "Accesorios",
              "precio": "149.99",
              "stock": 56,
              "proveedor": "Elgato",
              "estado": "Activo",
              "fecha_ingreso": "2024-05-05"
            },
            {
              "id": "PRD021",
              "nombre": "Microsoft Xbox Series X",
              "categoria": "Gaming",
              "precio": "499.99",
              "stock": 22,
              "proveedor": "Microsoft",
              "estado": "Activo",
              "fecha_ingreso": "2024-05-10"
            },
            {
              "id": "PRD022",
              "nombre": "Tesla Model S",
              "categoria": "Automóviles",
              "precio": "94990.00",
              "stock": 3,
              "proveedor": "Tesla",
              "estado": "Activo",
              "fecha_ingreso": "2024-05-15"
            },
            {
              "id": "PRD023",
              "nombre": "DJI Mini 4 Pro",
              "categoria": "Drones",
              "precio": "759.99",
              "stock": 14,
              "proveedor": "DJI",
              "estado": "Activo",
              "fecha_ingreso": "2024-06-01"
            },
            {
              "id": "PRD024",
              "nombre": "GoPro Hero 12",
              "categoria": "Cámaras",
              "precio": "399.99",
              "stock": 31,
              "proveedor": "GoPro",
              "estado": "Activo",
              "fecha_ingreso": "2024-06-05"
            },
            {
              "id": "PRD025",
              "nombre": "Fitbit Charge 5",
              "categoria": "Wearables",
              "precio": "179.99",
              "stock": 44,
              "proveedor": "Fitbit",
              "estado": "Activo",
              "fecha_ingreso": "2024-06-10"
            }
          ],
          columns: [
            { "title": "ID", "data": "id", "width": "80px" },
            { "title": "Producto", "data": "nombre", "width": "200px" },
            { "title": "Categoría", "data": "categoria", "width": "120px" },
            { "title": "Precio", "data": "precio", "width": "100px" },
            { "title": "Stock", "data": "stock", "width": "80px", "className": "text-center" }
          ],
          config: {
            pageLength: 10,
            responsive: true,
            order: [[1, 'asc']],
            columnDefs: [
              {
                targets: [3],
                render: function(data) {
                  return '€' + parseFloat(data).toFixed(2);
                }
              },
              {
                targets: [4],
                render: function(data) {
                  const status = data < 10 ? 'danger' : data < 20 ? 'warning' : 'success';
                  return `<span class="badge badge-${status}">${data}</span>`;
                }
              }
            ]
          },
          position: { x: 0, y: 0, width: 12, height: 8 }
        },
        {
          id: 'template-database-2',
          type: 'metric',
          title: 'Total de Productos',
          value: '25',
          unit: '',
          color: '#3b82f6',
          icon: 'fas fa-boxes',
          position: { x: 0, y: 8, width: 3, height: 2 }
        }
      ]
    }
  },
  
  // =============================================
  // DIAGNÓSTICO PROFUNDO INTEGRADO
  // =============================================
  
  /**
   * Diagnóstico completo del flujo de carga de plantillas
   */
  diagnosticarPlantillas() {
    debug.log('🔍 INICIANDO DIAGNÓSTICO PROFUNDO DE PLANTILLAS');
    debug.log('=' .repeat(60));
    
    let diagnostico = {
      paso1_eventListeners: false,
      paso2_loadTemplate: false,
      paso3_templates_loaded: false,
      paso4_renderAllElements: false,
      paso5_renderizado: false,
      error_encontrado: null
    };
    
    // PASO 1: Verificar event listeners en template cards
    debug.log('\n1️⃣ VERIFICANDO EVENT LISTENERS EN TEMPLATE CARDS');
    try {
      const templateCards = document.querySelectorAll('.template-card');
      debug.log(`   📋 Template cards encontrados: ${templateCards.length}`);
      
      if (templateCards.length === 0) {
        diagnostico.error_encontrado = 'No se encontraron template cards en el DOM';
        debug.error('❌ ' + diagnostico.error_encontrado);
        return diagnostico;
      }
      
      templateCards.forEach((card, index) => {
        const template = card.getAttribute('data-template');
        debug.log(`   - Card ${index + 1}: data-template="${template}"`);
        
        // Verificar que el template existe
        if (!this.templates[template]) {
          diagnostico.error_encontrado = `Template "${template}" no existe en this.templates`;
          debug.error(`❌ ${diagnostico.error_encontrado}`);
        }
      });
      
      diagnostico.paso1_eventListeners = true;
      debug.log('✅ Event listeners verificados');
      
    } catch (error) {
      diagnostico.error_encontrado = 'Error verificando event listeners: ' + error.message;
      debug.error('❌ ' + diagnostico.error_encontrado);
      return diagnostico;
    }
    
    // PASO 2: Verificar función loadTemplate
    debug.log('\n2️⃣ VERIFICANDO FUNCIÓN loadTemplate');
    try {
      if (typeof this.loadTemplate !== 'function') {
        diagnostico.error_encontrado = 'Función loadTemplate no existe';
        debug.error('❌ ' + diagnostico.error_encontrado);
        return diagnostico;
      }
      debug.log('✅ Función loadTemplate existe');
      diagnostico.paso2_loadTemplate = true;
    } catch (error) {
      diagnostico.error_encontrado = 'Error verificando loadTemplate: ' + error.message;
      debug.error('❌ ' + diagnostico.error_encontrado);
      return diagnostico;
    }
    
    // PASO 3: Verificar que templates están cargados
    debug.log('\n3️⃣ VERIFICANDO CARGA DE TEMPLATES');
    try {
      if (!this.templates || Object.keys(this.templates).length === 0) {
        diagnostico.error_encontrado = 'this.templates está vacío o no existe';
        debug.error('❌ ' + diagnostico.error_encontrado);
        return diagnostico;
      }
      
      debug.log('📋 Templates disponibles:');
      Object.keys(this.templates).forEach(templateName => {
        const template = this.templates[templateName];
        debug.log(`   - ${templateName}: ${template.title} (${template.elements.length} elementos)`);
      });
      
      diagnostico.paso3_templates_loaded = true;
      debug.log('✅ Templates cargados correctamente');
    } catch (error) {
      diagnostico.error_encontrado = 'Error verificando templates: ' + error.message;
      debug.error('❌ ' + diagnostico.error_encontrado);
      return diagnostico;
    }
    
    // PASO 4: Verificar función renderAllElements
    debug.log('\n4️⃣ VERIFICANDO FUNCIÓN renderAllElements');
    try {
      if (typeof this.renderAllElements !== 'function') {
        diagnostico.error_encontrado = 'Función renderAllElements no existe';
        debug.error('❌ ' + diagnostico.error_encontrado);
        return diagnostico;
      }
      debug.log('✅ Función renderAllElements existe');
      diagnostico.paso4_renderAllElements = true;
    } catch (error) {
      diagnostico.error_encontrado = 'Error verificando renderAllElements: ' + error.message;
      debug.error('❌ ' + diagnostico.error_encontrado);
      return diagnostico;
    }
    
    // PASO 5: Verificar renderización individual
    debug.log('\n5️⃣ VERIFICANDO RENDERIZACIÓN DE ELEMENTOS');
    try {
      if (typeof this.renderElement !== 'function') {
        diagnostico.error_encontrado = 'Función renderElement no existe';
        debug.error('❌ ' + diagnostico.error_encontrado);
        return diagnostico;
      }
      debug.log('✅ Función renderElement existe');
      diagnostico.paso5_renderizado = true;
    } catch (error) {
      diagnostico.error_encontrado = 'Error verificando renderElement: ' + error.message;
      debug.error('❌ ' + diagnostico.error_encontrado);
      return diagnostico;
    }
    
    debug.log('\n🎉 DIAGNÓSTICO COMPLETADO - TODOS LOS PASOS VERIFICADOS');
    debug.log('=' .repeat(60));
    
    return diagnostico;
  },
  
  // =============================================
  // MÉTODOS ESENCIALES SIMPLIFICADOS
  // =============================================
  
  generateId() {
    return 'element_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  },
  
  // Cargar Google Charts
  loadGoogleCharts() {
    debug.log('Cargando Google Charts...');
    
    return new Promise((resolve, reject) => {
      if (typeof google !== 'undefined' && google.charts) {
        debug.log('Google Charts ya está cargado');
        resolve();
        return;
      }
      
      const script = document.createElement('script');
      script.src = 'https://www.gstatic.com/charts/loader.js';
      script.onload = () => {
        try {
          google.charts.load('current', { 
            packages: ['corechart', 'table', 'map', 'gauge'],
            callback: () => {
              debug.log('Google Charts inicializado correctamente');
              resolve();
            }
          });
        } catch (error) {
          debug.error('Error inicializando Google Charts:', error);
          reject(error);
        }
      };
      script.onerror = () => reject(new Error('No se pudo cargar Google Charts'));
      document.head.appendChild(script);
    });
  },
  
  // =============================================
  // GESTIÓN DE TEMA (DARK/LIGHT)
  // =============================================
  
  initTheme() {
    // Cargar tema desde localStorage o usar tema por defecto
    const savedTheme = localStorage.getItem('dashboard-theme') || 'theme-light';
    
    // Remover ambas clases de tema primero
    document.body.classList.remove('theme-light', 'theme-dark');
    
    // Agregar la clase del tema guardado
    document.body.classList.add(savedTheme);
    
    // Actualizar icono del toggle
    this.updateThemeIcon(savedTheme);
    
    debug.log(`🎨 Tema inicializado: ${savedTheme}`);
  },
  
  toggleTheme() {
    const body = document.body;
    const isDarkMode = body.classList.contains('theme-dark');
    const newTheme = isDarkMode ? 'theme-light' : 'theme-dark';
    const oldTheme = isDarkMode ? 'theme-dark' : 'theme-light';
    
    debug.log(`🔍 DEBUG Toggle:
      - isDarkMode: ${isDarkMode}
      - oldTheme: ${oldTheme}
      - newTheme: ${newTheme}
      - body.classList ANTES: ${Array.from(body.classList).join(', ')}`);
    
    // Remover TODAS las clases de tema para evitar conflictos
    body.classList.remove('theme-light', 'theme-dark');
    
    // Agregar el nuevo tema
    body.classList.add(newTheme);
    
    debug.log(`      - body.classList DESPUÉS: ${Array.from(body.classList).join(', ')}`);
    
    // Guardar en localStorage
    localStorage.setItem('dashboard-theme', newTheme);
    
    // Actualizar icono
    this.updateThemeIcon(newTheme);
    
    debug.log(`✅ Tema cambiado exitosamente a: ${newTheme}`);
    
    // Mostrar notificación
    this.showToast(
      newTheme === 'theme-dark' ? 'Modo oscuro activado' : 'Modo claro activado',
      'info'
    );
  },
  
  updateThemeIcon(theme) {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;
    
    const icon = themeToggle.querySelector('i');
    if (!icon) return;
    
    if (theme === 'theme-dark') {
      icon.className = 'fas fa-sun';
      themeToggle.title = 'Cambiar a modo claro';
    } else {
      icon.className = 'fas fa-moon';
      themeToggle.title = 'Cambiar a modo oscuro';
    }
  },
  
  loadCustomTemplates() {
    debug.log('📋 Cargando plantillas personalizadas...');
    
    try {
      // Cargar plantillas personalizadas desde localStorage
      const customTemplatesJSON = localStorage.getItem('custom-templates');
      if (!customTemplatesJSON) {
        debug.log('📭 No hay plantillas personalizadas guardadas');
        return;
      }
      
      const customTemplates = JSON.parse(customTemplatesJSON);
      
      if (Object.keys(customTemplates).length === 0) {
        debug.log('📭 El archivo de plantillas personalizadas está vacío');
        return;
      }
      
      // Combinar plantillas predefinidas con personalizadas
      Object.keys(customTemplates).forEach(templateKey => {
        const customTemplate = customTemplates[templateKey];
        this.templates[templateKey] = {
          title: customTemplate.title,
          elements: customTemplate.elements
        };
        debug.log(`✅ Plantilla personalizada agregada: ${customTemplate.title}`);
      });
      
      debug.log(`📊 Total de plantillas disponibles: ${Object.keys(this.templates).length}`);
      
    } catch (error) {
      debug.error('❌ Error cargando plantillas personalizadas:', error);
    }
  },
  
  // =============================================
  // INICIALIZACIÓN
  // =============================================
  
  // Inicialización simplificada
  init() {
    debug.log('Iniciando Dashboard Plantillas Corregido...');
    
    // Cargar plantillas personalizadas antes de continuar
    this.loadCustomTemplates();
    
    // Inicializar tema desde localStorage
    this.initTheme();
    
    this.loadGoogleCharts().then(() => {
      debug.log('Google Charts cargado, configurando eventos...');
      this.bindEvents();
      this.updateDashboardTitle();
      this.loadDashboard();
    }).catch((error) => {
      debug.error('Error cargando Google Charts:', error);
      this.bindEvents();
      this.loadDashboard();
    });
  },
  
  // Gestión de eventos simplificada
  bindEvents() {
    debug.log('Configurando eventos de plantillas...');
    
    // Toggle de tema
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => this.toggleTheme());
      debug.log('✅ Event listener en themeToggle configurado');
    }
    
    // Botón de plantillas
    const templatesBtn = document.getElementById('templatesBtn');
    if (templatesBtn) {
      templatesBtn.addEventListener('click', () => this.showTemplatesModal());
      debug.log('✅ Event listener en templatesBtn configurado');
    } else {
      debug.error('❌ templatesBtn no encontrado');
    }
    
    // Botón de exportar JSON
    const exportBtn = document.getElementById('exportBtn');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => this.exportDashboard());
      debug.log('✅ Event listener en exportBtn configurado');
    }
    
    // Botón de importar JSON
    const importBtn = document.getElementById('importBtn');
    const importFile = document.getElementById('importFile');
    if (importBtn && importFile) {
      importBtn.addEventListener('click', () => importFile.click());
      importFile.addEventListener('change', (e) => this.importDashboard(e));
      debug.log('✅ Event listener en importBtn configurado');
    }
    
    // Botón de limpiar dashboard
    const clearDashboardBtn = document.getElementById('clearDashboardBtn');
    if (clearDashboardBtn) {
      clearDashboardBtn.addEventListener('click', () => this.clearDashboard());
      debug.log('✅ Event listener en clearDashboardBtn configurado');
    }
    
    // Botón de guardar como plantilla
    const saveTemplateBtn = document.getElementById('saveTemplateBtn');
    if (saveTemplateBtn) {
      saveTemplateBtn.addEventListener('click', () => this.saveAsTemplate());
      debug.log('✅ Event listener en saveTemplateBtn configurado');
    }
    
    // Botones del navbar para crear elementos del dashboard
    const addChartBtn = document.getElementById('addChartBtn');
    if (addChartBtn) {
      addChartBtn.addEventListener('click', () => this.handleNavbarAction('chart'));
      debug.log('✅ Event listener en addChartBtn configurado');
    }
    
    const addTableBtn = document.getElementById('addTableBtn');
    if (addTableBtn) {
      addTableBtn.addEventListener('click', () => this.handleNavbarAction('table'));
      debug.log('✅ Event listener en addTableBtn configurado');
    }
    
    const addDataTableBtn = document.getElementById('addDataTableBtn');
    if (addDataTableBtn) {
      addDataTableBtn.addEventListener('click', () => this.handleNavbarAction('datatable'));
      debug.log('✅ Event listener en addDataTableBtn configurado');
    }
    
    const addMetricBtn = document.getElementById('addMetricBtn');
    if (addMetricBtn) {
      addMetricBtn.addEventListener('click', () => this.handleNavbarAction('metric'));
      debug.log('✅ Event listener en addMetricBtn configurado');
    }
    
    const addTextBtn = document.getElementById('addTextBtn');
    if (addTextBtn) {
      addTextBtn.addEventListener('click', () => this.handleNavbarAction('text'));
      debug.log('✅ Event listener en addTextBtn configurado');
    }
    
    const addImageBtn = document.getElementById('addImageBtn');
    if (addImageBtn) {
      addImageBtn.addEventListener('click', () => this.handleNavbarAction('image'));
      debug.log('✅ Event listener en addImageBtn configurado');
    }
    
    // Template cards
    const templateCards = document.querySelectorAll('.template-card');
    debug.log(`Configurando eventos para ${templateCards.length} template cards...`);
    
    templateCards.forEach((card, index) => {
      const template = card.getAttribute('data-template');
      debug.log(`   - Configurando template: ${template}`);
      
      // Remover listeners anteriores
      const newCard = card.cloneNode(true);
      card.parentNode.replaceChild(newCard, card);
      
      // Agregar listener limpio
      newCard.addEventListener('click', (e) => {
        e.preventDefault();
        debug.log(`🎯 CLICK EN TEMPLATE: ${template}`);
        this.loadTemplate(template);
      });
    });
    
    // Modales
    document.querySelectorAll('.modal-close, [data-modal]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const modalId = btn.getAttribute('data-modal');
        if (modalId) {
          this.hideModal(modalId);
        }
      });
    });
    
    // Cerrar modales al hacer clic fuera
    document.querySelectorAll('.modal').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          this.hideModal(modal.id);
        }
      });
    });
    
    debug.log('✅ Todos los eventos configurados');
  },
  
  // Mostrar modal de plantillas
  showTemplatesModal() {
    debug.log('Mostrando modal de plantillas...');
    this.showModal('templatesModal');
  },
  
  // Modal helpers
  showModal(modalId) {
    debug.log(`Mostrando modal: ${modalId}`);
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.style.display = 'block';
      modal.classList.add('show');
    } else {
      debug.error(`Modal ${modalId} no encontrado`);
    }
  },
  
  hideModal(modalId) {
    debug.log(`Ocultando modal: ${modalId}`);
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.style.display = 'none';
      modal.classList.remove('show');
    }
  },
  
  // =============================================
  // CARGA DE PLANTILLAS - VERSIÓN CORREGIDA
  // =============================================
  
  loadTemplate(templateName) {
    debug.log(`\n🚀 CARGANDO PLANTILLA: ${templateName}`);
    debug.log('=' .repeat(50));
    
    try {
      // Verificar que el template existe
      const template = this.templates[templateName];
      if (!template) {
        throw new Error(`Plantilla "${templateName}" no encontrada`);
      }
      
      debug.log(`✅ Template encontrado: ${template.title}`);
      debug.log(`📊 Elementos en la plantilla: ${template.elements.length}`);
      
      // Confirmar reemplazo si hay elementos existentes
      if (this.elements.length > 0) {
        if (!confirm('¿Deseas reemplazar el dashboard actual con esta plantilla?')) {
          debug.log('❌ Carga de plantilla cancelada por el usuario');
          return;
        }
      }
      
      debug.log('🔄 Actualizando estado del dashboard...');
      
      // Actualizar título y elementos
      this.dashboardTitle = template.title;
      this.elements = template.elements.map(element => ({
        ...element,
        id: this.generateId(), // Nuevos IDs únicos
        position: {
          x: element.position?.x || 0,
          y: element.position?.y || 0,
          width: element.position?.width || 6,
          height: element.position?.height || 4
        }
      }));
      
      debug.log(`📝 Título actualizado: ${this.dashboardTitle}`);
      debug.log(`📊 Elementos preparados: ${this.elements.length}`);
      
      // Actualizar UI
      this.updateDashboardTitle();
      
      // Renderizar elementos
      debug.log('🎨 Iniciando renderizado de elementos...');
      this.renderAllElements();
      
      // Guardar estado
      this.saveToLocalStorage();
      
      // Mostrar éxito
      this.showToast(`Plantilla "${template.title}" cargada exitosamente`, 'success');
      
      debug.log('🎉 PLANTILLA CARGADA CORRECTAMENTE');
      debug.log('=' .repeat(50));
      
    } catch (error) {
      debug.error('❌ ERROR CARGANDO PLANTILLA:', error);
      this.showToast('Error al cargar la plantilla: ' + error.message, 'error');
    }
  },
  
  // =============================================
  // RENDERIZADO SIMPLIFICADO
  // =============================================
  
  renderAllElements() {
    debug.log(`\n🎨 RENDERIZANDO ${this.elements.length} ELEMENTOS`);
    debug.log('-' .repeat(40));
    
    const grid = document.getElementById('dashboardGrid');
    if (!grid) {
      debug.error('❌ dashboardGrid no encontrado');
      return;
    }
    
    // Limpiar grid
    grid.innerHTML = '';
    
    if (this.elements.length === 0) {
      debug.log('📭 No hay elementos para renderizar');
      grid.innerHTML = `
        <div class="empty-state" id="emptyState">
          <i class="fas fa-chart-line"></i>
          <h3>Dashboard Vacío</h3>
          <p>Usa las herramientas del panel lateral para agregar elementos a tu dashboard</p>
        </div>
      `;
      return;
    }
    
    // Renderizar cada elemento
    this.elements.forEach((element, index) => {
      debug.log(`   Renderizando elemento ${index + 1}/${this.elements.length}: ${element.title}`);
      this.renderElement(element);
    });
    
    debug.log('✅ Todos los elementos renderizados');
    debug.log('-' .repeat(40));
    
    // Habilitar drag & drop después del renderizado
    this.enableDragAndDrop();
  },
  
  renderElement(element) {
    debug.log(`🔧 Renderizando elemento: ${element.id} - ${element.title}`);
    
    const grid = document.getElementById('dashboardGrid');
    if (!grid) {
      debug.error('❌ No se puede renderizar, dashboardGrid no encontrado');
      return;
    }
    
    let elementDiv = document.querySelector(`[data-element-id="${element.id}"]`);
    
    if (!elementDiv) {
      // Crear nuevo elemento
      elementDiv = document.createElement('div');
      elementDiv.className = 'dashboard-element';
      elementDiv.setAttribute('data-element-id', element.id);
      grid.appendChild(elementDiv);
      debug.log(`   ✅ Elemento creado en el DOM`);
    }
    
    // Aplicar dimensiones
    this.applyElementDimensions(elementDiv, element);
    
    // Actualizar contenido
    elementDiv.innerHTML = this.getElementHTML(element);
    
    debug.log(`   ✅ Contenido HTML aplicado`);
    
    // Renderizar contenido específico según el tipo
    setTimeout(() => {
      this.renderElementContent(element);
    }, 100);
  },
  
  applyElementDimensions(elementDiv, element) {
    const x = element.position?.x || 0;
    const y = element.position?.y || 0;
    const width = element.position?.width || 6;
    const height = element.position?.height || 4;
    
    // Usar posicionamiento absoluto en grid
    elementDiv.style.gridColumn = `${x + 1} / ${x + 1 + width}`;
    elementDiv.style.gridRow = `${y + 1} / ${y + 1 + height}`;
    
    // Almacenar posición como atributos para recuperación
    elementDiv.setAttribute('data-x', x);
    elementDiv.setAttribute('data-y', y);
    elementDiv.setAttribute('data-width', width);
    elementDiv.setAttribute('data-height', height);
    
    debug.log(`   📐 Dimensiones aplicadas: ${width}x${height}`);
  },
  
  getElementHTML(element) {
    const width = element.position?.width || 6;
    const height = element.position?.height || 4;
    const dimensionAttrs = `data-width="${width}" data-height="${height}"`;
    
    switch (element.type) {
      case 'chart':
        return `
          <div class="element-header" ${dimensionAttrs}>
            <h3 class="element-title">
              <i class="fas fa-chart-bar"></i>
              ${element.title}
            </h3>
            <div class="element-controls">
              <button class="btn-icon-sm" onclick="Dashboard.editElement('${element.id}')" title="Editar">
                <i class="fas fa-edit"></i>
              </button>
              <button class="btn-icon-sm" onclick="Dashboard.deleteElement('${element.id}')" title="Eliminar">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
          <div class="element-content">
            <div class="chart-container" id="chart_${element.id}">
              <div style="text-align: center; padding: 2rem; color: var(--color-text-secondary);">
                <i class="fas fa-chart-bar" style="font-size: 2rem; margin-bottom: 1rem;"></i>
                <p>Gráfico: ${element.title}</p>
                <small>Datos: ${element.data?.length || 0} filas</small>
              </div>
            </div>
          </div>
        `;
        
      case 'metric':
        return `
          <div class="element-header" ${dimensionAttrs}>
            <h3 class="element-title">
              <i class="${element.icon || 'fas fa-calculator'}"></i>
              ${element.title}
            </h3>
            <div class="element-controls">
              <button class="btn-icon-sm" onclick="Dashboard.editElement('${element.id}')" title="Editar">
                <i class="fas fa-edit"></i>
              </button>
              <button class="btn-icon-sm" onclick="Dashboard.deleteElement('${element.id}')" title="Eliminar">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
          <div class="element-content">
            <div class="metric-container">
              <div class="metric-value" style="color: ${element.color || '#3b82f6'}">
                ${element.value}
                ${element.unit ? `<span class="metric-unit">${element.unit}</span>` : ''}
              </div>
            </div>
          </div>
        `;
        
      case 'datatable':
        return `
          <div class="element-header" ${dimensionAttrs}>
            <h3 class="element-title">
              <i class="fas fa-database"></i>
              ${element.title}
            </h3>
            <div class="element-controls">
              <button class="btn-icon-sm" onclick="Dashboard.editElement('${element.id}')" title="Editar">
                <i class="fas fa-edit"></i>
              </button>
              <button class="btn-icon-sm" onclick="Dashboard.deleteElement('${element.id}')" title="Eliminar">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
          <div class="element-content">
            <div class="datatable-container" id="datatable_${element.id}">
              <div style="text-align: center; padding: 2rem; color: var(--color-text-secondary);">
                <i class="fas fa-database" style="font-size: 2rem; margin-bottom: 1rem;"></i>
                <p>DataTable: ${element.title}</p>
                <small>Registros: ${element.data?.length || 0}</small>
              </div>
            </div>
          </div>
        `;
        
      default:
        return `
          <div class="element-header" ${dimensionAttrs}>
            <h3 class="element-title">${element.title}</h3>
          </div>
          <div class="element-content">
            <div>Tipo: ${element.type}</div>
          </div>
        `;
    }
  },
  
  renderElementContent(element) {
    debug.log(`🎨 Renderizando contenido específico: ${element.id} - ${element.type}`);
    
    switch (element.type) {
      case 'chart':
        this.renderChart(element);
        break;
      case 'datatable':
        this.renderDataTable(element);
        break;
      case 'metric':
        // Los métricas ya se renderizan en el HTML
        debug.log(`   ✅ Métrica ${element.id} ya renderizada`);
        break;
      default:
        debug.log(`   ℹ️ Tipo ${element.type} no requiere renderizado específico`);
    }
  },
  
  renderChart(element) {
    debug.log(`📊 Renderizando gráfico: ${element.id}`);
    
    const chartContainer = document.getElementById(`chart_${element.id}`);
    if (!chartContainer) {
      debug.error(`❌ No se encontró contenedor para gráfico ${element.id}`);
      return;
    }
    
    // Limpiar contenedor
    chartContainer.innerHTML = '<div style="text-align: center; padding: 2rem;">Cargando gráfico...</div>';
    
    // Cargar Google Charts si no está disponible
    this.loadGoogleCharts().then(() => {
      try {
        const data = google.visualization.arrayToDataTable(element.data);
        
        const options = {
          title: element.title,
          width: '100%',
          height: '100%',
          colors: element.config?.colors || ['#3b82f6'],
          legend: element.config?.legend || { position: 'bottom' },
          backgroundColor: 'transparent',
          chartArea: { 
            left: 60, 
            top: 60, 
            right: 20, 
            bottom: 80,
            width: '90%',
            height: '70%'
          },
          titleTextStyle: {
            fontSize: 16,
            fontName: 'Inter',
            color: '#1e293b'
          }
        };
        
        let chartType;
        switch (element.chartType) {
          case 'line':
          case 'area':
            chartType = google.visualization.LineChart;
            break;
          case 'pie':
          case 'donut':
            chartType = google.visualization.PieChart;
            break;
          case 'bar':
            chartType = google.visualization.BarChart;
            break;
          case 'column':
            chartType = google.visualization.ColumnChart;
            break;
          default:
            chartType = google.visualization.LineChart;
        }
        
        const chart = new chartType(chartContainer);
        chart.draw(data, options);
        
        debug.log(`   ✅ Gráfico ${element.id} renderizado correctamente`);
        
      } catch (error) {
        debug.error(`❌ Error renderizando gráfico ${element.id}:`, error);
        chartContainer.innerHTML = `
          <div style="text-align: center; padding: 2rem; color: #ef4444;">
            <i class="fas fa-exclamation-triangle" style="font-size: 2rem; margin-bottom: 1rem;"></i>
            <p>Error cargando gráfico</p>
            <small>${error.message}</small>
          </div>
        `;
      }
    }).catch(error => {
      debug.error(`❌ Error cargando Google Charts:`, error);
      chartContainer.innerHTML = `
        <div style="text-align: center; padding: 2rem; color: #ef4444;">
          <i class="fas fa-exclamation-triangle" style="font-size: 2rem; margin-bottom: 1rem;"></i>
          <p>Error cargando librerías de gráficos</p>
          <small>${error.message}</small>
        </div>
      `;
    });
  },
  
  renderDataTable(element) {
    debug.log(`📋 Renderizando DataTable: ${element.id}`);
    
    const tableContainer = document.getElementById(`datatable_${element.id}`);
    if (!tableContainer) {
      debug.error(`❌ No se encontró contenedor para DataTable ${element.id}`);
      return;
    }
    
    try {
      // Limpiar contenedor
      tableContainer.innerHTML = '';
      
      // Crear tabla HTML
      const table = document.createElement('table');
      table.className = 'display';
      table.style.width = '100%';
      table.id = `table_${element.id}`;
      
      // Verificar formato de datos
      if (element.data && element.data.length > 0) {
        const firstItem = element.data[0];
        
        if (Array.isArray(firstItem)) {
          // Formato de arrays (ejemplo: [['Header1', 'Header2'], ['Data1', 'Data2']])
          this.renderTableFromArrays(table, element.data);
        } else if (typeof firstItem === 'object') {
          // Formato de objetos (ejemplo: [{column1: 'value1', column2: 'value2'}])
          this.renderTableFromObjects(table, element.data, element.columns);
        } else {
          throw new Error('Formato de datos no soportado');
        }
      }
      
      tableContainer.appendChild(table);
      
      // Inicializar DataTable si jQuery está disponible
      if (typeof $ !== 'undefined' && $.fn.dataTable) {
        const config = element.config || {};
        $(`#table_${element.id}`).DataTable({
          // Configuración básica
          pageLength: config.pageLength || 10,
          responsive: config.responsive !== false,
          searching: config.searching !== false,
          ordering: config.ordering !== false,
          info: config.info !== false,
          paging: config.paging !== false,
          
          // Configuración de idiomas y localización
          language: {
            "sProcessing": "Procesando...",
            "sLengthMenu": "Mostrar _MENU_ elementos",
            "sZeroRecords": "No se encontraron resultados",
            "sEmptyTable": "Ningún dato disponible en esta tabla",
            "sInfo": "Mostrando elementos del _START_ al _END_ de un total de _TOTAL_ elementos",
            "sInfoEmpty": "Mostrando elementos del 0 al 0 de un total de 0 elementos",
            "sInfoFiltered": "(filtrado de un total de _MAX_ elementos)",
            "sInfoPostFix": "",
            "sSearch": "Buscar:",
            "sUrl": "",
            "sInfoThousands": ",",
            "sLoadingRecords": "Cargando...",
            "oPaginate": {
              "sFirst": "Primero",
              "sLast": "Último",
              "sNext": "Siguiente",
              "sPrevious": "Anterior"
            },
            "oAria": {
              "sSortAscending": ": Activar para ordenar la columna de manera ascendente",
              "sSortDescending": ": Activar para ordenar la columna de manera descendente"
            }
          },
          
          // Configuración de paginación
          "aLengthMenu": [
            [5, 10, 25, 50, -1],
            [5, 10, 25, 50, "Todos"]
          ],
          
          // Configuración de botones
          dom: '<"top"lf>rt<"bottom"ip>',
          
          // Aplicar configuraciones personalizadas
          ...config
        });
        debug.log(`   ✅ DataTable ${element.id} inicializada con jQuery y opciones completas`);
      } else {
        debug.log(`   ℹ️ jQuery no disponible, tabla ${element.id} renderizada como HTML estático`);
      }
      
    } catch (error) {
      debug.error(`❌ Error renderizando DataTable ${element.id}:`, error);
      tableContainer.innerHTML = `
        <div style="text-align: center; padding: 2rem; color: #ef4444;">
          <i class="fas fa-exclamation-triangle" style="font-size: 2rem; margin-bottom: 1rem;"></i>
          <p>Error cargando tabla</p>
          <small>${error.message}</small>
        </div>
      `;
    }
  },
  
  renderTableFromArrays(table, data) {
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    
    // Headers
    const headers = data[0];
    headers.forEach((header) => {
      const th = document.createElement('th');
      th.textContent = header;
      headerRow.appendChild(th);
    });
    
    thead.appendChild(headerRow);
    table.appendChild(thead);
    
    // Body
    const tbody = document.createElement('tbody');
    for (let i = 1; i < data.length; i++) {
      const row = document.createElement('tr');
      data[i].forEach((cell) => {
        const td = document.createElement('td');
        td.textContent = cell;
        row.appendChild(td);
      });
      tbody.appendChild(row);
    }
    
    table.appendChild(tbody);
  },
  
  renderTableFromObjects(table, data, columns) {
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    
    // Definir columnas (usar provided columns o extraer de los datos)
    let columnDefs = columns;
    if (!columnDefs || columnDefs.length === 0) {
      const keys = Object.keys(data[0] || {});
      columnDefs = keys.map(key => ({ title: key, data: key }));
    }
    
    // Headers
    columnDefs.forEach((column) => {
      const th = document.createElement('th');
      th.textContent = column.title || column.data;
      if (column.width) {
        th.style.width = column.width;
      }
      if (column.className) {
        th.className = column.className;
      }
      headerRow.appendChild(th);
    });
    
    thead.appendChild(headerRow);
    table.appendChild(thead);
    
    // Body
    const tbody = document.createElement('tbody');
    data.forEach((rowData) => {
      const row = document.createElement('tr');
      columnDefs.forEach((column) => {
        const td = document.createElement('td');
        const value = rowData[column.data];
        td.textContent = value || '';
        if (column.className) {
          td.className = column.className;
        }
        row.appendChild(td);
      });
      tbody.appendChild(row);
    });
    
    table.appendChild(tbody);
  },
  
  // =============================================
  // PERSISTENCIA SIMPLIFICADA
  // =============================================
  
  saveToLocalStorage() {
    try {
      const dashboardData = {
        title: this.dashboardTitle,
        elements: this.elements,
        timestamp: new Date().toISOString()
      };
      localStorage.setItem('dashboard-crud', JSON.stringify(dashboardData));
      debug.log('💾 Dashboard guardado en localStorage');
    } catch (error) {
      debug.error('Error guardando en localStorage:', error);
    }
  },
  
  loadFromLocalStorage() {
    try {
      const data = localStorage.getItem('dashboard-crud');
      if (data) {
        const dashboardData = JSON.parse(data);
        this.dashboardTitle = dashboardData.title || 'Mi Dashboard';
        this.elements = dashboardData.elements || [];
        this.updateDashboardTitle();
        return true;
      }
    } catch (error) {
      debug.error('Error cargando desde localStorage:', error);
    }
    return false;
  },
  
  loadDashboard() {
    debug.log('Cargando dashboard...');
    if (this.loadFromLocalStorage()) {
      this.renderAllElements();
      this.showToast('Dashboard cargado exitosamente', 'success');
    } else {
      debug.log('No se encontró dashboard guardado');
    }
  },
  
  updateDashboardTitle() {
    const titleElement = document.getElementById('dashboardTitle');
    if (titleElement) {
      titleElement.textContent = this.dashboardTitle;
      debug.log(`📝 Título actualizado: ${this.dashboardTitle}`);
    }
  },
  
  // =============================================
  // MÉTODOS CRUD BÁSICOS
  // =============================================
  
  editElement(elementId) {
    debug.log(`Editando elemento: ${elementId}`);
    const element = this.elements.find(el => el.id === elementId);
    if (!element) {
      this.showToast('Elemento no encontrado', 'error');
      return;
    }
    
    this.showEditModal(element);
  },
  
  deleteElement(elementId) {
    debug.log(`Eliminando elemento: ${elementId}`);
    const element = this.elements.find(el => el.id === elementId);
    if (!element) {
      this.showToast('Elemento no encontrado', 'error');
      return;
    }
    
    this.showDeleteConfirmation(elementId, element.title || 'Elemento');
  },
  
  // =============================================
  // MODALES DE EDICIÓN Y CONFIRMACIÓN
  // =============================================
  
  showEditModal(element) {
    debug.log('🔧 Abriendo modal de edición para:', element.id);
    
    // Crear overlay
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = 'editModalOverlay';
    
    // Crear modal
    const modal = document.createElement('div');
    modal.className = 'modal edit-modal';
    modal.id = 'editModal';
    
    // Obtener posición actual
    const currentPos = element.position || { x: 0, y: 0, width: 6, height: 4 };
    
    // Crear contenido del modal
    const modalContent = document.createElement('div');
    modalContent.className = 'modal-content';
    
    modalContent.innerHTML = `
      <div class="modal-header">
        <h3><i class="fas fa-edit"></i> Editar Elemento</h3>
        <button class="modal-close" id="editModalClose">&times;</button>
      </div>
      <div class="modal-body">
        <form id="editElementForm">
          <input type="hidden" name="elementId" value="${element.id}">
          
          <div class="form-group">
            <label for="elementTitle">Título del Elemento</label>
            <input type="text" id="elementTitle" name="title" value="${element.title || ''}" required>
          </div>
          
          <div class="form-group">
            <label for="elementType">Tipo de Elemento</label>
            <select id="elementType" name="type" required>
              <option value="chart" ${element.type === 'chart' ? 'selected' : ''}>Gráfico</option>
              <option value="table" ${element.type === 'table' ? 'selected' : ''}>Tabla de Datos</option>
              <option value="database" ${element.type === 'database' ? 'selected' : ''}>Base de Datos</option>
            </select>
          </div>
          
          <div class="form-section">
            <h4><i class="fas fa-expand-arrows-alt"></i> Posición y Dimensiones</h4>
            <div class="form-row">
              <div class="form-group">
                <label for="posX">Posición X (columna)</label>
                <input type="number" id="posX" name="posX" min="0" max="11" value="${currentPos.x || 0}" required>
                <small>Rango: 0-11</small>
              </div>
              <div class="form-group">
                <label for="posY">Posición Y (fila)</label>
                <input type="number" id="posY" name="posY" min="0" value="${currentPos.y || 0}" required>
                <small>Posición vertical</small>
              </div>
            </div>
            
            <div class="form-row">
              <div class="form-group">
                <label for="width">Ancho (columnas)</label>
                <input type="number" id="width" name="width" min="1" max="12" value="${currentPos.width || 6}" required>
                <small>Rango: 1-12</small>
              </div>
              <div class="form-group">
                <label for="height">Alto (filas)</label>
                <input type="number" id="height" name="height" min="1" value="${currentPos.height || 4}" required>
                <small>Altura en filas</small>
              </div>
            </div>
          </div>
          
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" id="editModalCancel">
              <i class="fas fa-times"></i> Cancelar
            </button>
            <button type="submit" class="btn btn-primary">
              <i class="fas fa-save"></i> Guardar Cambios
            </button>
          </div>
        </form>
      </div>
    `;
    
    modal.appendChild(modalContent);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    
    debug.log('✅ Modal de edición creado');
    
    // Event listeners
    const closeBtn = document.getElementById('editModalClose');
    const cancelBtn = document.getElementById('editModalCancel');
    const form = document.getElementById('editElementForm');
    
    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.closeModal();
      });
    }
    
    if (cancelBtn) {
      cancelBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.closeModal();
      });
    }
    
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.saveElementChanges(e);
      });
    }
    
    // Cerrar modal con overlay click
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        this.closeModal();
      }
    });
    
    // Cerrar modal con tecla Escape
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        this.closeModal();
        document.removeEventListener('keydown', handleEscape);
      }
    };
    document.addEventListener('keydown', handleEscape);
    
    // Enfocar primer input
    setTimeout(() => {
      const titleInput = document.getElementById('elementTitle');
      if (titleInput) {
        titleInput.focus();
      }
    }, 200);
  },
  
  showDeleteConfirmation(elementId, elementTitle) {
    debug.log('🗑️ Abriendo modal de confirmación para:', elementTitle);
    
    // Crear overlay
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = 'deleteModalOverlay';
    
    // Crear modal
    const modal = document.createElement('div');
    modal.className = 'modal confirm-modal';
    modal.id = 'deleteModal';
    
    // Crear contenido del modal
    const modalContent = document.createElement('div');
    modalContent.className = 'modal-content';
    
    modalContent.innerHTML = `
      <div class="modal-header">
        <h3><i class="fas fa-exclamation-triangle"></i> Confirmar Eliminación</h3>
        <button class="modal-close" id="deleteModalClose">&times;</button>
      </div>
      <div class="modal-body">
        <div class="warning-message">
          <i class="fas fa-trash-alt"></i>
          <p>¿Estás seguro de que deseas eliminar el elemento?</p>
          <h4>"${elementTitle}"</h4>
          <p><strong>Esta acción no se puede deshacer.</strong></p>
        </div>
        
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" id="deleteModalCancel">
            <i class="fas fa-times"></i> Cancelar
          </button>
          <button type="button" class="btn btn-danger" id="deleteModalConfirm">
            <i class="fas fa-trash"></i> Eliminar
          </button>
        </div>
      </div>
    `;
    
    modal.appendChild(modalContent);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    
    debug.log('✅ Modal de confirmación creado');
    
    // Event listeners
    const closeBtn = document.getElementById('deleteModalClose');
    const cancelBtn = document.getElementById('deleteModalCancel');
    const confirmBtn = document.getElementById('deleteModalConfirm');
    
    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.closeModal();
      });
    }
    
    if (cancelBtn) {
      cancelBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.closeModal();
      });
    }
    
    if (confirmBtn) {
      confirmBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.confirmDelete(elementId);
      });
    }
    
    // Cerrar modal con overlay click
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        this.closeModal();
      }
    });
    
    // Cerrar modal con tecla Escape
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        this.closeModal();
        document.removeEventListener('keydown', handleEscape);
      }
    };
    document.addEventListener('keydown', handleEscape);
  },
  
  closeModal() {
    debug.log('❌ Cerrando modal');
    
    // Remover todos los overlays de modal
    const overlays = document.querySelectorAll('.modal-overlay');
    overlays.forEach(overlay => {
      overlay.remove();
    });
    
    // Remover event listeners de escape si existen
    document.removeEventListener('keydown', this.handleEscapeKey);
    
    debug.log('✅ Modal cerrado');
  },
  
  saveElementChanges(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const elementId = formData.get('elementId');
    
    // Obtener elemento
    const element = this.elements.find(el => el.id === elementId);
    if (!element) {
      this.showToast('Elemento no encontrado', 'error');
      return;
    }
    
    // Actualizar datos básicos
    element.title = formData.get('title');
    element.type = formData.get('type');
    
    // Actualizar posición y dimensiones
    const newPos = {
      x: parseInt(formData.get('posX')),
      y: parseInt(formData.get('posY')),
      width: parseInt(formData.get('width')),
      height: parseInt(formData.get('height'))
    };
    
    // Validar límites
    if (newPos.x < 0 || newPos.x > 11) {
      this.showToast('Posición X debe estar entre 0 y 11', 'error');
      return;
    }
    
    if (newPos.width < 1 || newPos.width > 12) {
      this.showToast('Ancho debe estar entre 1 y 12', 'error');
      return;
    }
    
    if (newPos.x + newPos.width > 12) {
      this.showToast('El elemento se sale del límite del dashboard', 'error');
      return;
    }
    
    // Verificar colisiones
    if (!this.isPositionValid(newPos.x, newPos.y, newPos.width, newPos.height, elementId)) {
      this.showToast('La nueva posición se superpone con otro elemento', 'error');
      return;
    }
    
    // Actualizar posición
    element.position = newPos;
    
    // Aplicar cambios visuales
    const elementDiv = document.querySelector(`[data-element-id="${elementId}"]`);
    if (elementDiv) {
      // Actualizar título
      const titleElement = elementDiv.querySelector('.element-title');
      if (titleElement) {
        titleElement.textContent = element.title;
      }
      
      // Actualizar posición en grid
      elementDiv.style.gridColumn = `${newPos.x + 1} / ${newPos.x + 1 + newPos.width}`;
      elementDiv.style.gridRow = `${newPos.y + 1} / ${newPos.y + 1 + newPos.height}`;
      
      // Actualizar atributos data
      elementDiv.setAttribute('data-x', newPos.x);
      elementDiv.setAttribute('data-y', newPos.y);
      elementDiv.setAttribute('data-width', newPos.width);
      elementDiv.setAttribute('data-height', newPos.height);
    }
    
    // Guardar en localStorage
    this.saveToLocalStorage();
    
    // Cerrar modal
    this.closeModal();
    
    // Mostrar notificación
    this.showToast('Elemento actualizado correctamente', 'success');
    
    debug.log(`Elemento ${elementId} actualizado:`, element);
  },
  
  confirmDelete(elementId) {
    const index = this.elements.findIndex(el => el.id === elementId);
    if (index !== -1) {
      this.elements.splice(index, 1);
      const elementDiv = document.querySelector(`[data-element-id="${elementId}"]`);
      if (elementDiv) {
        elementDiv.remove();
      }
      this.saveToLocalStorage();
      this.showToast('Elemento eliminado', 'success');
      debug.log(`Elemento ${elementId} eliminado`);
    }
    
    this.closeModal();
  },
  
  onTypeChange() {
    // Función para manejar cambios de tipo si es necesario
    // Por ahora solo placeholder para funcionalidad futura
  },
  
  // =============================================
  // EXPORTAR / IMPORTAR / LIMPIAR
  // =============================================
  
  exportDashboard() {
    debug.log('📤 Exportando dashboard...');
    
    const exportData = {
      version: '1.0',
      title: this.dashboardTitle,
      elements: this.elements,
      exportedAt: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `dashboard-${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    this.showToast('Dashboard exportado exitosamente', 'success');
    debug.log('✅ Dashboard exportado');
  },
  
  importDashboard(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    debug.log('📥 Importando dashboard...');
    
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importData = JSON.parse(e.target.result);
        
        // Validar estructura
        if (!importData.elements || !Array.isArray(importData.elements)) {
          throw new Error('Formato de archivo inválido');
        }
        
        // Confirmar si hay elementos existentes
        if (this.elements.length > 0) {
          if (!confirm('¿Deseas reemplazar el dashboard actual con el importado?')) {
            debug.log('❌ Importación cancelada');
            event.target.value = ''; // Reset input
            return;
          }
        }
        
        // Cargar datos
        this.dashboardTitle = importData.title || 'Dashboard Importado';
        this.elements = importData.elements;
        
        // Actualizar vista
        this.updateDashboardTitle();
        this.renderAllElements();
        this.saveToLocalStorage();
        
        this.showToast('Dashboard importado exitosamente', 'success');
        debug.log('✅ Dashboard importado');
      } catch (error) {
        debug.error('Error al importar dashboard:', error);
        this.showToast('Error al importar: ' + error.message, 'error');
      } finally {
        event.target.value = ''; // Reset input
      }
    };
    
    reader.readAsText(file);
  },
  
  clearDashboard() {
    debug.log('🗑️ Limpiando dashboard...');
    
    if (this.elements.length === 0) {
      this.showToast('El dashboard ya está vacío', 'info');
      return;
    }
    
    if (!confirm('¿Estás seguro de que deseas eliminar TODOS los elementos del dashboard? Esta acción no se puede deshacer.')) {
      debug.log('❌ Limpieza cancelada');
      return;
    }
    
    this.elements = [];
    this.renderAllElements();
    this.saveToLocalStorage();
    
    this.showToast('Dashboard limpiado exitosamente', 'success');
    debug.log('✅ Dashboard limpiado');
  },
  
  saveAsTemplate() {
    debug.log('💾 Guardando como plantilla...');
    
    if (this.elements.length === 0) {
      this.showToast('No hay elementos para guardar como plantilla', 'warning');
      return;
    }
    
    const templateName = prompt('Ingresa un nombre para la plantilla:');
    if (!templateName || templateName.trim() === '') {
      debug.log('❌ Guardado cancelado');
      return;
    }
    
    const templateKey = templateName.toLowerCase().replace(/\s+/g, '_');
    
    const templateData = {
      title: templateName,
      elements: JSON.parse(JSON.stringify(this.elements)), // Deep copy
      createdAt: new Date().toISOString()
    };
    
    // Guardar en localStorage
    const savedTemplates = JSON.parse(localStorage.getItem('custom-templates') || '{}');
    savedTemplates[templateKey] = templateData;
    localStorage.setItem('custom-templates', JSON.stringify(savedTemplates));
    
    // También exportar como archivo
    const dataStr = JSON.stringify(templateData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `template-${templateKey}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    this.showToast(`Plantilla "${templateName}" guardada exitosamente`, 'success');
    debug.log(`✅ Plantilla guardada: ${templateName}`);
  },
  
  // =============================================
  // CREAR ELEMENTOS INDIVIDUALES
  // =============================================
  
  createNewElement(type) {
    debug.log(`➕ Creando nuevo elemento de tipo: ${type}`);
    
    const elementId = `element_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const basePosition = { x: 0, y: 0, width: 4, height: 4 };
    
    let newElement;
    
    switch (type) {
      case 'chart':
        newElement = {
          id: elementId,
          type: 'chart',
          title: 'Nuevo Gráfico',
          position: { ...basePosition, width: 6, height: 4 },
          chartType: 'LineChart',
          data: [
            ['Mes', 'Valor'],
            ['Enero', 100],
            ['Febrero', 120],
            ['Marzo', 150],
            ['Abril', 130],
            ['Mayo', 180],
            ['Junio', 200]
          ],
          options: {
            title: 'Nuevo Gráfico',
            legend: { position: 'bottom' },
            chartArea: { width: '85%', height: '70%' }
          }
        };
        break;
        
      case 'table':
        newElement = {
          id: elementId,
          type: 'table',
          title: 'Nueva Tabla',
          position: { ...basePosition, width: 8, height: 4 },
          data: [
            ['Nombre', 'Valor', 'Estado'],
            ['Elemento 1', '100', 'Activo'],
            ['Elemento 2', '200', 'Activo'],
            ['Elemento 3', '150', 'Inactivo']
          ],
          columns: [
            { title: 'Nombre', data: 0 },
            { title: 'Valor', data: 1 },
            { title: 'Estado', data: 2 }
          ]
        };
        break;
        
      case 'datatable':
        newElement = {
          id: elementId,
          type: 'datatable',
          title: 'Nueva DataTable',
          position: { ...basePosition, width: 8, height: 5 },
          data: [
            ['ID', 'Nombre', 'Departamento', 'Salario', 'Estado'],
            ['001', 'Juan Pérez', 'Ventas', '$45,000', 'Activo'],
            ['002', 'María García', 'Marketing', '$52,000', 'Activo'],
            ['003', 'Carlos López', 'IT', '$48,000', 'Activo'],
            ['004', 'Ana Martín', 'Ventas', '$43,000', 'Inactivo'],
            ['005', 'Luis Rodríguez', 'HR', '$46,000', 'Activo'],
            ['006', 'Elena Sánchez', 'IT', '$55,000', 'Activo'],
            ['007', 'Pedro González', 'Marketing', '$50,000', 'Activo'],
            ['008', 'Sofía López', 'Ventas', '$44,000', 'Activo'],
            ['009', 'Diego Torres', 'IT', '$49,000', 'Inactivo'],
            ['010', 'Carmen Ruiz', 'HR', '$47,000', 'Activo']
          ],
          columns: [
            { title: 'ID', data: 0, width: '10%' },
            { title: 'Nombre', data: 1, width: '25%' },
            { title: 'Departamento', data: 2, width: '20%' },
            { title: 'Salario', data: 3, width: '15%' },
            { title: 'Estado', data: 4, width: '15%' }
          ]
        };
        break;
        
      case 'metric':
        newElement = {
          id: elementId,
          type: 'metric',
          title: 'Nueva Métrica',
          position: { ...basePosition, width: 3, height: 2 },
          value: '1,234',
          unit: '',
          trend: '+12%',
          trendDirection: 'up',
          icon: 'fas fa-chart-line',
          color: '#3b82f6'
        };
        break;
        
      case 'text':
        newElement = {
          id: elementId,
          type: 'text',
          title: 'Nuevo Texto',
          position: { ...basePosition, width: 6, height: 3 },
          content: '<h3>Título del Contenido</h3><p>Escribe aquí tu contenido en formato HTML. Puedes usar <strong>negritas</strong>, <em>cursivas</em> y más.</p>'
        };
        break;
        
      case 'image':
        newElement = {
          id: elementId,
          type: 'image',
          title: 'Nueva Imagen',
          position: { ...basePosition, width: 4, height: 4 },
          src: 'https://via.placeholder.com/400x300?text=Nueva+Imagen',
          alt: 'Nueva Imagen'
        };
        break;
        
      case 'data':
        newElement = {
          id: elementId,
          type: 'data',
          title: 'Nuevo Bloque de Datos',
          position: { ...basePosition, width: 6, height: 4 },
          data: {
            'Dato 1': 'Valor 1',
            'Dato 2': 'Valor 2',
            'Dato 3': 'Valor 3',
            'Dato 4': 'Valor 4'
          }
        };
        break;
        
      default:
        debug.error(`❌ Tipo de elemento no soportado: ${type}`);
        this.showToast(`Tipo de elemento no soportado: ${type}`, 'error');
        return;
    }
    
    // Agregar elemento al array
    this.elements.push(newElement);
    
    // Renderizar y guardar
    this.renderAllElements();
    this.saveToLocalStorage();
    
    this.showToast(`Elemento "${newElement.title}" creado exitosamente`, 'success');
    debug.log(`✅ Elemento creado:`, newElement);
    
    // Scroll al nuevo elemento
    setTimeout(() => {
      const elementDiv = document.querySelector(`[data-element-id="${elementId}"]`);
      if (elementDiv) {
        elementDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        elementDiv.classList.add('highlighted');
        setTimeout(() => elementDiv.classList.remove('highlighted'), 2000);
      }
    }, 100);
  },
  
  // Función para manejar acciones del navbar
  handleNavbarAction(modalType) {
    debug.log(`📋 handleNavbarAction llamado con tipo: ${modalType}`);
    
    // Si es el modal de plantillas, usar la función existente
    if (modalType === 'templatesModal') {
      this.showTemplatesModal();
      return;
    }
    
    // Abrir el modal de configuración para crear el elemento
    const modalMap = {
      'chart': 'chartModal',
      'table': 'tableModal', 
      'datatable': 'dataTableModal',
      'metric': 'metricModal',
      'text': 'textModal',
      'image': 'imageModal'
    };
    
    const modalId = modalMap[modalType];
    if (modalId) {
      // Limpiar el formulario antes de abrirlo
      this.resetForm(modalId);
      
      // Cambiar título del modal para "Nuevo"
      const modalTitle = document.getElementById(modalId.replace('Modal', 'ModalTitle'));
      if (modalTitle) {
        modalTitle.textContent = modalTitle.textContent.replace(/Editar|Nuevo/, 'Nuevo');
      }
      
      // Mostrar el modal
      this.showModal(modalId);
      
      // Configurar el formulario para crear nuevo elemento
      this.setupNewElementForm(modalId, modalType);
      
    } else {
      this.showToast(`Tipo de elemento no reconocido: ${modalType}`, 'warning');
    }
  },
  
  // =============================================
  // FUNCIONES AUXILIARES PARA MODALES
  // =============================================
  
  // Limpiar formulario específico
  resetForm(modalId) {
    const formMap = {
      'chartModal': 'chartForm',
      'tableModal': 'tableForm',
      'dataTableModal': 'dataTableForm', 
      'metricModal': 'metricForm',
      'textModal': 'textForm',
      'imageModal': 'imageForm'
    };
    
    const formId = formMap[modalId];
    if (formId) {
      const form = document.getElementById(formId);
      if (form) {
        form.reset();
        // También limpiar los rangos (sliders)
        const rangeInputs = form.querySelectorAll('input[type="range"]');
        rangeInputs.forEach(input => {
          this.updateRangeDisplay(input);
        });
      }
    }
  },
  
  // Configurar formulario para nuevo elemento
  setupNewElementForm(modalId, elementType) {
    debug.log(`🔧 Configurando formulario para nuevo elemento: ${elementType}`);
    
    // Limpiar event listeners anteriores si existen
    this.setupFormEventListeners(modalId);
    
    // Configurar event listeners para rangos
    this.setupRangeListeners(modalId);
    
    // Configurar botones de cancelar/cerrar
    this.setupModalButtons(modalId);
  },
  
  // Configurar event listeners para rangos
  setupRangeListeners(modalId) {
    const formMap = {
      'chartModal': { formId: 'chartForm', ranges: ['chartWidth', 'chartHeight'] },
      'tableModal': { formId: 'tableForm', ranges: ['tableWidth', 'tableHeight'] },
      'dataTableModal': { formId: 'dataTableForm', ranges: ['dataTableWidth', 'dataTableHeight'] },
      'metricModal': { formId: 'metricForm', ranges: ['metricWidth', 'metricHeight'] },
      'textModal': { formId: 'textForm', ranges: ['textWidth', 'textHeight'] },
      'imageModal': { formId: 'imageForm', ranges: ['imageWidth', 'imageHeight'] }
    };
    
    const config = formMap[modalId];
    if (config) {
      const form = document.getElementById(config.formId);
      if (form) {
        config.ranges.forEach(rangeId => {
          const range = document.getElementById(rangeId);
          if (range) {
            // Remover listeners anteriores
            const newRange = range.cloneNode(true);
            range.parentNode.replaceChild(newRange, range);
            
            // Agregar nuevo listener
            newRange.addEventListener('input', (e) => {
              this.updateRangeDisplay(e.target);
            });
            
            // Inicializar display
            this.updateRangeDisplay(newRange);
          }
        });
      }
    }
  },
  
  // Configurar botones de cancelar/cerrar modal
  setupModalButtons(modalId) {
    // Botones cancelar y cerrar
    const cancelBtns = document.querySelectorAll(`[data-modal="${modalId}"], #cancelBtn, .btn-secondary`);
    cancelBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.hideModal(modalId);
      });
    });
  },
  
  // Actualizar display de controles de rango
  updateRangeDisplay(rangeInput) {
    const display = rangeInput.nextElementSibling;
    if (display && display.classList.contains('range-value')) {
      const value = rangeInput.value;
      let displayText = `${value} ${rangeInput.id.includes('Width') ? 'columnas' : 'filas'}`;
      display.textContent = displayText;
    }
  },

  // Configurar event listeners para formularios específicos
  setupFormEventListeners(modalId) {
    const formMap = {
      'chartModal': { formId: 'chartForm', handler: this.handleChartFormSubmit.bind(this) },
      'tableModal': { formId: 'tableForm', handler: this.handleTableFormSubmit.bind(this) },
      'dataTableModal': { formId: 'dataTableForm', handler: this.handleDataTableFormSubmit.bind(this) },
      'metricModal': { formId: 'metricForm', handler: this.handleMetricFormSubmit.bind(this) },
      'textModal': { formId: 'textForm', handler: this.handleTextFormSubmit.bind(this) },
      'imageModal': { formId: 'imageForm', handler: this.handleImageFormSubmit.bind(this) }
    };
    
    const config = formMap[modalId];
    if (config) {
      const form = document.getElementById(config.formId);
      if (form) {
        // Remover listeners anteriores para evitar duplicados
        const newForm = form.cloneNode(true);
        form.parentNode.replaceChild(newForm, form);
        
        // Agregar nuevo listener
        newForm.addEventListener('submit', (e) => {
          e.preventDefault();
          config.handler(e, modalId);
        });
      }
    }
  },
  
  // Encontrar primera posición vacía en el grid
  findFirstEmptyPosition(elementWidth, elementHeight) {
    const gridColumns = 12;
    const gridRows = 8;
    
    // Crear mapa del grid ocupado
    const grid = Array(gridRows).fill().map(() => Array(gridColumns).fill(0));
    
    // Marcar posiciones ocupadas por elementos existentes
    this.elements.forEach(element => {
      const pos = element.position;
      if (pos) {
        for (let y = pos.y; y < pos.y + pos.height && y < gridRows; y++) {
          for (let x = pos.x; x < pos.x + pos.width && x < gridColumns; x++) {
            if (y >= 0 && x >= 0) {
              grid[y][x] = 1;
            }
          }
        }
      }
    });
    
    // Buscar primera posición vacía
    for (let y = 0; y <= gridRows - elementHeight; y++) {
      for (let x = 0; x <= gridColumns - elementWidth; x++) {
        let canPlace = true;
        
        // Verificar si el área está libre
        for (let dy = 0; dy < elementHeight && canPlace; dy++) {
          for (let dx = 0; dx < elementWidth; dx++) {
            if (grid[y + dy][x + dx] === 1) {
              canPlace = false;
              break;
            }
          }
        }
        
        if (canPlace) {
          debug.log(`✅ Encontrada posición vacía: x=${x}, y=${y}, width=${elementWidth}, height=${elementHeight}`);
          return { x, y };
        }
      }
    }
    
    // Si no se encuentra espacio, usar posición por defecto
    debug.warn('⚠️ No se encontró posición vacía, usando posición por defecto');
    return { x: 0, y: 0 };
  },
  
  // =============================================
  // MANEJADORES DE FORMULARIOS
  // =============================================
  
  handleChartFormSubmit(e, modalId) {
    const formData = new FormData(e.target);
    const data = JSON.parse(formData.get('data') || '[]');
    
    const newElement = {
      id: `element_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type: 'chart',
      title: formData.get('title'),
      position: { ...this.findFirstEmptyPosition(
        parseInt(formData.get('width')), 
        parseInt(formData.get('height'))
      ), width: parseInt(formData.get('width')), height: parseInt(formData.get('height')) },
      chartType: formData.get('chartType'),
      data: data,
      options: JSON.parse(formData.get('config') || '{}')
    };
    
    this.elements.push(newElement);
    this.renderAllElements();
    this.saveToLocalStorage();
    this.hideModal(modalId);
    this.showToast(`Gráfico "${newElement.title}" creado exitosamente`, 'success');
    
    // Scroll al nuevo elemento
    setTimeout(() => {
      const elementDiv = document.querySelector(`[data-element-id="${newElement.id}"]`);
      if (elementDiv) {
        elementDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        elementDiv.classList.add('highlighted');
        setTimeout(() => elementDiv.classList.remove('highlighted'), 2000);
      }
    }, 100);
  },
  
  handleTableFormSubmit(e, modalId) {
    const formData = new FormData(e.target);
    const data = JSON.parse(formData.get('data') || '[]');
    
    const newElement = {
      id: `element_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type: 'table',
      title: formData.get('title'),
      position: { ...this.findFirstEmptyPosition(
        parseInt(formData.get('width')), 
        parseInt(formData.get('height'))
      ), width: parseInt(formData.get('width')), height: parseInt(formData.get('height')) },
      data: data,
      columns: this.generateTableColumns(data)
    };
    
    this.elements.push(newElement);
    this.renderAllElements();
    this.saveToLocalStorage();
    this.hideModal(modalId);
    this.showToast(`Tabla "${newElement.title}" creada exitosamente`, 'success');
    
    setTimeout(() => {
      const elementDiv = document.querySelector(`[data-element-id="${newElement.id}"]`);
      if (elementDiv) {
        elementDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        elementDiv.classList.add('highlighted');
        setTimeout(() => elementDiv.classList.remove('highlighted'), 2000);
      }
    }, 100);
  },
  
  handleDataTableFormSubmit(e, modalId) {
    const formData = new FormData(e.target);
    const data = JSON.parse(formData.get('data') || '[]');
    
    const newElement = {
      id: `element_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type: 'datatable',
      title: formData.get('title'),
      position: { ...this.findFirstEmptyPosition(
        parseInt(formData.get('width')), 
        parseInt(formData.get('height'))
      ), width: parseInt(formData.get('width')), height: parseInt(formData.get('height')) },
      data: data,
      tableName: formData.get('tableName'),
      columns: this.generateDataTableColumns(data)
    };
    
    this.elements.push(newElement);
    this.renderAllElements();
    this.saveToLocalStorage();
    this.hideModal(modalId);
    this.showToast(`DataTable "${newElement.title}" creada exitosamente`, 'success');
    
    setTimeout(() => {
      const elementDiv = document.querySelector(`[data-element-id="${newElement.id}"]`);
      if (elementDiv) {
        elementDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        elementDiv.classList.add('highlighted');
        setTimeout(() => elementDiv.classList.remove('highlighted'), 2000);
      }
    }, 100);
  },
  
  handleMetricFormSubmit(e, modalId) {
    const formData = new FormData(e.target);
    
    const newElement = {
      id: `element_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type: 'metric',
      title: formData.get('title'),
      position: { ...this.findFirstEmptyPosition(
        parseInt(formData.get('width')), 
        parseInt(formData.get('height'))
      ), width: parseInt(formData.get('width')), height: parseInt(formData.get('height')) },
      value: formData.get('value'),
      unit: formData.get('unit'),
      trend: '+0%',
      trendDirection: 'neutral',
      icon: formData.get('icon'),
      color: formData.get('color')
    };
    
    this.elements.push(newElement);
    this.renderAllElements();
    this.saveToLocalStorage();
    this.hideModal(modalId);
    this.showToast(`Métrica "${newElement.title}" creada exitosamente`, 'success');
    
    setTimeout(() => {
      const elementDiv = document.querySelector(`[data-element-id="${newElement.id}"]`);
      if (elementDiv) {
        elementDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        elementDiv.classList.add('highlighted');
        setTimeout(() => elementDiv.classList.remove('highlighted'), 2000);
      }
    }, 100);
  },
  
  handleTextFormSubmit(e, modalId) {
    const formData = new FormData(e.target);
    
    const newElement = {
      id: `element_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type: 'text',
      title: formData.get('title'),
      position: { ...this.findFirstEmptyPosition(
        parseInt(formData.get('width')), 
        parseInt(formData.get('height'))
      ), width: parseInt(formData.get('width')), height: parseInt(formData.get('height')) },
      content: formData.get('content'),
      textType: formData.get('type')
    };
    
    this.elements.push(newElement);
    this.renderAllElements();
    this.saveToLocalStorage();
    this.hideModal(modalId);
    this.showToast(`Texto "${newElement.title}" creado exitosamente`, 'success');
    
    setTimeout(() => {
      const elementDiv = document.querySelector(`[data-element-id="${newElement.id}"]`);
      if (elementDiv) {
        elementDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        elementDiv.classList.add('highlighted');
        setTimeout(() => elementDiv.classList.remove('highlighted'), 2000);
      }
    }, 100);
  },
  
  handleImageFormSubmit(e, modalId) {
    const formData = new FormData(e.target);
    
    const newElement = {
      id: `element_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type: 'image',
      title: formData.get('title'),
      position: { ...this.findFirstEmptyPosition(
        parseInt(formData.get('width')), 
        parseInt(formData.get('height'))
      ), width: parseInt(formData.get('width')), height: parseInt(formData.get('height')) },
      src: formData.get('url'),
      alt: formData.get('alt')
    };
    
    this.elements.push(newElement);
    this.renderAllElements();
    this.saveToLocalStorage();
    this.hideModal(modalId);
    this.showToast(`Imagen "${newElement.title}" creada exitosamente`, 'success');
    
    setTimeout(() => {
      const elementDiv = document.querySelector(`[data-element-id="${newElement.id}"]`);
      if (elementDiv) {
        elementDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        elementDiv.classList.add('highlighted');
        setTimeout(() => elementDiv.classList.remove('highlighted'), 2000);
      }
    }, 100);
  },
  
  // Generar columnas para tabla
  generateTableColumns(data) {
    if (data.length === 0) return [];
    return data[0].map((header, index) => ({
      title: String(header),
      data: index
    }));
  },
  
  // Generar columnas para DataTable
  generateDataTableColumns(data) {
    if (data.length === 0) return [];
    return data[0].map((header, index) => ({
      title: String(header),
      data: index,
      width: Math.floor(100 / data[0].length) + '%'
    }));
  },
  
  // =============================================
  // NOTIFICACIONES
  // =============================================
  
  showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) {
      debug.log(`Toast: ${message}`);
      return;
    }
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
      'success': 'fas fa-check-circle',
      'error': 'fas fa-exclamation-circle',
      'warning': 'fas fa-exclamation-triangle',
      'info': 'fas fa-info-circle'
    };
    
    toast.innerHTML = `
      <i class="${icons[type] || icons.info}"></i>
      <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 5000);
  },

  // =============================================
  // FUNCIONES DE DRAG & DROP Y REDIMENSIONAMIENTO
  // =============================================

  makeDraggable(element) {
    const header = element.querySelector('.element-header');
    if (!header) return;
    
    header.style.cursor = 'move';
    
    let isDragging = false;
    let startX, startY;
    let startGridPos = { x: 0, y: 0 };
    let currentElementId = null;
    
    header.addEventListener('mousedown', (e) => {
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      currentElementId = element.getAttribute('data-element-id');
      
      // Obtener posición inicial en grid
      startGridPos = this.getGridPosition(element);
      
      element.style.zIndex = '1000';
      
      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
      e.preventDefault();
    });
    
    const onMouseMove = (e) => {
      if (!isDragging) return;
      
      const deltaX = e.clientX - startX;
      const deltaY = e.clientY - startY;
      
      // Convertir deltas a posiciones de grid
      const dashboard = document.querySelector('.dashboard-grid');
      const dashboardRect = dashboard.getBoundingClientRect();
      const columnWidth = dashboardRect.width / 12;
      const rowHeight = 120; // Altura fija de fila en el grid
      
      const newX = Math.max(0, Math.round(startGridPos.x + deltaX / columnWidth));
      const newY = Math.max(0, Math.round(startGridPos.y + deltaY / rowHeight));
      
      // Validar que no se superponga con otros elementos
      if (!this.isPositionValid(newX, newY, startGridPos.width, startGridPos.height, currentElementId)) {
        return; // No permitir movimiento
      }
      
      // Aplicar nueva posición en grid
      element.style.gridColumn = `${newX + 1} / ${newX + 1 + startGridPos.width}`;
      element.style.gridRow = `${newY + 1} / ${newY + 1 + startGridPos.height}`;
    };
    
    const onMouseUp = () => {
      isDragging = false;
      element.style.zIndex = '';
      
      // Actualizar posición en el objeto de datos
      if (currentElementId) {
        const newGridPos = this.getGridPosition(element);
        const elementObj = this.elements.find(el => el.id === currentElementId);
        if (elementObj) {
          elementObj.position = newGridPos;
          this.saveToLocalStorage();
          debug.log(`Elemento ${currentElementId} movido a:`, newGridPos);
        }
      }
      
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };
  },

  makeResizable(element) {
    const resizeHandle = document.createElement('div');
    resizeHandle.className = 'resize-handle';
    resizeHandle.innerHTML = '<i class="fas fa-expand-alt"></i>';
    
    Object.assign(resizeHandle.style, {
      position: 'absolute',
      bottom: '4px',
      right: '4px',
      width: '16px',
      height: '16px',
      backgroundColor: 'var(--color-primary)',
      color: 'white',
      borderRadius: '2px',
      cursor: 'se-resize',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '8px',
      opacity: '0.7',
      transition: 'opacity 0.2s'
    });
    
    element.appendChild(resizeHandle);
    
    let isResizing = false;
    let startX, startY;
    let startGridPos = { x: 0, y: 0, width: 1, height: 1 };
    let currentElementId = null;
    
    resizeHandle.addEventListener('mousedown', (e) => {
      isResizing = true;
      startX = e.clientX;
      startY = e.clientY;
      currentElementId = element.getAttribute('data-element-id');
      
      // Obtener posición inicial en grid
      startGridPos = this.getGridPosition(element);
      
      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
      e.preventDefault();
    });
    
    const onMouseMove = (e) => {
      if (!isResizing) return;
      
      const deltaX = e.clientX - startX;
      const deltaY = e.clientY - startY;
      
      // Convertir deltas a tamaños de grid
      const dashboard = document.querySelector('.dashboard-grid');
      const dashboardRect = dashboard.getBoundingClientRect();
      const columnWidth = dashboardRect.width / 12;
      const rowHeight = 120;
      
      let newWidth = Math.max(1, Math.round(startGridPos.width + deltaX / columnWidth));
      let newHeight = Math.max(1, Math.round(startGridPos.height + deltaY / rowHeight));
      
      // Validar límites
      newWidth = Math.min(newWidth, 12 - startGridPos.x);
      newHeight = Math.max(1, newHeight);
      
      // Validar que no se superponga con otros elementos
      if (!this.isPositionValid(startGridPos.x, startGridPos.y, newWidth, newHeight, currentElementId)) {
        return; // No permitir redimensionamiento
      }
      
      // Aplicar nuevo tamaño en grid
      element.style.gridColumn = `${startGridPos.x + 1} / ${startGridPos.x + 1 + newWidth}`;
      element.style.gridRow = `${startGridPos.y + 1} / ${startGridPos.y + 1 + newHeight}`;
    };
    
    const onMouseUp = () => {
      isResizing = false;
      
      // Actualizar tamaño en el objeto de datos
      if (currentElementId) {
        const newGridPos = this.getGridPosition(element);
        const elementObj = this.elements.find(el => el.id === currentElementId);
        if (elementObj) {
          elementObj.position = newGridPos;
          this.saveToLocalStorage();
          debug.log(`Elemento ${currentElementId} redimensionado a:`, newGridPos);
        }
      }
      
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };
    
    resizeHandle.addEventListener('mouseenter', () => {
      resizeHandle.style.opacity = '1';
    });
    
    resizeHandle.addEventListener('mouseleave', () => {
      resizeHandle.style.opacity = '0.7';
    });
  },

  getGridPosition(element) {
    const gridColumn = element.style.gridColumn || element.getAttribute('data-grid-column');
    const gridRow = element.style.gridRow || element.getAttribute('data-grid-row');
    
    if (gridColumn && gridRow) {
      // Parsear "1 / 7" o "span 6" etc.
      const colMatch = gridColumn.match(/(\d+)\s*\/\s*(\d+)/);
      const rowMatch = gridRow.match(/(\d+)\s*\/\s*(\d+)/);
      
      if (colMatch && rowMatch) {
        const startCol = parseInt(colMatch[1]) - 1;
        const endCol = parseInt(colMatch[2]) - 1;
        const startRow = parseInt(rowMatch[1]) - 1;
        const endRow = parseInt(rowMatch[2]) - 1;
        
        return {
          x: startCol,
          y: startRow,
          width: endCol - startCol,
          height: endRow - startRow
        };
      }
    }
    
    // Fallback: usar atributos data
    return {
      x: parseInt(element.getAttribute('data-x') || '0'),
      y: parseInt(element.getAttribute('data-y') || '0'),
      width: parseInt(element.getAttribute('data-width') || '6'),
      height: parseInt(element.getAttribute('data-height') || '4')
    };
  },

  isPositionValid(x, y, width, height, excludeId = null) {
    const elements = document.querySelectorAll('.dashboard-element');
    
    for (let el of elements) {
      const elementId = el.getAttribute('data-element-id');
      if (elementId === excludeId) continue;
      
      const pos = this.getGridPosition(el);
      
      // Verificar superposición
      if (this.rectanglesOverlap(
        { x, y, width, height },
        { x: pos.x, y: pos.y, width: pos.width, height: pos.height }
      )) {
        return false;
      }
    }
    
    return true;
  },

  rectanglesOverlap(rect1, rect2) {
    return !(rect1.x + rect1.width <= rect2.x || 
             rect2.x + rect2.width <= rect1.x || 
             rect1.y + rect1.height <= rect2.y || 
             rect2.y + rect2.height <= rect1.y);
  },

  enableDragAndDrop() {
    debug.log('🔄 Habilitando drag & drop y redimensionamiento...');
    
    setTimeout(() => {
      const elements = document.querySelectorAll('.dashboard-element');
      elements.forEach(element => {
        this.makeDraggable(element);
        this.makeResizable(element);
      });
      debug.log(`✅ Drag & drop habilitado para ${elements.length} elementos`);
    }, 500);
  }
};

// =============================================
// SISTEMA DE REDIMENSIONAMIENTO RESPONSIVE
// =============================================

/**
 * Redimensiona todos los elementos cuando cambia el tamaño de la ventana
 */
function resizeAllElements() {
  debug.log('🔄 Redimensionando elementos para adaptación responsive...');
  
  // Redimensionar gráficos de Google Charts
  resizeGoogleCharts();
  
  // Redimensionar DataTables
  resizeDataTables();
  
  // Redimensionar otros elementos visuales
  resizeVisualElements();
}

/**
 * Redimensiona todos los gráficos de Google Charts
 */
function resizeGoogleCharts() {
  const chartElements = document.querySelectorAll('.dashboard-element[data-type="chart"]');
  
  chartElements.forEach(element => {
    const chartContainer = element.querySelector('.chart-container, .google-chart');
    const elementId = element.getAttribute('data-element-id');
    
    if (chartContainer && elementId) {
      try {
        // Obtener las dimensiones actuales del contenedor
        const containerWidth = chartContainer.clientWidth;
        const containerHeight = chartContainer.clientHeight;
        
        debug.log(`📊 Redimensionando gráfico ${elementId}: ${containerWidth}x${containerHeight}`);
        
        // Forzar el contenedor a usar el 100% de su espacio disponible
        chartContainer.style.width = '100%';
        chartContainer.style.height = '100%';
        
        // Redimensionar si Google Charts está disponible
        if (typeof google !== 'undefined' && google.visualization) {
          const chart = google.visualization.getChartFromElement(chartContainer);
          if (chart) {
            // Crear nuevas opciones con las dimensiones actuales y márgenes ajustados
            const chartAreaLeft = Math.max(30, containerWidth * 0.08);
            const chartAreaTop = Math.max(15, containerHeight * 0.05);
            const chartAreaWidth = containerWidth - chartAreaLeft - 15;
            const chartAreaHeight = containerHeight - chartAreaTop - 30;
            
            const newOptions = {
              width: containerWidth,
              height: containerHeight,
              fontSize: Math.max(10, Math.min(14, containerWidth * 0.02)),
              chartArea: {
                left: chartAreaLeft,
                top: chartAreaTop,
                right: 10,
                bottom: 20,
                width: Math.max(100, chartAreaWidth),
                height: Math.max(100, chartAreaHeight)
              },
              legend: {
                position: 'bottom',
                alignment: 'center',
                textStyle: {
                  fontSize: Math.max(8, Math.min(12, containerWidth * 0.015))
                }
              }
            };
            
            // Actualizar el gráfico
            chart.draw(chartContainer.dataset.data ? 
              google.visualization.arrayToDataTable(JSON.parse(chartContainer.dataset.data)) : 
              null, 
              newOptions
            );
          } else {
            debug.log(`⚠️ Gráfico ${elementId} no inicializado aún`);
          }
        } else {
          debug.log(`⚠️ Google Charts no disponible para ${elementId}`);
        }
      } catch (error) {
        debug.warn(`❌ Error redimensionando gráfico ${elementId}:`, error.message);
      }
    }
  });
}

/**
 * Redimensiona todas las DataTables
 */
function resizeDataTables() {
  const dataTableElements = document.querySelectorAll('.dashboard-element[data-type="datatable"]');
  
  dataTableElements.forEach(element => {
    const tableElement = element.querySelector('table.dataTable');
    const elementId = element.getAttribute('data-element-id');
    
    if (tableElement && elementId) {
      try {
        debug.log(`📋 Redimensionando DataTable ${elementId}`);
        
        // Verificar si DataTables está inicializada
        const dataTable = $(tableElement).DataTable();
        if (dataTable) {
          // Redimensionar columnas y redraw
          dataTable.columns.adjust();
          dataTable.draw();
        }
      } catch (error) {
        debug.warn(`❌ Error redimensionando DataTable ${elementId}:`, error.message);
      }
    }
  });
}

/**
 * Redimensiona otros elementos visuales (imágenes, texto, etc.)
 */
function resizeVisualElements() {
  // Redimensionar imágenes
  const imageElements = document.querySelectorAll('.dashboard-element[data-type="image"] img');
  imageElements.forEach(img => {
    const container = img.closest('.element-content');
    if (container) {
      img.style.maxWidth = '100%';
      img.style.maxHeight = '100%';
      img.style.objectFit = 'contain';
    }
  });
  
  // Ajustar métricas para mejor visualización
  const metricElements = document.querySelectorAll('.dashboard-element[data-type="metric"] .element-content');
  metricElements.forEach(content => {
    content.style.display = 'flex';
    content.style.flexDirection = 'column';
    content.style.justifyContent = 'center';
    content.style.alignItems = 'center';
    content.style.textAlign = 'center';
    content.style.padding = '10px';
  });
}

/**
 * Configura el sistema de redimensionamiento responsive
 */
function setupResponsiveResize() {
  let resizeTimeout;
  
  // Debounce para evitar demasiados eventos de resize
  const debouncedResize = () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      resizeAllElements();
    }, 250); // Esperar 250ms después del último resize
  };
  
  // Event listener para cambios de tamaño de ventana
  window.addEventListener('resize', debouncedResize);
  
  // Event listener para cambios de orientación (móvil)
  window.addEventListener('orientationchange', () => {
    setTimeout(() => {
      resizeAllElements();
    }, 500); // Esperar a que la orientación cambie completamente
  });
  
  // Observer para detectar cambios en el DOM (nuevos elementos)
  const observer = new MutationObserver((mutations) => {
    let shouldResize = false;
    
    mutations.forEach((mutation) => {
      // Solo redimensionar si se agregaron nuevos elementos del dashboard
      if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
        for (const node of mutation.addedNodes) {
          if (node.nodeType === 1 && node.classList.contains('dashboard-element')) {
            shouldResize = true;
            break;
          }
        }
      }
    });
    
    if (shouldResize) {
      setTimeout(() => {
        resizeAllElements();
      }, 100);
    }
  });
  
  // Observar el dashboard grid
  const dashboardGrid = document.getElementById('dashboardGrid');
  if (dashboardGrid) {
    observer.observe(dashboardGrid, {
      childList: true,
      subtree: true
    });
  }
  
  debug.log('📱 Sistema de redimensionamiento responsive configurado');
}

// =============================================
// INICIALIZACIÓN
// =============================================

// Auto-diagnóstico y corrección
document.addEventListener('DOMContentLoaded', () => {
  debug.log('🚀 DASHBOARD PLANTILLAS CORREGIDO - AUTOINICIANDO');
  
  // Configurar sistema de redimensionamiento responsive
  setupResponsiveResize();
  
  // Ejecutar diagnóstico
  setTimeout(() => {
    Dashboard.diagnosticarPlantillas();
  }, 500);
  
  // Inicializar dashboard
  Dashboard.init();
  
  // Redimensionar elementos después de la inicialización
  setTimeout(() => {
    resizeAllElements();
  }, 1000);
});

// Funciones globales para compatibilidad
window.Dashboard = Dashboard;