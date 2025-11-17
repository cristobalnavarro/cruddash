/**
 * NAVBAR VERTICAL - JAVASCRIPT PRINCIPAL
 * Sistema CRUD completo para navbar vertical con enlaces a elementos del dashboard
 * Integración con dashboard existente y persistencia JSON
 */

// =============================================
// CONFIGURACIÓN GLOBAL Y VARIABLES
// =============================================

const NavbarManager = {
  // Estado del navbar
  isVisible: true,
  categories: [],
  currentEditCategoryId: null,
  currentEditNavItemId: null,
  dragNavItem: null,
  searchQuery: '',
  initialized: false,
  
  // Configuración
  defaultColors: [
    '#3b82f6', '#10b981', '#f59e0b', '#ef4444', 
    '#8b5cf6', '#06b6d4', '#84cc16', '#f97316'
  ],
  
  // Datos de ejemplo para el navbar
  defaultNavbar: {
    navbar: {
      isVisible: true,
      categories: [
        {
          id: 'cat-dashboard',
          name: 'Dashboard Principal',
          icon: 'fas fa-home',
          isExpanded: true,
          items: [
            {
              id: 'nav-metrics',
              name: 'Métricas de Ventas',
              description: 'KPIs principales y métricas clave',
              icon: 'fas fa-chart-line',
              type: 'dashboard-element',
              targetId: 'element-ventas',
              color: '#3B82F6'
            },
            {
              id: 'nav-analytics',
              name: 'Analytics',
              description: 'Métricas de usuarios y engagement',
              icon: 'fas fa-chart-bar',
              type: 'dashboard-element',
              targetId: 'element-analytics',
              color: '#10B981'
            },
            {
              id: 'nav-finance',
              name: 'Finanzas',
              description: 'Estados financieros y reportes',
              icon: 'fas fa-dollar-sign',
              type: 'dashboard-element',
              targetId: 'element-finance',
              color: '#F59E0B'
            }
          ]
        },
        {
          id: 'cat-tools',
          name: 'Herramientas',
          icon: 'fas fa-tools',
          isExpanded: true,
          items: [
            {
              id: 'nav-add-chart',
              name: 'Nuevo Gráfico',
              description: 'Añadir un nuevo gráfico al dashboard',
              icon: 'fas fa-plus',
              type: 'tool-action',
              action: 'addChart',
              color: '#10B981'
            },
            {
              id: 'nav-add-table',
              name: 'Nueva Tabla',
              description: 'Añadir una nueva tabla de datos',
              icon: 'fas fa-table',
              type: 'tool-action',
              action: 'addTable',
              color: '#3B82F6'
            },
            {
              id: 'nav-add-metric',
              name: 'Nueva Métrica',
              description: 'Añadir una nueva métrica KPI',
              icon: 'fas fa-calculator',
              type: 'tool-action',
              action: 'addMetric',
              color: '#F59E0B'
            },
            {
              id: 'nav-add-text',
              name: 'Nuevo Texto',
              description: 'Añadir un elemento de texto',
              icon: 'fas fa-font',
              type: 'tool-action',
              action: 'addText',
              color: '#8B5CF6'
            },
            {
              id: 'nav-add-image',
              name: 'Nueva Imagen',
              description: 'Añadir una imagen al dashboard',
              icon: 'fas fa-image',
              type: 'tool-action',
              action: 'addImage',
              color: '#EF4444'
            },
            {
              id: 'nav-add-data',
              name: 'Nuevos Datos',
              description: 'Añadir un bloque de datos',
              icon: 'fas fa-database',
              type: 'tool-action',
              action: 'addData',
              color: '#06B6D4'
            },
            {
              id: 'nav-add-datatable',
              name: 'Nueva DataTable',
              description: 'Añadir una tabla interactiva con datos',
              icon: 'fas fa-table',
              type: 'tool-action',
              action: 'addDatatable',
              color: '#8B5CF6'
            },
            {
              id: 'nav-add-monitor',
              name: 'Nuevo Monitor',
              description: 'Añadir un monitor en tiempo real',
              icon: 'fas fa-tv',
              type: 'tool-action',
              action: 'addMonitor',
              color: '#84CC16'
            },
            {
              id: 'nav-add-iframe',
              name: 'Nuevo iFrame',
              description: 'Añadir contenido externo',
              icon: 'fas fa-window-maximize',
              type: 'tool-action',
              action: 'addIframe',
              color: '#F97316'
            }
          ]
        },
        {
          id: 'cat-external',
          name: 'Enlaces Externos',
          icon: 'fas fa-external-link-alt',
          isExpanded: false,
          items: [
            {
              id: 'nav-google',
              name: 'Google Analytics',
              description: 'Panel de Google Analytics',
              icon: 'fas fa-external-link',
              type: 'external-link',
              url: 'https://analytics.google.com',
              color: '#10B981'
            },
            {
              id: 'nav-github',
              name: 'GitHub',
              description: 'Repositorios del proyecto',
              icon: 'fab fa-github',
              type: 'external-link',
              url: 'https://github.com',
              color: '#000000'
            }
          ]
        }
      ]
    }
  },
  
  // Métodos auxiliares
  generateId(prefix = 'nav') {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  },
  
  // Inicialización
  init() {
    debug.log('Iniciando Navbar Manager...');
    
    // NOTA: El tema ahora se maneja completamente en dashboard-plantillas-fixed.js
    // this.loadTheme();
    // this.initThemeToggle();
    
    // Crear botón flotante para nuevos elementos
    this.createFloatingActionButton();
    
    this.bindEvents();
    this.loadNavbar();
    this.renderNavbar();
    this.updateCategorySelect();
    this.showToast('Navbar inicializado', 'success');
    this.initialized = true;
  },

  createFloatingActionButton() {
    const fab = document.createElement('div');
    fab.id = 'navbarFab';
    fab.className = 'navbar-fab';
    fab.innerHTML = '<i class="fas fa-plus"></i>';
    fab.onclick = (e) => {
      e.stopPropagation();
      this.showContextMenu(e, 'navbar');
    };
    
    // Right-click en el navbar para menú contextual
    const navbarContainer = document.getElementById('navbarContainer');
    if (navbarContainer) {
      navbarContainer.oncontextmenu = (e) => {
        e.preventDefault();
        this.showContextMenu(e, 'navbar');
      };
    }
    
    document.body.appendChild(fab);
  },
  
  // =============================================
  // GESTIÓN DE EVENTOS
  // =============================================
  bindEvents() {
    // Toggle navbar
    const toggleBtn = document.getElementById('navbarToggleBtn');
    const toggle = document.getElementById('navbarToggle');
    const overlay = document.getElementById('navbarOverlay');
    
    if (toggleBtn) toggleBtn.addEventListener('click', () => this.toggleNavbar());
    if (toggle) toggle.addEventListener('click', () => this.hideNavbar());
    if (overlay) overlay.addEventListener('click', () => this.hideNavbar());
    
    // Búsqueda
    const searchInput = document.getElementById('navbarSearch');
    if (searchInput) searchInput.addEventListener('input', (e) => this.handleSearch(e));
    
    // Formularios
    const categoryForm = document.getElementById('categoryForm');
    const navItemForm = document.getElementById('navItemForm');
    if (categoryForm) categoryForm.addEventListener('submit', (e) => this.handleCategorySubmit(e));
    if (navItemForm) navItemForm.addEventListener('submit', (e) => this.handleNavItemSubmit(e));
    
    // Tipo de elemento (mostrar/ocultar campos)
    const navItemType = document.getElementById('navItemType');
    if (navItemType) navItemType.addEventListener('change', (e) => this.toggleNavItemFields(e));
    
    // Cerrar modales
    document.querySelectorAll('.modal-close, [data-modal]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const modalId = btn.getAttribute('data-modal');
        if (modalId) {
          this.hideModal(modalId);
        }
      });
    });
    
    // Teclado
    document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    
    // Atajos
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.key === 'n') {
        e.preventDefault();
        this.toggleNavbar();
      }
    });

    // Botones de acción del navbar
    const addCategoryBtn = document.getElementById('addCategoryBtn');
    const addNavItemBtn = document.getElementById('addNavItemBtn');
    const navbarExportBtn = document.getElementById('navbarExportBtn');
    const themeToggle = document.getElementById('themeToggle');
    
    if (addCategoryBtn) addCategoryBtn.addEventListener('click', () => this.showCategoryModal());
    if (addNavItemBtn) addNavItemBtn.addEventListener('click', () => this.showNavItemModal());
    if (navbarExportBtn) navbarExportBtn.addEventListener('click', () => this.exportNavbar());
    // NOTA: El theme toggle ahora se maneja en dashboard-plantillas-fixed.js
    // if (themeToggle) {
    //   themeToggle.addEventListener('click', () => this.toggleTheme());
    //   this.updateThemeIcon();
    // }
  },
  
  // =============================================
  // GESTIÓN DEL NAVBAR (TOGGLE, VISIBILIDAD)
  // =============================================
  
  toggleNavbar() {
    const navbar = document.getElementById('navbarVertical');
    const overlay = document.getElementById('navbarOverlay');
    const isVisible = !navbar.classList.contains('hidden');
    
    if (isVisible) {
      this.hideNavbar();
    } else {
      this.showNavbar();
    }
  },
  
  showNavbar() {
    const navbar = document.getElementById('navbarVertical');
    const overlay = document.getElementById('navbarOverlay');
    
    navbar.classList.remove('hidden');
    
    if (window.innerWidth <= 1024) {
      overlay.classList.add('show');
    }
    
    this.isVisible = true;
    this.saveToLocalStorage();
    this.updateToggleButton();
  },
  
  hideNavbar() {
    const navbar = document.getElementById('navbarVertical');
    const overlay = document.getElementById('navbarOverlay');
    
    navbar.classList.add('hidden');
    overlay.classList.remove('show');
    
    this.isVisible = false;
    this.saveToLocalStorage();
    this.updateToggleButton();
  },
  
  updateToggleButton() {
    const btn = document.getElementById('navbarToggle');
    const icon = btn.querySelector('i');
    
    if (this.isVisible) {
      icon.className = 'fas fa-bars';
      btn.title = 'Mostrar/Ocultar navbar';
    } else {
      icon.className = 'fas fa-bars';
    }
  },
  
  // =============================================
  // BÚSQUEDA Y FILTROS
  // =============================================
  
  handleSearch(e) {
    this.searchQuery = e.target.value.toLowerCase();
    this.renderNavbar();
  },
  
  filterNavItems(items) {
    if (!this.searchQuery) return items;
    
    return items.filter(item => 
      item.name.toLowerCase().includes(this.searchQuery) ||
      (item.description && item.description.toLowerCase().includes(this.searchQuery))
    );
  },
  
  // =============================================
  // RENDERIZADO DEL NAVBAR
  // =============================================
  
  renderNavbar() {
    const container = document.getElementById('navbarCategories');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (this.categories.length === 0) {
      container.innerHTML = '<p style="color: var(--color-text-secondary); text-align: center; padding: 1rem;">No hay categorías</p>';
      return;
    }
    
    this.categories.forEach(category => {
      const categoryDiv = this.createCategoryElement(category);
      container.appendChild(categoryDiv);
    });
  },
  
  createCategoryElement(category) {
    const categoryDiv = document.createElement('div');
    categoryDiv.className = `navbar-category ${category.isExpanded ? 'expanded' : ''}`;
    categoryDiv.setAttribute('data-category-id', category.id);
    
    const filteredItems = this.filterNavItems(category.items);
    
    categoryDiv.innerHTML = `
      <div class="navbar-category-header" onclick="NavbarManager.toggleCategory('${category.id}')" oncontextmenu="NavbarManager.showContextMenu(event, 'category', '${category.id}')">
        <div class="navbar-category-title">
          <i class="${category.icon}"></i>
          <span>${category.name}</span>
          <span class="navbar-category-count">(${filteredItems.length})</span>
        </div>
        <button class="navbar-category-toggle" title="Expandir/Contraer">
          <i class="fas fa-chevron-right"></i>
        </button>
      </div>
      <div class="navbar-category-items">
        ${filteredItems.length === 0 ? 
          '<div style="padding: 1rem; color: var(--color-text-tertiary); font-style: italic;">No hay elementos</div>' :
          filteredItems.map(item => this.createNavItemElement(item)).join('')
        }
      </div>
    `;
    
    // Configurar drag & drop
    this.setupNavItemDragAndDrop(categoryDiv, category.id);
    
    return categoryDiv;
  },
  
  createNavItemElement(item) {
    const isActive = this.isNavItemActive(item);
    
    return `
      <div class="navbar-item ${isActive ? 'active' : ''}" 
           data-nav-item-id="${item.id}"
           data-category-id="${this.getCategoryIdByItem(item.id)}"
           onclick="NavbarManager.handleNavItemClick('${item.id}')"
           draggable="true">
        <div class="navbar-item-icon" style="background-color: ${item.color}33; color: ${item.color};">
          <i class="${item.icon}"></i>
        </div>
        <div class="navbar-item-content">
          <div class="navbar-item-name">${item.name}</div>
          ${item.description ? `<div class="navbar-item-description">${item.description}</div>` : ''}
        </div>
        <div class="navbar-item-actions">
          <div class="btn-icon-xs" onclick="event.stopPropagation(); NavbarManager.editNavItem('${item.id}')" title="Editar">
            <i class="fas fa-edit"></i>
          </div>
          <div class="btn-icon-xs" onclick="event.stopPropagation(); NavbarManager.deleteNavItem('${item.id}')" title="Eliminar">
            <i class="fas fa-trash"></i>
          </div>
        </div>
      </div>
    `;
  },
  
  // =============================================
  // INTERACCIÓN CON ELEMENTOS DEL DASHBOARD
  // =============================================
  
  handleNavItemClick(itemId) {
    const item = this.getNavItem(itemId);
    if (!item) return;
    
    if (item.type === 'dashboard-element') {
      this.scrollToDashboardElement(item.targetId);
    } else if (item.type === 'external-link') {
      window.open(item.url, '_blank');
    } else if (item.type === 'tool-action') {
      this.executeToolAction(item.action);
    }
    
    this.setActiveNavItem(itemId);
  },
  
  executeToolAction(action) {
    // Función para ejecutar acciones de herramientas
    if (typeof Dashboard !== 'undefined' && Dashboard.handleNavbarAction) {
      switch (action) {
        case 'addChart':
          Dashboard.handleNavbarAction('chart');
          break;
        case 'addTable':
          Dashboard.handleNavbarAction('table');
          break;
        case 'addMetric':
          Dashboard.handleNavbarAction('metric');
          break;
        case 'addText':
          Dashboard.handleNavbarAction('text');
          break;
        case 'addImage':
          Dashboard.handleNavbarAction('image');
          break;
        case 'addData':
          Dashboard.handleNavbarAction('data');
          break;
        case 'addDatatable':
          Dashboard.handleNavbarAction('datatable');
          break;
        case 'addMonitor':
          Dashboard.handleNavbarAction('monitor');
          break;
        case 'addIframe':
          Dashboard.handleNavbarAction('iframe');
          break;
        default:
          debug.warn('Acción de herramienta no reconocida:', action);
      }
    } else {
      this.showToast('Dashboard no disponible para ejecutar la acción', 'error');
    }
  },
  
  scrollToDashboardElement(targetId) {
    const element = document.querySelector(`[data-element-id="${targetId}"]`);
    if (element) {
      // Scroll suave al elemento
      element.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center' 
      });
      
      // Highlight effect
      this.highlightElement(element);
    } else {
      this.showToast('Elemento no encontrado en el dashboard', 'warning');
    }
  },
  
  highlightElement(element) {
    element.classList.add('highlighted');
    setTimeout(() => {
      element.classList.remove('highlighted');
    }, 2000);
  },
  
  isNavItemActive(item) {
    // Lógica para determinar si el elemento está activo
    // Por simplicidad, marcar como activo si el elemento existe en el dashboard
    if (item.type === 'dashboard-element') {
      return document.querySelector(`[data-element-id="${item.targetId}"]`) !== null;
    }
    return false;
  },
  
  setActiveNavItem(itemId) {
    // Remover clase active de todos los elementos
    document.querySelectorAll('.navbar-item').forEach(item => {
      item.classList.remove('active');
    });
    
    // Añadir clase active al elemento seleccionado
    const element = document.querySelector(`[data-nav-item-id="${itemId}"]`);
    if (element) {
      element.classList.add('active');
    }
  },
  
  // =============================================
  // CRUD - CATEGORÍAS
  // =============================================
  
  showCategoryModal(categoryId = null) {
    const modal = document.getElementById('categoryModal');
    const title = document.getElementById('categoryModalTitle');
    const form = document.getElementById('categoryForm');
    
    this.currentEditCategoryId = categoryId;
    
    if (categoryId) {
      const category = this.getCategory(categoryId);
      if (category) {
        title.textContent = 'Editar Categoría';
        document.getElementById('categoryName').value = category.name;
        document.getElementById('categoryIcon').value = category.icon;
        document.getElementById('categoryExpanded').checked = category.isExpanded;
      }
    } else {
      title.textContent = 'Nueva Categoría';
      form.reset();
      document.getElementById('categoryIcon').value = 'fas fa-folder';
      document.getElementById('categoryExpanded').checked = true;
    }
    
    modal.classList.add('show');
  },
  
  handleCategorySubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const categoryData = {
      name: formData.get('name'),
      icon: formData.get('icon'),
      isExpanded: formData.get('isExpanded') === 'on',
      items: []
    };
    
    if (this.currentEditCategoryId) {
      this.updateCategory(this.currentEditCategoryId, categoryData);
    } else {
      categoryData.id = this.generateId('cat');
      this.createCategory(categoryData);
    }
    
    this.hideModal('categoryModal');
  },
  
  createCategory(categoryData) {
    this.categories.push(categoryData);
    this.renderNavbar();
    this.updateCategorySelect();
    this.saveToLocalStorage();
    this.showToast('Categoría creada exitosamente', 'success');
  },
  
  updateCategory(categoryId, updates) {
    const index = this.categories.findIndex(cat => cat.id === categoryId);
    if (index !== -1) {
      this.categories[index] = { ...this.categories[index], ...updates };
      this.renderNavbar();
      this.updateCategorySelect();
      this.saveToLocalStorage();
      this.showToast('Categoría actualizada exitosamente', 'success');
    }
  },
  
  deleteCategory(categoryId) {
    const category = this.getCategory(categoryId);
    if (!category) return;
    
    if (confirm(`¿Estás seguro de que deseas eliminar la categoría "${category.name}"? Se eliminarán ${category.items.length} elementos.`)) {
      this.categories = this.categories.filter(cat => cat.id !== categoryId);
      this.renderNavbar();
      this.updateCategorySelect();
      this.saveToLocalStorage();
      this.showToast('Categoría eliminada', 'success');
    }
  },
  
  toggleCategory(categoryId) {
    const category = this.getCategory(categoryId);
    if (category) {
      category.isExpanded = !category.isExpanded;
      this.renderNavbar();
      this.saveToLocalStorage();
    }
  },
  
  getCategory(categoryId) {
    return this.categories.find(cat => cat.id === categoryId);
  },
  
  // =============================================
  // CRUD - ELEMENTOS DE NAVEGACIÓN
  // =============================================
  
  showNavItemModal(navItemId = null, categoryId = null) {
    const modal = document.getElementById('navItemModal');
    const title = document.getElementById('navItemModalTitle');
    const form = document.getElementById('navItemForm');
    
    this.currentEditNavItemId = navItemId;
    
    if (navItemId) {
      const navItem = this.getNavItem(navItemId);
      if (navItem) {
        title.textContent = 'Editar Elemento de Navegación';
        document.getElementById('navItemName').value = navItem.name;
        document.getElementById('navItemDescription').value = navItem.description || '';
        document.getElementById('navItemCategory').value = this.getCategoryIdByItem(navItemId);
        document.getElementById('navItemIcon').value = navItem.icon;
        document.getElementById('navItemType').value = navItem.type;
        document.getElementById('navItemColor').value = navItem.color;
        
        if (navItem.type === 'dashboard-element') {
          document.getElementById('navItemTargetId').value = navItem.targetId || '';
        } else {
          document.getElementById('navItemUrl').value = navItem.url || '';
        }
        
        this.toggleNavItemFields({ target: { value: navItem.type } });
      }
    } else {
      title.textContent = 'Nuevo Elemento de Navegación';
      form.reset();
      document.getElementById('navItemType').value = 'dashboard-element';
      document.getElementById('navItemColor').value = this.defaultColors[0];
      
      // Pre-seleccionar categoría si se proporciona
      if (categoryId) {
        document.getElementById('navItemCategory').value = categoryId;
      }
      
      this.toggleNavItemFields({ target: { value: 'dashboard-element' } });
    }
    
    modal.classList.add('show');
  },
  
  handleNavItemSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const navItemData = {
      name: formData.get('name'),
      description: formData.get('description'),
      categoryId: formData.get('categoryId'),
      icon: formData.get('icon'),
      type: formData.get('type'),
      color: formData.get('color')
    };
    
    if (navItemData.type === 'dashboard-element') {
      navItemData.targetId = formData.get('targetId');
    } else {
      navItemData.url = formData.get('url');
    }
    
    if (this.currentEditNavItemId) {
      this.updateNavItem(this.currentEditNavItemId, navItemData);
    } else {
      navItemData.id = this.generateId('nav');
      this.createNavItem(navItemData);
    }
    
    this.hideModal('navItemModal');
  },
  
  createNavItem(navItemData) {
    const category = this.getCategory(navItemData.categoryId);
    if (!category) {
      this.showToast('Categoría no encontrada', 'error');
      return;
    }
    
    category.items.push(navItemData);
    this.renderNavbar();
    this.saveToLocalStorage();
    this.showToast('Elemento de navegación creado', 'success');
  },
  
  updateNavItem(navItemId, updates) {
    const categoryId = this.getCategoryIdByItem(navItemId);
    const category = this.getCategory(categoryId);
    
    if (!category) return;
    
    const itemIndex = category.items.findIndex(item => item.id === navItemId);
    if (itemIndex !== -1) {
      // Si se cambió de categoría, mover el elemento
      if (updates.categoryId && updates.categoryId !== categoryId) {
        const item = category.items.splice(itemIndex, 1)[0];
        const newCategory = this.getCategory(updates.categoryId);
        if (newCategory) {
          delete updates.categoryId;
          newCategory.items.push({ ...item, ...updates });
        }
      } else {
        delete updates.categoryId;
        category.items[itemIndex] = { ...category.items[itemIndex], ...updates };
      }
      
      this.renderNavbar();
      this.saveToLocalStorage();
      this.showToast('Elemento de navegación actualizado', 'success');
    }
  },
  
  deleteNavItem(navItemId) {
    const navItem = this.getNavItem(navItemId);
    if (!navItem) return;
    
    if (confirm(`¿Estás seguro de que deseas eliminar "${navItem.name}"?`)) {
      const categoryId = this.getCategoryIdByItem(navItemId);
      const category = this.getCategory(categoryId);
      
      if (category) {
        category.items = category.items.filter(item => item.id !== navItemId);
        this.renderNavbar();
        this.saveToLocalStorage();
        this.showToast('Elemento de navegación eliminado', 'success');
      }
    }
  },
  
  editNavItem(navItemId) {
    this.showNavItemModal(navItemId);
  },
  
  editCategory(categoryId) {
    this.showCategoryModal(categoryId);
  },
  
  deleteCategory(categoryId) {
    const category = this.getCategory(categoryId);
    if (!category) return;
    
    const itemCount = category.items.length;
    const message = itemCount > 0 
      ? `¿Estás seguro de que deseas eliminar la categoría "${category.name}" y todos sus ${itemCount} elementos?`
      : `¿Estás seguro de que deseas eliminar la categoría "${category.name}"?`;
    
    if (confirm(message)) {
      this.categories = this.categories.filter(cat => cat.id !== categoryId);
      this.renderNavbar();
      this.updateCategorySelect();
      this.saveToLocalStorage();
      this.showToast('Categoría eliminada', 'success');
    }
  },
  
  getNavItem(navItemId) {
    for (const category of this.categories) {
      const item = category.items.find(item => item.id === navItemId);
      if (item) return item;
    }
    return null;
  },
  
  getCategoryIdByItem(navItemId) {
    for (const category of this.categories) {
      if (category.items.some(item => item.id === navItemId)) {
        return category.id;
      }
    }
    return null;
  },
  
  // =============================================
  // DRAG & DROP
  // =============================================
  
  setupNavItemDragAndDrop(categoryDiv, categoryId) {
    const navItems = categoryDiv.querySelectorAll('.navbar-item');
    
    navItems.forEach(item => {
      item.addEventListener('dragstart', (e) => {
        this.dragNavItem = {
          itemId: item.getAttribute('data-nav-item-id'),
          categoryId: categoryId
        };
        e.dataTransfer.effectAllowed = 'move';
      });
      
      item.addEventListener('dragover', (e) => {
        e.preventDefault();
        item.style.backgroundColor = 'var(--color-bg-tertiary)';
      });
      
      item.addEventListener('dragleave', (e) => {
        item.style.backgroundColor = '';
      });
      
      item.addEventListener('drop', (e) => {
        e.preventDefault();
        item.style.backgroundColor = '';
        
        if (this.dragNavItem) {
          this.moveNavItem(this.dragNavItem.itemId, categoryId);
          this.dragNavItem = null;
        }
      });
    });
  },
  
  moveNavItem(itemId, targetCategoryId) {
    const sourceCategoryId = this.getCategoryIdByItem(itemId);
    const sourceCategory = this.getCategory(sourceCategoryId);
    const targetCategory = this.getCategory(targetCategoryId);
    
    if (!sourceCategory || !targetCategory) return;
    
    const itemIndex = sourceCategory.items.findIndex(item => item.id === itemId);
    if (itemIndex === -1) return;
    
    const item = sourceCategory.items.splice(itemIndex, 1)[0];
    targetCategory.items.push(item);
    
    this.renderNavbar();
    this.saveToLocalStorage();
    this.showToast('Elemento movido', 'success');
  },
  
  // =============================================
  // FORMULARIOS Y MODALES
  // =============================================
  
  toggleNavItemFields(e) {
    const type = e.target.value;
    const dashboardGroup = document.getElementById('dashboardElementGroup');
    const externalGroup = document.getElementById('externalLinkGroup');
    
    if (type === 'dashboard-element') {
      dashboardGroup.style.display = 'block';
      externalGroup.style.display = 'none';
    } else {
      dashboardGroup.style.display = 'none';
      externalGroup.style.display = 'block';
    }
  },
  
  showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('show');
    }
  },
  
  hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('show');
      this.currentEditCategoryId = null;
      this.currentEditNavItemId = null;
    }
  },
  
  updateCategorySelect() {
    const select = document.getElementById('navItemCategory');
    if (!select) return;
    
    select.innerHTML = this.categories.map(category => 
      `<option value="${category.id}">${category.name}</option>`
    ).join('');
  },
  
  // =============================================
  // PERSISTENCIA
  // =============================================
  
  saveToLocalStorage() {
    try {
      const navbarData = {
        isVisible: this.isVisible,
        categories: this.categories,
        timestamp: new Date().toISOString()
      };
      localStorage.setItem('dashboard-navbar', JSON.stringify(navbarData));
    } catch (error) {
      debug.error('Error guardando navbar:', error);
    }
  },
  
  loadFromLocalStorage() {
    try {
      const data = localStorage.getItem('dashboard-navbar');
      if (data) {
        const navbarData = JSON.parse(data);
        this.isVisible = navbarData.isVisible !== false;
        this.categories = navbarData.categories || [];
        return true;
      }
    } catch (error) {
      debug.error('Error cargando navbar:', error);
    }
    return false;
  },

  // =============================================
  // GESTIÓN DE TEMA
  // =============================================
  
  // NOTA: Funciones de tema comentadas - Ahora manejadas por dashboard-plantillas-fixed.js
  // initThemeToggle() {
  //   const themeToggle = document.getElementById('themeToggle');
  //   if (!themeToggle) {
  //     const button = document.createElement('div');
  //     button.id = 'themeToggle';
  //     button.className = 'theme-toggle';
  //     button.innerHTML = '<i class="fas fa-moon"></i>';
  //     button.onclick = () => this.toggleTheme();
  //     document.body.appendChild(button);
  //   }
  //   
  //   this.updateThemeIcon();
  // },
  // 
  // toggleTheme() {
  //   const body = document.body;
  //   const isDark = body.classList.contains('theme-dark');
  //   
  //   if (isDark) {
  //     body.classList.remove('theme-dark');
  //     localStorage.setItem('dashboard-theme', 'light');
  //   } else {
  //     body.classList.add('theme-dark');
  //     localStorage.setItem('dashboard-theme', 'dark');
  //   }
  //   
  //   this.updateThemeIcon();
  // },
  // 
  // updateThemeIcon() {
  //   const themeToggle = document.getElementById('themeToggle');
  //   if (themeToggle) {
  //     const isDark = document.body.classList.contains('theme-dark');
  //     const icon = themeToggle.querySelector('i');
  //     icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
  //   }
  // },
  // 
  // loadTheme() {
  //   const savedTheme = localStorage.getItem('dashboard-theme') || 'light';
  //   if (savedTheme === 'dark') {
  //     document.body.classList.add('theme-dark');
  //   }
  //   this.updateThemeIcon();
  // },
  
  loadNavbar() {
    if (this.loadFromLocalStorage()) {
      this.renderNavbar();
      this.updateCategorySelect();
      this.updateToggleButton();
    } else {
      // Cargar datos por defecto
      this.categories = this.defaultNavbar.navbar.categories;
      this.isVisible = this.defaultNavbar.navbar.isVisible;
      this.renderNavbar();
      this.updateCategorySelect();
      this.updateToggleButton();
      this.saveToLocalStorage();
    }
  },
  
  // =============================================
  // IMPORTAR/EXPORTAR
  // =============================================
  
  exportNavbar() {
    try {
      const navbarData = {
        navbar: {
          isVisible: this.isVisible,
          categories: this.categories
        },
        exportDate: new Date().toISOString(),
        version: '1.0'
      };
      
      const dataStr = JSON.stringify(navbarData, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = `navbar_${new Date().toISOString().split('T')[0]}.json`;
      link.click();
      
      URL.revokeObjectURL(url);
      this.showToast('Navbar exportado exitosamente', 'success');
    } catch (error) {
      debug.error('Error exportando navbar:', error);
      this.showToast('Error al exportar el navbar', 'error');
    }
  },
  
  importNavbar(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const navbarData = JSON.parse(e.target.result);
        
        if (navbarData.navbar && navbarData.navbar.categories) {
          this.isVisible = navbarData.navbar.isVisible !== false;
          this.categories = navbarData.navbar.categories;
          
          this.renderNavbar();
          this.updateCategorySelect();
          this.updateToggleButton();
          this.saveToLocalStorage();
          
          this.showToast('Navbar importado exitosamente', 'success');
        } else {
          throw new Error('Formato de archivo inválido');
        }
      } catch (error) {
        debug.error('Error importando navbar:', error);
        this.showToast('Error al importar el navbar. Verifica que el archivo sea válido.', 'error');
      }
    };
    
    reader.readAsText(file);
    event.target.value = '';
  },
  
  // =============================================
  // UTILIDADES
  // =============================================
  
  handleKeyboard(e) {
    // Escape para cerrar modales
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal.show').forEach(modal => {
        this.hideModal(modal.id);
      });
    }
  },
  
  showToast(message, type = 'info') {
    if (typeof Dashboard !== 'undefined' && Dashboard.showToast) {
      Dashboard.showToast(message, type);
    } else {
      debug.log(`[${type.toUpperCase()}] ${message}`);
    }
  }
};

