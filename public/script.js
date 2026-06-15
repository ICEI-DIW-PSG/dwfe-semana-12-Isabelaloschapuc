let funcionarios = JSON.parse(localStorage.getItem("funcionarios")) || [];

function salvarLocalStorage() {
    localStorage.setItem("funcionarios", JSON.stringify(funcionarios));
}

function mostrarFuncionarios() {

    const divFuncionarios = document.getElementById("funciona");
    divFuncionarios.innerHTML = "";

    funcionarios.forEach(funcionario => {

        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <h3>${funcionario.nome}</h3>
            <p><strong>Email:</strong> ${funcionario.email}</p>
            <p><strong>Cargo:</strong> ${funcionario.cargo}</p>
            <p><strong>Departamento:</strong> ${funcionario.departamento}</p>
        `;

        divFuncionarios.appendChild(card);
    });

    document.getElementById("quantfuncio").innerHTML =
        `<h3>Total de funcionários: ${funcionarios.length}</h3>`;
}

function cadastrarFuncionario(event) {

    event.preventDefault();

    let nome = document.getElementById("inome").value;
    let email = document.getElementById("iemail").value;
    let cargo = document.getElementById("icargo").value;
    let departamento = document.getElementById("idepartamento").value;
    let senha = document.getElementById("isenha").value;

    if (
        nome === "" ||
        email === "" ||
        cargo === "" ||
        departamento === "" ||
        senha === ""
    ) {
        alert("Preencha todos os campos!");
        return;
    }

    let funcionario = {
        id: Date.now(),
        nome: nome,
        email: email,
        cargo: cargo,
        departamento: departamento,
        senha: senha
    };

    funcionarios.push(funcionario);

    salvarLocalStorage();
    mostrarFuncionarios();

    document.getElementById("cadastro").reset();
}

window.onload = function () {

    document
        .getElementById("cadastro")
        .addEventListener("submit", cadastrarFuncionario);

    mostrarFuncionarios();
};


  