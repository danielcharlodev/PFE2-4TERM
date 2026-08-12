const sensoresIniciais = [
    { id: 1, nome: "Sensor Galpão A", tipo: "Temperatura", valor: 24.5, unidade: "°C", status: "normal" },
    { id: 2, nome: "Sensor Estufa 02", tipo: "Umidade", valor: 88.0, unidade: "%", status: "critico" },
    { id: 3, nome: "Sensor Compressor", tipo: "Pressão", valor: 6.2, unidade: "bar", status: "normal" },
    { id: 4, nome: "Sensor Câmara Fria", tipo: "Temperatura", valor: -2.1, unidade: "°C", status: "normal" },
    { id: 5, nome: "Sensor Almoxarifado", tipo: "Umidade", valor: 45.5, unidade: "%", status: "normal" },
    { id: 6, nome: "Sensor Caldeira", tipo: "Temperatura", valor: 98.4, unidade: "°C", status: "critico" }
];

let sensores = [...sensoresIniciais];

const container = document.getElementById("gridSensores");
const filtroSelect = document.getElementById("filtroSensores");
const btnAtualizar = document.getElementById("btnAtualizar");
const ultimaAtualizacao = document.getElementById("ultimaAtualizacao");
const indicadorStatus = document.getElementById("indicadorStatus");
const textoStatus = document.getElementById("textoStatus");

const iconesPorTipo = {
    Temperatura: "🌡️",
    Umidade: "💧",
    Pressão: "📊"
};

function obterIcone(tipo) {
    return iconesPorTipo[tipo] || "📡";
}

function avaliarStatus(sensor) {
    if (sensor.tipo === "Temperatura" && sensor.valor > 35) {
        return "critico";
    }

    if (sensor.tipo === "Umidade" && (sensor.valor > 85 || sensor.valor < 20)) {
        return "critico";
    }

    if (sensor.tipo === "Pressão" && (sensor.valor > 8 || sensor.valor < 3)) {
        return "critico";
    }

    return "normal";
}

function renderizarDashboard(listaSensores) {
    container.innerHTML = "";

    listaSensores.forEach((sensor) => {
        const card = document.createElement("article");
        card.className = "card";

        if (sensor.status === "critico") {
            card.classList.add("card-alerta");
        }

        card.innerHTML = `
            <div class="card-cabecalho">
                <span class="card-icone" aria-hidden="true">${obterIcone(sensor.tipo)}</span>
                <h2 class="card-nome">${sensor.nome}</h2>
            </div>
            <p class="card-valor">${sensor.valor.toFixed(1)} ${sensor.unidade}</p>
            <p class="card-tipo">Tipo: ${sensor.tipo}</p>
            <span class="card-status ${sensor.status}">${sensor.status}</span>
            <button type="button" class="btn-historico" data-id="${sensor.id}">Ver histórico</button>
        `;

        container.appendChild(card);
    });

    atualizarRodape();
}

function filtrarSensores(tipoSelecionado) {
    if (tipoSelecionado === "Todos") {
        return [...sensores];
    }

    return sensores.filter((sensor) => sensor.tipo === tipoSelecionado);
}

function atualizarRodape() {
    const agora = new Date();
    const horas = String(agora.getHours()).padStart(2, "0");
    const minutos = String(agora.getMinutes()).padStart(2, "0");
    const segundos = String(agora.getSeconds()).padStart(2, "0");

    ultimaAtualizacao.textContent = `${horas}:${minutos}:${segundos}`;
    ultimaAtualizacao.dateTime = agora.toISOString();
}

function simularAtualizacaoSensores() {
    sensores = sensores.map((sensor) => {
        const variacao = (Math.random() - 0.5) * 2;
        const novoValor = Number((sensor.valor + variacao).toFixed(1));
        const sensorAtualizado = { ...sensor, valor: novoValor };

        sensorAtualizado.status = avaliarStatus(sensorAtualizado);
        return sensorAtualizado;
    });

    const filtroAtual = filtroSelect.value;
    renderizarDashboard(filtrarSensores(filtroAtual));
}

function atualizarStatusConexao() {
    const online = navigator.onLine;

    indicadorStatus.className = online ? "online" : "offline";
    textoStatus.textContent = online ? "Online" : "Offline";
}

filtroSelect.addEventListener("change", () => {
    renderizarDashboard(filtrarSensores(filtroSelect.value));
});

btnAtualizar.addEventListener("click", simularAtualizacaoSensores);

window.addEventListener("online", atualizarStatusConexao);
window.addEventListener("offline", atualizarStatusConexao);

atualizarStatusConexao();
renderizarDashboard(sensores);
setInterval(simularAtualizacaoSensores, 30000);
