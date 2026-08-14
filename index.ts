import readline from "readline/promises";
import { stdin as input, stdout as output } from "process";

const rl = readline.createInterface({ input, output });
// 🚫 No eliminar las líneas de arriba ⬆️

// ✍️ Escribe tu código aquí 👇

let systemName: string = "CS";
let version: number = 1.6;
let userName: string = "Kan";

console.log("==================================");
console.log("   " + systemName + " v " + version);
console.log(" ¡Bienvenido, " + userName + "!");
console.log("==================================");

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

let tareas: Task[] = [];
let siguienteId = 1;

const savetoDB = (tarea: Task): Promise<void> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Tarea guardada en la base de datos");

      resolve();
    }, 2000);
  });
};

const addTask = async (titulo: string) => {
  try {
    if (titulo == "") {
      throw new Error("El título no puede estar vacío");
    }

    let nuevaTarea: Task = {
      id: siguienteId,
      title: titulo,
      completed: false,
    };

    await savetoDB(nuevaTarea);
    tareas.push(nuevaTarea);

    siguienteId++;
  } catch (error) {
    console.log(error);
  }
};
const markCompleted = (id: number) => {
  const tarea = tareas.find((tarea) => tarea.id === id);
  if (tarea) {
    tarea.completed = true;
  }
};

markCompleted(2);

const filterPending = () => {
  return tareas.filter((tarea) => tarea.completed == false);
};

const filterCompleted = () => {
  return tareas.filter((tarea) => tarea.completed == true);
};

const listTasks = () => {
  const lista = tareas.map((task) => {
    const { id, title, completed } = task;
    if (completed == true) {
      return "[" + id + "] " + title + " - completed";
    } else {
      return "[" + id + "] " + title + " - pending";
    }
  });
  lista.forEach((texto) => {
    console.log(texto);
  });
};
const removeTask = async () => {
  let id = Number(await rl.question("Escribe el ID de la tarea: "));

  for (let i = 0; i < tareas.length; i++) {
    if (tareas[i].id == id) {
      console.log("Tarea eliminada: " + tareas[i].title);
      tareas.splice(i, 1);
    }
  }
};
let opcion = "";

while (opcion != "7") {
  console.log("1. Agregar tarea");
  console.log("2. Eliminar tarea");
  console.log("3. Listar tareas");
  console.log("4. Marcar tarea como completada");
  console.log("5. Ver tareas pendientes");
  console.log("6. Ver tareas completadas");
  console.log("7. Salir");

  opcion = await rl.question("Elige una opción: ");

  if (opcion == "1") {
    let tarea = await rl.question("Escribe una tarea: ");

    addTask(tarea);
  } else if (opcion == "2") {
    await removeTask();
  } else if (opcion == "3") {
    listTasks();
  } else if (opcion == "4") {
    let id = Number(await rl.question("Escribe el ID de la tarea: "));

    markCompleted(id);
  } else if (opcion == "5") {
    const pendientes = filterPending();

    pendientes.forEach((tarea) => {
      console.log(tarea);
    });
  } else if (opcion == "6") {
    const completadas = filterCompleted();

    completadas.forEach((tarea) => {
      console.log(tarea);
    });
  } else if (opcion == "7") {
    console.log("Saliste del programa");
  } else {
    console.log("Opción incorrecta");
  }
}

// 🚫 No eliminar las líneas de abajo ⬇️
rl.close();