// =============================================
// INICIALIZACIÓN
// =============================================

// Cargar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  // Función para intentar inicializar el navbar
  const initNavbar = () => {
    try {
      // Verificar que Dashboard esté disponible
      if (typeof window.Dashboard !== 'undefined') {
        NavbarManager.init();
        debug.log('Navbar inicializado correctamente');
      } else {
        throw new Error('Dashboard no definido');
      }
    } catch (error) {
      debug.warn('Error al inicializar navbar:', error.message);
      // Reintentar después de un delay
      setTimeout(initNavbar, 200);
    }
  };

  // Inicialización simplificada con solo un intento
  const initializeNavbarIfReady = () => {
    if (typeof Dashboard !== 'undefined' && !NavbarManager.initialized) {
      try {
        NavbarManager.init();
        debug.log('Navbar inicializado correctamente');
        return true;
      } catch (error) {
        debug.error('Error al inicializar navbar:', error);
        return false;
      }
    }
    return Dashboard !== 'undefined';
  };

  // Intentar inicializar inmediatamente
  if (!initializeNavbarIfReady()) {
    // Si Dashboard no está listo, intentar una sola vez después de un delay
    setTimeout(() => {
      initializeNavbarIfReady();
    }, 100);
  }
});

// =============================================
// SINCRONIZACIÓN CON DASHBOARD
// =============================================

