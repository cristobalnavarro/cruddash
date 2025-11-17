/**
 * Sistema de Debug Simplificado
 * Logging condicional sin dependencias externas
 */

class DebugConfig {
    constructor() {
        // Configuración directa en el código, sin archivos externos
        this.config = {
            debug: false, // Deshabilitado por defecto para aplicación limpia
            level: 'warn', // Solo warnings y errores por defecto
            consoleOutput: false
        };
        this.isLoaded = true;
    }

    /**
     * Función de logging condicional
     */
    log(message, level = 'info') {
        const debugEnabled = this.config.debug;
        const consoleOutput = this.config.consoleOutput;

        if (!debugEnabled || !consoleOutput) {
            return; // No hacer nada si debug está deshabilitado
        }

        // Niveles de logging
        const validLevels = ['error', 'warn', 'info', 'debug'];
        if (!validLevels.includes(level)) {
            level = 'info';
        }

        // Solo mostrar según el nivel configurado
        const levelPriority = { error: 4, warn: 3, info: 2, debug: 1 };
        const currentLevelPriority = levelPriority[level];
        const configLevelPriority = levelPriority[this.config.level] || 3;

        if (currentLevelPriority <= configLevelPriority) {
            switch (level) {
                case 'error':
                    console.error(message);
                    break;
                case 'warn':
                    console.warn(message);
                    break;
                case 'info':
                    console.info(message);
                    break;
                case 'debug':
                    console.log(message);
                    break;
                default:
                    console.log(message);
            }
        }
    }

    /**
     * Métodos de conveniencia para cada nivel
     */
    info(message) {
        this.log(message, 'info');
    }

    warn(message) {
        this.log(message, 'warn');
    }

    error(message) {
        this.log(message, 'error');
    }

    debug(message) {
        this.log(message, 'debug');
    }

    /**
     * Habilitar o deshabilitar el debug
     */
    setDebug(enabled) {
        this.config.debug = enabled;
        if (enabled) {
            this.config.consoleOutput = true;
            console.info('🐛 Debug habilitado - Los mensajes aparecerán en la consola');
        } else {
            console.info('🔒 Debug deshabilitado - Aplicación limpia');
        }
    }

    /**
     * Alternar estado del debug
     */
    toggleDebug() {
        const newState = !this.config.debug;
        this.setDebug(newState);
        return newState;
    }

    /**
     * Obtener configuración actual
     */
    getConfig() {
        return this.config;
    }
}

// Crear instancia global
window.debugConfig = new DebugConfig();

// Crear alias para compatibilidad con código existente
window.debug = window.debugConfig;
window.debugInfo = (...args) => window.debug.log(args.join(' '), 'info');
window.debugWarn = (...args) => window.debug.log(args.join(' '), 'warn');
window.debugError = (...args) => window.debug.log(args.join(' '), 'error');
window.debugDebug = (...args) => window.debug.log(args.join(' '), 'debug');

// Función de conveniencia
window.debugLog = (message, level = 'info') => {
    window.debug.log(message, level);
};

// Funciones para habilitar/deshabilitar desde consola
window.enableDebug = () => {
    window.debugConfig.setDebug(true);
};

window.disableDebug = () => {
    window.debugConfig.setDebug(false);
};

// Función para obtener el estado actual
window.getDebugStatus = () => {
    return window.debugConfig.getConfig();
};

// Log de inicio (solo si está habilitado)
window.debugConfig.info('Sistema de debug inicializado - Estado: deshabilitado');