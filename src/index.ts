//EJERCICIO 1

// import * as readline from "readline";

// class CalificadorEstudiante {
//     private rl: readline.Interface;

//     constructor() {
//         this.rl = readline.createInterface({
//             input: process.stdin,
//             output: process.stdout
//         });
//     }

//     iniciar(): void {
//         this.solicitarNota();
// }
//     solicitarNota(): void {
//         this.rl.question("Ingrese la nota del estudiante (0-10): ", (input) => {
//             const nota = parseFloat(input);
//             this.clasificarEstudiante(nota);
//         });
//     }

//     clasificarEstudiante(nota: number): void {
//         let estado: string;

//         if (nota >= 9 && nota <= 10) {
//             estado = "Excelente";
//         } else if (nota >= 7 && nota < 9) {
//             estado = "Bueno";
//         } else if (nota >= 6 && nota < 7) {
//             estado = "Regular";
//         } else {
//             estado = "Reprobado";
//         }

//         console.log("Resultado del Estudiante");
//         console.log(`Nota: ${nota}`);
//         console.log(`Estado Académico: ${estado}`);
//     }

//     cerrar(): void {
//         this.rl.close();
//     }
// }

// const app = new CalificadorEstudiante();
// app.iniciar();



//EJERCICIO 2

//Desarrollar un sistema de autenticación que valide usuario, contraseña.
//Si el login es correcto, mostrar el rol al que pertenece el usuario:
//• 1 = Administrador
//• 2 = Cliente
//• 3 =1 Invitado
//Si el usuario no existe, mostrar mensaje de usuario incorrecto.
import * as readline from "readline";

class SistemaAutenticacion {
    private rl: readline.Interface;
    private usuarios: { [key: string]: { contraseña: string, rol: number } };  

    constructor() {
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        this.usuarios = {
            "administrador": { contraseña: "123456", rol: 1 },
            "cliente": { contraseña: "cliente123", rol: 2 },
            "invitado": { contraseña: "invitado123", rol: 3 }
        };
    }

    iniciar(): void {
        this.solicitarCredenciales();
    }
    solicitarCredenciales(): void {
        this.rl.question("Ingrese su usuario: ", (usuario) => {
            this.rl.question("Ingrese su contraseña: ", (contraseña) => {
                this.validarCredenciales(usuario, contraseña);
            });
        });
    }
    validarCredenciales(usuario: string, contraseña: string): void {
        const usuarioData = this.usuarios[usuario];

        if (usuarioData && usuarioData.contraseña === contraseña) {
            this.mostrarRol(usuarioData.rol);
        } else {
            console.log("Usuario o contraseña incorrectos.");
        }
    }

    mostrarRol(rol: number): void {
        let nombreRol: string;

        switch (rol) {
            case 1:
                nombreRol = "Administrador";
                break;
            case 2:
                nombreRol = "Cliente";
                break;
            case 3:
                nombreRol = "Invitado";
                break;
            default:
                nombreRol = "Desconocido";
        }

        console.log(`Bienvenido, eres un ${nombreRol}`);
    }
    
    cerrar(): void {
        this.rl.close();
    }
}

const app = new SistemaAutenticacion();
app.iniciar();