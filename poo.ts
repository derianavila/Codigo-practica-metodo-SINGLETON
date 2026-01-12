// ---------------------------------------------
// PATRÓN DE DISEÑO: SINGLETON
// Lenguaje: TypeScript
// Autor: Derian Aníbal Avila Rodríguez
// ---------------------------------------------

// Clase que implementa el patrón Singleton
class RegistroCentral {
    
    // Atributo estático que almacenará la única instancia de la clase
    private static instance: RegistroCentral;

    // Mapa de configuraciones globales de la aplicación
    private configuraciones: Map<string, string>;

    // Constructor privado: impide crear instancias con "new"
    private constructor() {
        this.configuraciones = new Map();
    }

    // Método estático que controla la creación de la única instancia
    public static getInstance(): RegistroCentral {
        if (!RegistroCentral.instance) {
            console.log("Creando instancia única del Registro Central...");
            RegistroCentral.instance = new RegistroCentral();
        }
        return RegistroCentral.instance;
    }

    // Método para agregar o modificar configuraciones globales
    public setConfig(clave: string, valor: string): void {
        this.configuraciones.set(clave, valor);
    }

    // Método para obtener una configuración por su clave
    public getConfig(clave: string): string | undefined {
        return this.configuraciones.get(clave);
    }
}

// ---------------------------------------------
// PARTE PRÁCTICA: USO DEL SINGLETON
// ---------------------------------------------

// Obtenemos la instancia del registro
const registroA = RegistroCentral.getInstance();
registroA.setConfig("modo", "oscuro");
registroA.setConfig("idioma", "es");

// Obtenemos nuevamente la instancia desde otra parte del programa
const registroB = RegistroCentral.getInstance();

// Verificamos que ambas instancias son la misma
console.log(registroB.getConfig("modo"));   // oscuro
console.log(registroA === registroB);       // true (misma instancia)