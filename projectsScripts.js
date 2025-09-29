class Tarea{
    constructor(titulo){
        this.titulo = titulo;
        this.descripcion = "";
    }

    render(){
        const div = document.createElement("div"); //se le pasa directamente el tipo de elemento que debe creer
        div.classList.add("col", "tarea"); //las clases que se le agregan a ese elemento que estoy creando

        const h3 = document.createElement("h3");
        h3.textContent = this.titulo;
        div.appendChild(h3);

        const textarea = document.createElement("textarea");
        textarea.value = this.descripcion;
        textarea.className= "descripcionTarea";
        textarea.placeholder = "Click para Agregar Detalles";
        textarea.addEventListener("input", (e) =>{
            this.descripcion = e.target.value;
        });
        div.appendChild(textarea);

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "checkboxTarea";
        checkbox.classList.add("form-check-input", "me-2");
        checkbox.addEventListener("change", () =>{
            h3.style.textDecoration = checkbox.checked ? "line-through" : "none";
        });
        div.appendChild(checkbox)
        
        return div;
    }
}

function agregarTarea(){
    var input = document.querySelector("#inputArea")
    if(input.value.trim() === "") return;

    const tarea = new Tarea(input.value);
    const grid = document.querySelector("#gridTareas")

    grid.appendChild(tarea.render());
    input.value= "";

}

const buttonSubmit = document.querySelector("#btnSubmit");
buttonSubmit.addEventListener("click", agregarTarea);

const inputTarea = document.querySelector("#inputArea");
inputTarea.addEventListener("keydown", function(e){
    if (e.key === "Enter"){
        e.preventDefault();
        agregarTarea();
    }
});