// Escuchar cambios en el dashboard para actualizar estados activos
document.addEventListener('dashboard:elementAdded', (e) => {
  NavbarManager.renderNavbar();
});

document.addEventListener('dashboard:elementDeleted', (e) => {
  NavbarManager.renderNavbar();
});

// =============================================
// INTEGRACIÓN CON ELEMENTOS DEL DASHBOARD
// =============================================

// Función para sincronizar elementos del dashboard con el navbar
window.syncNavbarWithDashboard = function() {
  NavbarManager.renderNavbar();
  NavbarManager.showToast('Navbar sincronizado con el dashboard', 'success');
};

// Función para añadir elemento al navbar desde el dashboard
window.addElementToNavbar = function(elementId, elementName, categoryName = 'Dashboard Principal') {
  // Buscar o crear categoría
  let category = NavbarManager.categories.find(cat => cat.name === categoryName);
  if (!category) {
    category = {
      id: NavbarManager.generateId('cat'),
      name: categoryName,
      icon: 'fas fa-home',
      isExpanded: true,
      items: []
    };
    NavbarManager.categories.push(category);
  }
  
  // Añadir elemento
  const navItem = {
    id: NavbarManager.generateId('nav'),
    name: elementName,
    description: `Enlace al elemento: ${elementName}`,
    icon: 'fas fa-chart-line',
    type: 'dashboard-element',
    targetId: elementId,
    color: NavbarManager.defaultColors[0]
  };
  
  category.items.push(navItem);
  NavbarManager.renderNavbar();
  NavbarManager.saveToLocalStorage();
  NavbarManager.showToast('Elemento añadido al navbar', 'success');
};