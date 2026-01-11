const inputTarefa = document.getElementById("input-tarefa");
const botaoSalvarTarefa = document.getElementById("botao-salvar-tarefa");
const listaContainer = document.getElementById("lista-container");

let contadorCheckbox = 0;

botaoSalvarTarefa.addEventListener("click", (evento) => {

    evento.preventDefault();
    
    // Verifica se o campo do input está vazio
    if (inputTarefa.value === "") {
        alert("Por favor, insira uma tarefa!");
        return;
    }

    // Criando a lista
    const listaTarefa = document.createElement("li");
    listaTarefa.classList.add("lista-tarefa");

    // Criando a div principal
    const divTarefa = document.createElement("div");
    divTarefa.classList.add("container-tarefa");

    // Criando o checkbox
    const inputCheckbox = document.createElement("input");
    inputCheckbox.type = "checkbox";
    inputCheckbox.id = "input-checkbox" + contadorCheckbox++;

    // Criando o nome da tarefa
    const nomeTarefa = document.createElement("p");
    nomeTarefa.classList.add("nome-tarefa");
    nomeTarefa.innerText = inputTarefa.value;

    // Criando data completa
    const diaDaSemana = new Date().toLocaleDateString("pt-BR", {
        weekday: "long"
    });
    const data = new Date().toLocaleDateString("pt-BR");
    const hora = new Date().toLocaleTimeString("pt-BR", {
        hour: "numeric",
        minute: "numeric"
    });

    const dataCompleta = `${diaDaSemana} (${data}) às ${hora}`;

    const exibirDataCompleta = document.createElement("p");
    exibirDataCompleta.innerText = dataCompleta;

    const divData = document.createElement("div");
    divData.classList.add("div-data");
    divData.appendChild(exibirDataCompleta);

    // Container de texto (nome + data)
    const divTexto = document.createElement("div");
    divTexto.classList.add("container-texto");
    divTexto.appendChild(nomeTarefa);
    divTexto.appendChild(divData);

    // Organizando os elementos
    divTarefa.appendChild(inputCheckbox);
    divTarefa.appendChild(divTexto);
    listaTarefa.appendChild(divTarefa);
    listaContainer.appendChild(listaTarefa);

    // Limpa o input
    inputTarefa.value = "";

    // Checkbox risca a tarefa
    inputCheckbox.addEventListener("click", () => {
        if (inputCheckbox.checked) {
            nomeTarefa.style.textDecoration = "line-through";
            nomeTarefa.style.fontWeight = "bold";
        } else {
            nomeTarefa.style.textDecoration = "none";
            nomeTarefa.style.fontWeight = "normal";
        }
    });
});
