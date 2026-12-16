
// Etapa 12 - Seletor agrupado e lista de habilidades escolhidas.
const seletorHabilidade = document.getElementById('habilidade-disponivel');

// Etapa 14 - Reutiliza as opções agrupadas no formulário da vaga.
const habilidadeProcurada = document.getElementById('habilidade-procurada');
const opcoesDaVaga = seletorHabilidade.cloneNode(true);
habilidadeProcurada.append(...opcoesDaVaga.querySelectorAll('optgroup'));
habilidadeProcurada.value = '';

const botaoAdicionar = document.getElementById('adicionar-habilidade');
const listaHabilidades = document.getElementById('habilidades-selecionadas');
const habilidadesSelecionadas = new Set();

seletorHabilidade.addEventListener('change', () => {
    botaoAdicionar.disabled = seletorHabilidade.value === '';
});

botaoAdicionar.addEventListener('click', () => {
    const opcao = seletorHabilidade.selectedOptions[0];
    if (!opcao || !opcao.value || habilidadesSelecionadas.has(opcao.value)) {
        return;
    }

    habilidadesSelecionadas.add(opcao.value);
    opcao.disabled = true;

    const item = document.createElement('li');
    const remover = document.createElement('button');
    remover.type = 'button';
    remover.textContent = 'Remover';
    remover.setAttribute('aria-label', 'Remover ' + opcao.textContent);
    remover.addEventListener('click', () => {
        habilidadesSelecionadas.delete(opcao.value);
        opcao.disabled = false;
        item.remove();
        seletorHabilidade.focus();
        filtrarVagas();
    });

    item.append(opcao.textContent + ' ', remover);
    listaHabilidades.append(item);
    seletorHabilidade.value = '';
    botaoAdicionar.disabled = true;
    seletorHabilidade.focus();
    filtrarVagas();
});


// Etapa 7 - Adiciona e remove linhas no seletor de disponibilidade.
const diasDisponiveis = document.getElementById('dias-disponiveis');
const modeloDia = document.getElementById('modelo-dia-disponivel');

// Horários de 30 em 30 minutos para voluntários e solicitantes.
const seletoresDeHorario = [
    ...modeloDia.content.querySelectorAll('select[name="inicio-disponivel"], select[name="fim-disponivel"]'),
    document.getElementById('inicio-oportunidade'),
    document.getElementById('fim-oportunidade'),
    document.getElementById('hora-prazo-oportunidade')
];

seletoresDeHorario.forEach(seletor => {
    for (let intervalo = 0;intervalo < 48;intervalo++) {
        const hora = Math.floor(intervalo / 2);
        const minutos = intervalo % 2 === 0 ? '00' : '30';
        const periodo = hora < 12 ? 'AM' : 'PM';
        const valor = String(hora).padStart(2, '0') + ':' + minutos;
        const rotulo = (hora % 12 || 12) + ':' + minutos + ' ' + periodo;
        seletor.add(new Option(rotulo, valor));
    }
});

const botaoAdicionarDia = document.getElementById('adicionar-dia');

function adicionarDia(removivel, focar = removivel) {
    const linha = modeloDia.content.firstElementChild.cloneNode(true);
    const seletorDia = linha.querySelector('[name="dia-disponivel"]');
    const botaoRemover = linha.querySelector('button');
    botaoRemover.hidden = !removivel;
    botaoRemover.addEventListener('click', () => {
        linha.remove();
        botaoAdicionarDia.focus();
        filtrarVagas();
    });

    diasDisponiveis.append(linha);
    if (focar) {
        seletorDia.focus();
    }
}

adicionarDia(false);
botaoAdicionarDia.addEventListener('click', () => adicionarDia(true));
diasDisponiveis.addEventListener('change', filtrarVagas);

// Etapa 8 - Compara os horários disponíveis com a faixa de cada vaga.
function obterFaixasDisponiveis() {
    return Array.from(diasDisponiveis.children, linha => ({
        dia: linha.querySelector('[name="dia-disponivel"]').value,
        inicio: linha.querySelector('[name="inicio-disponivel"]').value,
        fim: linha.querySelector('[name="fim-disponivel"]').value
    }));
}

// Etapa 9 - Filtra pela cidade selecionada.
const cidadeVoluntario = document.getElementById('cidade-voluntario');

// Etapa 15 - Reutiliza a lista de cidades no cadastro da vaga.
const cidadeOportunidade = document.getElementById('cidade-oportunidade');
const opcoesDeCidade = cidadeVoluntario.cloneNode(true);
opcoesDeCidade.options[0].textContent = 'Selecione a cidade da atividade';
cidadeOportunidade.replaceChildren(...opcoesDeCidade.children);
cidadeOportunidade.value = '';

cidadeVoluntario.addEventListener('change', filtrarVagas);

// Etapa 10 - Divisas cadastradas para o filtro de cidades.
const divisasMunicipais = [
    ['newark-nj', 'east-newark-nj'],
    ['newark-nj', 'harrison-nj'],
    ['newark-nj', 'kearny-nj'],
    ['newark-nj', 'east-orange-nj'],
    ['newark-nj', 'irvington-nj'],
    ['newark-nj', 'hillside-nj'],
    ['newark-nj', 'belleville-nj'],
    ['newark-nj', 'south-orange-nj'],
    ['newark-nj', 'bloomfield-nj'],
    ['newark-nj', 'jersey-city-nj'],
    ['newark-nj', 'maplewood-nj'],
    ['newark-nj', 'elizabeth-nj'],
    ['harrison-nj', 'kearny-nj']
];

// Etapa 19 - Armazenamento dos dados neste navegador.
const pegar = id => document.getElementById(id);
const chaveDados = 'dons-em-acao-demo-v2';
const formularioVaga = pegar('formulario-oportunidade');
const listaPublica = pegar('lista-oportunidades');
const painelVagas = pegar('painel-vagas');
const painelVoluntario = pegar('painel-voluntario');
const linhaInicial = pegar('horario-inicial');
const horariosExtras = pegar('horarios-extras');
const modeloHorarioVaga = linhaInicial.cloneNode(true);
const nomesDias = Object.fromEntries(
    Array.from(pegar('dia-oportunidade').options, opcao => [opcao.value, opcao.textContent])
);
let dadosLocais = { perfil: null, perfis: [], vagas: [], pedidos: [], buscas: [] };
try {
    // Limpa a chave de armazenamento desativada.
    localStorage.removeItem('dons-em-acao-demo-v1');
    const registro = localStorage.getItem(chaveDados);
    if (registro) {
        dadosLocais = { ...dadosLocais, ...JSON.parse(registro) };
        // Mantém o perfil e os pedidos já cadastrados na versão anterior.
        if (dadosLocais.perfil && !dadosLocais.perfil.id) {
            dadosLocais.perfil.id = criarIdPerfil();
            dadosLocais.perfis.push(dadosLocais.perfil);
            dadosLocais.pedidos.forEach(pedido => {
                pedido.perfilId = dadosLocais.perfil.id;
            });
        }
    }
} catch {
    pegar('aviso-armazenamento').textContent = 'O armazenamento deste navegador está indisponível.';
}

function salvarDados() {
    try {
        localStorage.setItem(chaveDados, JSON.stringify(dadosLocais));
    } catch {
        pegar('aviso-armazenamento').textContent = 'As mudanças ficam disponíveis até você fechar ou atualizar a página.';
    }
    atualizarPaineis();
}

function criarElemento(tag, texto = '') {
    const elemento = document.createElement(tag);
    elemento.textContent = texto;
    return elemento;
}

function criarBotao(texto, acao) {
    const botao = criarElemento('button', texto);
    botao.type = 'button';
    botao.addEventListener('click', acao);
    return botao;
}

function nomeOpcao(seletor, valor) {
    return Array.from(seletor.options).find(opcao => opcao.value === valor)?.textContent ?? valor;
}

function textoHorario(horario) {
    const seletor = pegar('inicio-oportunidade');
    return nomesDias[horario.dia] + ', das ' + nomeOpcao(seletor, horario.inicio)
        + ' às ' + nomeOpcao(seletor, horario.fim);
}

function textoPrazo(vaga) {
    return vaga.dataPrazo.split('-').reverse().join('/') + ', às '
        + nomeOpcao(pegar('hora-prazo-oportunidade'), vaga.horaPrazo);
}

function cidadesCompativeis(origem, destino) {
    return !origem || origem === destino || divisasMunicipais.some(divisa =>
        divisa.includes(origem) && divisa.includes(destino)
    );
}

function cobreFaixa(faixas, horario) {
    return faixas.some(faixa => faixa.dia === horario.dia && faixa.inicio && faixa.fim
        && faixa.inicio <= horario.inicio && faixa.fim >= horario.fim);
}

function prazoPassou(vaga) {
    return new Date(vaga.dataPrazo + 'T' + vaga.horaPrazo).getTime() <= Date.now();
}

function confirmados(vaga, indice) {
    return dadosLocais.pedidos.filter(pedido => pedido.vaga === vaga.id
        && pedido.indice === indice && pedido.situacao === 'Aceito').length;
}

function horarioAberto(vaga, indice) {
    return !vaga.cancelada && !prazoPassou(vaga)
        && confirmados(vaga, indice) < vaga.horarios[indice].quantidade;
}

// Etapa 20 - Salva o perfil do voluntário a partir dos filtros escolhidos.
pegar('formulario-perfil').addEventListener('submit', evento => {
    evento.preventDefault();
    const nome = pegar('nome-voluntario').value.trim();
    const outra = pegar('outra-habilidade').value.trim();
    const faixas = obterFaixasDisponiveis().filter(faixa => faixa.dia || faixa.inicio || faixa.fim);
    const faixasValidas = faixas.length > 0 && faixas.every(faixa =>
        faixa.dia && faixa.inicio && faixa.fim && faixa.inicio < faixa.fim
    );

    if (!nome || !cidadeVoluntario.value || (!habilidadesSelecionadas.size && !outra) || !faixasValidas) {
        pegar('aviso-perfil').textContent = 'Informe nome, cidade, habilidade e pelo menos um horário completo.';
        return;
    }

    const id = dadosLocais.perfil?.id ?? criarIdPerfil();
    dadosLocais.perfil = {
        id,
        nome, outra, cidade: cidadeVoluntario.value,
        habilidades: Array.from(habilidadesSelecionadas),
        faixas, recebeConvites: pegar('receber-convites').checked
    };
    const indice = dadosLocais.perfis.findIndex(perfil => perfil.id === id);
    if (indice === -1) {
        dadosLocais.perfis.push(dadosLocais.perfil);
    } else {
        dadosLocais.perfis[indice] = dadosLocais.perfil;
    }
    salvarDados();
    pegar('aviso-perfil').textContent = 'Perfil salvo neste navegador.';
});

function carregarPerfil() {
    const perfil = dadosLocais.perfil;
    if (!perfil) {
        return;
    }

    pegar('nome-voluntario').value = perfil.nome;
    pegar('outra-habilidade').value = perfil.outra;
    pegar('receber-convites').checked = perfil.recebeConvites;
    cidadeVoluntario.value = perfil.cidade;
    perfil.habilidades.forEach(habilidade => {
        seletorHabilidade.value = habilidade;
        botaoAdicionar.disabled = false;
        botaoAdicionar.click();
    });
    perfil.faixas.forEach((faixa, indice) => {
        if (indice > 0) {
            adicionarDia(true, false);
        }
        const linha = diasDisponiveis.children[indice];
        linha.querySelector('[name="dia-disponivel"]').value = faixa.dia;
        linha.querySelector('[name="inicio-disponivel"]').value = faixa.inicio;
        linha.querySelector('[name="fim-disponivel"]').value = faixa.fim;
    });
}

// Etapas 16 e 18 - Horários adicionais e conferência antes de publicar.
const revisao = pegar('revisao-oportunidade');
const resumo = pegar('resumo-oportunidade');
let vagaEmRevisao = null;
let vagaEmEdicao = null;
let numeroDoHorario = 0;

function adicionarHorarioVaga(faixa) {
    const linha = modeloHorarioVaga.cloneNode(true);
    linha.removeAttribute('id');
    numeroDoHorario += 1;
    linha.querySelectorAll('label').forEach(rotulo => {
        rotulo.htmlFor += '-' + numeroDoHorario;
    });
    linha.querySelectorAll('input, select').forEach(campo => {
        campo.id += '-' + numeroDoHorario;
    });
    linha.append(criarBotao('Remover horário', () => {
        linha.remove();
        limparConfirmacaoHorariosDaVaga();
        invalidarRevisao();
        pegar('adicionar-horario-vaga').focus();
    }));
    horariosExtras.append(linha);
    if (faixa) {
        preencherHorario(linha, faixa);
    } else {
        linha.querySelector('select').focus();
    }
}

function preencherHorario(linha, horario) {
    linha.querySelector('[name="dia-oportunidade"]').value = horario.dia;
    linha.querySelector('[name="inicio-oportunidade"]').value = horario.inicio;
    linha.querySelector('[name="fim-oportunidade"]').value = horario.fim;
    linha.querySelector('[name="quantidade-voluntarios"]').value = horario.quantidade;
}

function invalidarRevisao() {
    vagaEmRevisao = null;
    revisao.hidden = true;
    formularioVaga.querySelectorAll('input, select, textarea').forEach(campo => campo.setCustomValidity(''));
}

formularioVaga.addEventListener('input', invalidarRevisao);
pegar('adicionar-horario-vaga').addEventListener('click', () => {
    invalidarRevisao();
    limparConfirmacaoHorariosDaVaga();
    adicionarHorarioVaga();
});

formularioVaga.addEventListener('submit', evento => {
    evento.preventDefault();
    invalidarRevisao();
    for (const campo of formularioVaga.querySelectorAll('[required]')) {
        if (!campo.value.trim()) {
            campo.value = '';
            campo.reportValidity();
            return;
        }
    }

    if (habilidadeProcurada.value) {
        adicionarHabilidadeDaVaga.click();
    }
    if (!habilidadesDaVaga.size) {
        avisoHabilidadesDaVaga.textContent = 'Adicione pelo menos uma habilidade para revisar a vaga.';
        habilidadeProcurada.focus();
        return;
    }

    const horarios = obterHorariosDaVaga();
    if (!horarios) {
        return;
    }

    const vaga = {
        id: vagaEmEdicao?.id ?? (globalThis.crypto?.randomUUID?.() ?? ('vaga-' + Date.now())),
        responsavel: pegar('responsavel-oportunidade').value.trim(),
        titulo: pegar('titulo-oportunidade').value.trim(),
        descricao: pegar('descricao-oportunidade').value.trim(),
        habilidades: Array.from(habilidadesDaVaga),
        cidade: cidadeOportunidade.value,
        endereco: pegar('endereco-oportunidade').value.trim(),
        dataPrazo: pegar('data-prazo-oportunidade').value,
        horaPrazo: pegar('hora-prazo-oportunidade').value,
        horarios
    };

    if (prazoPassou(vaga)) {
        const data = pegar('data-prazo-oportunidade');
        data.setCustomValidity('Escolha um prazo futuro para formar a equipe.');
        data.reportValidity();
        return;
    }

    const linhas = [
        ['Título', vaga.titulo], ['Responsável', vaga.responsavel], ['Descrição', vaga.descricao],
        ['Habilidades', habilidadesDe(vaga).map(valor => nomeOpcao(habilidadeProcurada, valor)).join(', ')],
        ['Cidade', nomeOpcao(cidadeOportunidade, vaga.cidade)],
        ['Endereço', vaga.endereco], ['Prazo', textoPrazo(vaga)],
        ...horarios.map(horario => ['Horário', textoHorario(horario) + ' · ' + horario.quantidade + ' vaga(s)'])
    ];
    resumo.replaceChildren();
    linhas.forEach(([rotulo, valor]) => resumo.append(criarElemento('dt', rotulo), criarElemento('dd', valor)));
    vagaEmRevisao = vaga;
    revisao.hidden = false;
    pegar('publicar-oportunidade').textContent = vagaEmEdicao ? 'Salvar alterações' : 'Publicar oportunidade';
    pegar('titulo-revisao').focus();
});

function limparFormularioVaga() {
    formularioVaga.reset();
    horariosExtras.replaceChildren();
    habilidadesDaVaga.clear();
    mostrarHabilidadesDaVaga();
    adicionarHabilidadeDaVaga.disabled = true;
    avisoHabilidadesDaVaga.textContent = '';
    limparConfirmacaoHorariosDaVaga();
    vagaEmEdicao = null;
    pegar('cancelar-edicao').hidden = true;
    invalidarRevisao();
}

pegar('cancelar-edicao').addEventListener('click', limparFormularioVaga);
pegar('publicar-oportunidade').addEventListener('click', () => {
    const vaga = vagaEmRevisao;
    if (!vaga) {
        return;
    }

    if (prazoPassou(vaga)) {
        pegar('aviso-vaga').textContent = 'O prazo passou. Atualize o prazo e revise novamente.';
        invalidarRevisao();
        return;
    }

    if (vagaEmEdicao) {
        atualizarPedidosDaVaga(vagaEmEdicao, vaga);
        dadosLocais.vagas = dadosLocais.vagas.map(item => item.id === vaga.id ? vaga : item);
    } else {
        dadosLocais.vagas.push(vaga);
    }
    pegar('aviso-vaga').textContent = vagaEmEdicao ? 'Alterações salvas.' : 'Oportunidade publicada neste navegador.';
    limparFormularioVaga();
    salvarDados();
});

function editarVaga(vaga) {
    limparFormularioVaga();
    vagaEmEdicao = vaga;
    pegar('responsavel-oportunidade').value = vaga.responsavel;
    pegar('titulo-oportunidade').value = vaga.titulo;
    pegar('descricao-oportunidade').value = vaga.descricao;
    habilidadesDe(vaga).forEach(valor => habilidadesDaVaga.add(valor));
    mostrarHabilidadesDaVaga();
    cidadeOportunidade.value = vaga.cidade;
    pegar('endereco-oportunidade').value = vaga.endereco;
    pegar('data-prazo-oportunidade').value = vaga.dataPrazo;
    pegar('hora-prazo-oportunidade').value = vaga.horaPrazo;
    preencherHorario(linhaInicial, vaga.horarios[0]);
    vaga.horarios.slice(1).forEach(adicionarHorarioVaga);
    pegar('cancelar-edicao').hidden = false;
    pegar('titulo-oportunidade').focus();
}

// Etapas 21 e 22 - Busca, interesse, convite e aceite por horário.
function filtrarVagas() {
    const faixas = obterFaixasDisponiveis();
    const informouHorario = faixas.some(faixa => faixa.inicio || faixa.fim);
    listaPublica.replaceChildren();
    for (const vaga of dadosLocais.vagas) {
        if (!cidadesCompativeis(cidadeVoluntario.value, vaga.cidade)
            || (habilidadesSelecionadas.size && !habilidadesDe(vaga).some(valor => habilidadesSelecionadas.has(valor)))) {
            continue;
        }

        const abertos = vaga.horarios
            .map((horario, indice) => ({ horario, indice }))
            .filter(({ indice }) => horarioAberto(vaga, indice));
        const compativeis = abertos.filter(({ horario }) => !informouHorario || cobreFaixa(faixas, horario));
        if (!compativeis.length) {
            continue;
        }

        const cartao = criarElemento('article');
        cartao.append(
            criarElemento('h4', vaga.titulo),
            criarElemento('p', vaga.responsavel + ' · ' + nomeOpcao(cidadeVoluntario, vaga.cidade))
        );
        const nomes = habilidadesDe(vaga).map(valor => nomeOpcao(habilidadeProcurada, valor));
        cartao.append(criarElemento('p', 'Habilidades procuradas: ' + nomes.join(', ')));
        if (vaga.descricao) {
            cartao.append(criarElemento('p', vaga.descricao));
        }
        if (informouHorario) {
            cartao.append(criarElemento('p', compativeis.length === abertos.length
                ? 'Compatibilidade total' : 'Compatibilidade parcial'));
        }

        compativeis.forEach(({ horario, indice }) => {
            cartao.append(criarElemento('p', textoHorario(horario) + ' · '
                + (horario.quantidade - confirmados(vaga, indice)) + ' vaga(s) disponível(is)'));
            if (!pedidoAtivo(vaga, indice)) {
                cartao.append(criarBotao('Tenho interesse neste horário', () => registrarPedido(vaga, indice, 'interesse')));
            }
        });
        listaPublica.append(cartao);
    }
    pegar('sem-oportunidades').hidden = listaPublica.children.length > 0;
}

function pedidoAtivo(vaga, indice, perfil = dadosLocais.perfil) {
    return dadosLocais.pedidos.some(pedido => pedido.vaga === vaga.id && pedido.indice === indice
        && pedido.perfilId === perfil?.id
        && ['Pendente', 'Aceito', 'Aguardando reconfirmação'].includes(pedido.situacao));
}

function registrarPedido(vaga, indice, origem, perfil = dadosLocais.perfil) {
    if (!perfil) {
        pegar('aviso-perfil').textContent = 'Salve seu perfil para enviar interesse.';
        pegar('nome-voluntario').focus();
        return;
    }

    if (!horarioAberto(vaga, indice) || pedidoAtivo(vaga, indice, perfil)) {
        atualizarPaineis();
        return;
    }

    dadosLocais.pedidos.push({
        vaga: vaga.id, indice, origem, situacao: 'Pendente', nome: perfil.nome, perfilId: perfil.id
    });
    salvarDados();
    pegar(origem === 'convite' ? 'aviso-vaga' : 'aviso-perfil').textContent =
        origem === 'convite' ? 'Convite enviado.' : 'Interesse enviado.';
}

function responderPedido(pedido, vaga, situacao) {
    if (situacao === 'Aceito' && !horarioAberto(vaga, pedido.indice)) {
        pegar('aviso-perfil').textContent = 'Este horário já foi preenchido ou saiu do prazo.';
        pegar('aviso-vaga').textContent = 'Este horário já foi preenchido ou saiu do prazo.';
        return;
    }
    pedido.situacao = situacao;
    salvarDados();
}

function mostrarPedido(pedido, vaga, lado) {
    const cartao = criarElemento('article');
    const horario = vaga.horarios[pedido.indice];
    const expirou = prazoPassou(vaga) && ['Pendente', 'Aguardando reconfirmação'].includes(pedido.situacao);
    const situacao = vaga.cancelada ? 'Cancelado' : expirou ? 'Prazo encerrado' : pedido.situacao;
    const tipo = pedido.origem === 'convite' ? 'Convite' : 'Interesse';
    const nome = lado === 'solicitante' ? pedido.nome : vaga.titulo;
    cartao.append(criarElemento('h4', nome), criarElemento('p', tipo + ' · ' + situacao));
    if (horario) {
        cartao.append(criarElemento('p', textoHorario(horario)));
    }
    if (lado === 'voluntario' && situacao === 'Aceito') {
        cartao.append(criarElemento('address', vaga.endereco + ' · ' + nomeOpcao(cidadeVoluntario, vaga.cidade)));
    }

    const aguardaResposta = situacao === 'Pendente' &&
        ((lado === 'solicitante' && pedido.origem === 'interesse')
            || (lado === 'voluntario' && pedido.origem === 'convite'));
    const aguardaReconfirmacao = situacao === 'Aguardando reconfirmação' && lado === 'voluntario';

    if ((aguardaResposta || aguardaReconfirmacao) && horarioAberto(vaga, pedido.indice)) {
        cartao.append(
            criarBotao(aguardaReconfirmacao ? 'Confirmar mudança' : 'Aceitar', () => responderPedido(pedido, vaga, 'Aceito')),
            criarBotao('Recusar', () => responderPedido(pedido, vaga, 'Recusado'))
        );
    } else if (lado === 'voluntario' && (situacao === 'Aceito'
        || (situacao === 'Pendente' && pedido.origem === 'interesse'))) {
        cartao.append(criarBotao('Desistir', () => responderPedido(pedido, vaga, 'Retirado')));
    }
    return cartao;
}

// Etapa 23 - Painéis, prazo da equipe e reconfirmação.
function atualizarPedidosDaVaga(anterior, nova) {
    const mudouLocal = anterior.cidade !== nova.cidade || anterior.endereco !== nova.endereco;
    dadosLocais.pedidos.filter(pedido => pedido.vaga === nova.id).forEach(pedido => {
        if (prazoPassou(anterior) && ['Pendente', 'Aguardando reconfirmação'].includes(pedido.situacao)) {
            pedido.situacao = 'Prazo encerrado';
            return;
        }

        const antes = anterior.horarios[pedido.indice];
        const depois = nova.horarios[pedido.indice];
        if (!depois) {
            pedido.situacao = 'Cancelado';
            return;
        }
        if (antes && ['Aceito', 'Pendente', 'Aguardando reconfirmação'].includes(pedido.situacao)
            && (mudouLocal || antes.dia !== depois.dia || antes.inicio !== depois.inicio || antes.fim !== depois.fim)) {
            pedido.situacao = pedido.situacao === 'Aceito' || pedido.situacao === 'Aguardando reconfirmação'
                ? 'Aguardando reconfirmação' : 'Cancelado';
        }
    });
}

function atualizarPaineis() {
    painelVagas.replaceChildren();
    painelVoluntario.replaceChildren();
    const perfil = dadosLocais.perfil;

    dadosLocais.vagas.forEach(vaga => {
        const cartao = criarElemento('article');
        const status = vaga.cancelada ? 'Cancelada' : prazoPassou(vaga) ? 'Prazo encerrado' : 'Aberta';
        cartao.append(criarElemento('h4', vaga.titulo), criarElemento('p', status + ' · Prazo: ' + textoPrazo(vaga)));
        if (!vaga.cancelada) {
            cartao.append(
                criarBotao(prazoPassou(vaga) ? 'Editar ou prorrogar prazo' : 'Editar oportunidade', () => editarVaga(vaga)),
                criarBotao('Cancelar oportunidade', () => {
                    if (window.confirm('Cancelar esta oportunidade?')) {
                        vaga.cancelada = true;
                        if (vagaEmEdicao?.id === vaga.id) {
                            limparFormularioVaga();
                        }
                        salvarDados();
                    }
                })
            );
        }

        vaga.horarios.forEach((horario, indice) => {
            const total = confirmados(vaga, indice);
            cartao.append(criarElemento('p', textoHorario(horario) + ' · ' + total + ' de '
                + horario.quantidade + ' confirmado(s)'));
            if (!vaga.cancelada && prazoPassou(vaga) && total < horario.quantidade) {
                cartao.append(criarElemento('p', 'Equipe incompleta · faltam ' + (horario.quantidade - total) + '.'));
            }
            if (horarioAberto(vaga, indice)) {
                cartao.append(criarBotao('Buscar voluntários', () => registrarBusca(vaga, horario, indice)));
                if (buscaAberta?.vaga === vaga.id && buscaAberta.indice === indice) {
                    cartao.append(montarBusca(buscarVoluntarios(vaga, horario), vaga, indice));
                }
            }
        });

        dadosLocais.pedidos.filter(pedido => pedido.vaga === vaga.id).forEach(pedido => {
            cartao.append(mostrarPedido(pedido, vaga, 'solicitante'));
            if (perfil && pedido.perfilId === perfil.id) {
                painelVoluntario.append(mostrarPedido(pedido, vaga, 'voluntario'));
            }
        });
        painelVagas.append(cartao);
    });

    if (!painelVagas.children.length) {
        painelVagas.append(criarElemento('p', 'Você ainda não publicou oportunidades.'));
    }
    if (!painelVoluntario.children.length) {
        painelVoluntario.append(criarElemento('p', 'Você ainda não tem interesses ou convites.'));
    }
    atualizarSeletorPerfil();
    atualizarRelatorios();
    filtrarVagas();
}

// Etapa 24 - Confirma e destaca as escolhas no caminho do voluntário.
const avisoHabilidades = pegar('aviso-habilidades');
const outraHabilidade = pegar('outra-habilidade');
const avisoHorarios = pegar('aviso-horarios');
const horariosConcluidos = pegar('horarios-concluidos');

function limparConfirmacaoHabilidades() {
    avisoHabilidades.textContent = '';
}

botaoAdicionar.addEventListener('click', limparConfirmacaoHabilidades);
listaHabilidades.addEventListener('click', limparConfirmacaoHabilidades);

// Destaca a habilidade digitada na mesma lista das opções escolhidas.
function mostrarOutraHabilidade() {
    pegar('habilidade-digitada')?.remove();
    const nome = outraHabilidade.value.trim();
    if (!nome) {
        return;
    }

    const item = criarElemento('li', nome);
    item.id = 'habilidade-digitada';
    const remover = criarBotao('Remover', () => {
        outraHabilidade.value = '';
        mostrarOutraHabilidade();
        limparConfirmacaoHabilidades();
        outraHabilidade.focus();
    });
    remover.setAttribute('aria-label', 'Remover ' + nome);
    item.append(remover);
    listaHabilidades.append(item);
}

outraHabilidade.addEventListener('input', () => {
    limparConfirmacaoHabilidades();
    mostrarOutraHabilidade();
});

pegar('concluir-habilidades').addEventListener('click', () => {
    const total = habilidadesSelecionadas.size + Number(outraHabilidade.value.trim() !== '');
    if (total === 0) {
        avisoHabilidades.textContent = 'Adicione uma habilidade ou preencha Outra habilidade.';
        seletorHabilidade.focus();
        return;
    }

    avisoHabilidades.textContent = total === 1
        ? '1 habilidade confirmada.' : total + ' habilidades confirmadas.';
});

function limparConfirmacaoHorarios() {
    avisoHorarios.textContent = '';
    horariosConcluidos.replaceChildren();
    horariosConcluidos.hidden = true;
}

diasDisponiveis.addEventListener('change', limparConfirmacaoHorarios);
diasDisponiveis.addEventListener('click', evento => {
    if (evento.target.closest('button')) {
        limparConfirmacaoHorarios();
    }
});
botaoAdicionarDia.addEventListener('click', limparConfirmacaoHorarios);

pegar('concluir-horarios').addEventListener('click', () => {
    const faixas = obterFaixasDisponiveis().filter(faixa => faixa.dia || faixa.inicio || faixa.fim);
    if (!faixas.length || faixas.some(faixa => !faixa.dia || !faixa.inicio || !faixa.fim || faixa.inicio >= faixa.fim)) {
        avisoHorarios.textContent = 'Escolha um dia e preencha um início e um fim válidos para cada horário.';
        return;
    }

    horariosConcluidos.replaceChildren(...faixas.map(faixa => criarElemento('li', textoHorario(faixa))));
    horariosConcluidos.hidden = false;
    avisoHorarios.textContent = faixas.length === 1
        ? '1 horário confirmado.' : faixas.length + ' horários confirmados.';
});


// Etapa 25 - Seleção de habilidades e horários pelo solicitante.
const habilidadesDaVaga = new Set();
const listaHabilidadesDaVaga = pegar('habilidades-da-vaga');
const avisoHabilidadesDaVaga = pegar('aviso-habilidades-da-vaga');
const avisoHorariosDaVaga = pegar('aviso-horarios-da-vaga');
const resumoHorariosDaVaga = pegar('horarios-da-vaga');
const adicionarHabilidadeDaVaga = pegar('adicionar-habilidade-da-vaga');

function habilidadesDe(vaga) {
    return vaga.habilidades ?? [vaga.habilidade];
}

function mostrarHabilidadesDaVaga() {
    listaHabilidadesDaVaga.replaceChildren();
    habilidadesDaVaga.forEach(valor => {
        const nome = nomeOpcao(habilidadeProcurada, valor);
        const item = criarElemento('li', nome);
        const remover = criarBotao('Remover', () => {
            habilidadesDaVaga.delete(valor);
            mostrarHabilidadesDaVaga();
            avisoHabilidadesDaVaga.textContent = '';
            invalidarRevisao();
            habilidadeProcurada.focus();
        });
        remover.setAttribute('aria-label', 'Remover ' + nome);
        item.append(remover);
        listaHabilidadesDaVaga.append(item);
    });
}

habilidadeProcurada.addEventListener('change', () => {
    adicionarHabilidadeDaVaga.disabled = habilidadeProcurada.value === '';
});

adicionarHabilidadeDaVaga.addEventListener('click', () => {
    if (!habilidadeProcurada.value) {
        return;
    }
    habilidadesDaVaga.add(habilidadeProcurada.value);
    habilidadeProcurada.value = '';
    adicionarHabilidadeDaVaga.disabled = true;
    avisoHabilidadesDaVaga.textContent = '';
    mostrarHabilidadesDaVaga();
    invalidarRevisao();
    habilidadeProcurada.focus();
});

pegar('concluir-habilidades-da-vaga').addEventListener('click', () => {
    if (habilidadeProcurada.value) {
        adicionarHabilidadeDaVaga.click();
    }
    const total = habilidadesDaVaga.size;
    avisoHabilidadesDaVaga.textContent = total === 0
        ? 'Adicione pelo menos uma habilidade.'
        : total === 1 ? '1 habilidade confirmada.' : total + ' habilidades confirmadas.';
});

function limparConfirmacaoHorariosDaVaga() {
    avisoHorariosDaVaga.textContent = '';
    resumoHorariosDaVaga.replaceChildren();
    resumoHorariosDaVaga.hidden = true;
}

function obterHorariosDaVaga() {
    const horarios = [];
    for (const linha of [linhaInicial, ...horariosExtras.children]) {
        const dia = linha.querySelector('[name="dia-oportunidade"]');
        const inicio = linha.querySelector('[name="inicio-oportunidade"]');
        const fim = linha.querySelector('[name="fim-oportunidade"]');
        const quantidade = linha.querySelector('[name="quantidade-voluntarios"]');
        fim.setCustomValidity('');
        if (![dia, inicio, fim, quantidade].every(campo => campo.reportValidity())) {
            return null;
        }
        if (fim.value <= inicio.value) {
            fim.setCustomValidity('Escolha um horário de fim posterior ao de início.');
            fim.reportValidity();
            return null;
        }
        horarios.push({
            dia: dia.value,
            inicio: inicio.value,
            fim: fim.value,
            quantidade: Number(quantidade.value)
        });
    }
    return horarios;
}

formularioVaga.addEventListener('input', evento => {
    if (evento.target.closest('.linha-horario')) {
        limparConfirmacaoHorariosDaVaga();
    }
});

pegar('concluir-horarios-da-vaga').addEventListener('click', () => {
    limparConfirmacaoHorariosDaVaga();
    const horarios = obterHorariosDaVaga();
    if (!horarios) {
        avisoHorariosDaVaga.textContent = 'Preencha todos os dados de cada horário.';
        return;
    }
    resumoHorariosDaVaga.replaceChildren(...horarios.map(horario =>
        criarElemento('li', textoHorario(horario) + ' · ' + horario.quantidade + ' vaga(s)')
    ));
    resumoHorariosDaVaga.hidden = false;
    avisoHorariosDaVaga.textContent = horarios.length === 1
        ? '1 horário confirmado.' : horarios.length + ' horários confirmados.';
});

// Etapa 28 - Perfis locais, buscas registradas e exportação dos relatórios.
const seletorPerfil = pegar('selecionar-perfil');
let buscaAberta = null;

function atualizarSeletorPerfil() {
    seletorPerfil.replaceChildren(new Option('Novo voluntário', ''));
    dadosLocais.perfis.forEach(perfil => {
        const cidade = nomeOpcao(cidadeVoluntario, perfil.cidade);
        seletorPerfil.add(new Option(perfil.nome + ' · ' + cidade, perfil.id));
    });
    seletorPerfil.value = dadosLocais.perfil?.id ?? '';
}

function criarIdPerfil() {
    return globalThis.crypto?.randomUUID?.() ?? 'perfil-' + Date.now();
}

seletorPerfil.addEventListener('change', () => {
    dadosLocais.perfil = dadosLocais.perfis.find(perfil => perfil.id === seletorPerfil.value) ?? null;
    habilidadesSelecionadas.clear();
    listaHabilidades.replaceChildren();
    for (const opcao of seletorHabilidade.options) {
        opcao.disabled = false;
    }
    seletorHabilidade.value = '';
    botaoAdicionar.disabled = true;
    cidadeVoluntario.value = '';
    outraHabilidade.value = '';
    pegar('formulario-perfil').reset();
    diasDisponiveis.replaceChildren();
    adicionarDia(false);
    limparConfirmacaoHabilidades();
    limparConfirmacaoHorarios();
    carregarPerfil();
    mostrarOutraHabilidade();
    pegar('aviso-perfil').textContent = dadosLocais.perfil ? 'Perfil selecionado.' : 'Preencha os dados para cadastrar outro voluntário.';
    salvarDados();
});

function buscarVoluntarios(vaga, horario) {
    return dadosLocais.perfis.filter(perfil => perfil.recebeConvites
        && habilidadesDe(vaga).some(valor => perfil.habilidades.includes(valor))
        && cidadesCompativeis(perfil.cidade, vaga.cidade)
        && cobreFaixa(perfil.faixas, horario));
}

function nomesHabilidades(valores) {
    return valores.map(valor => nomeOpcao(habilidadeProcurada, valor)).join(', ');
}

function registrarBusca(vaga, horario, indice) {
    const resultados = buscarVoluntarios(vaga, horario);
    dadosLocais.buscas.unshift({
        data: new Date().toISOString(),
        vaga: vaga.titulo,
        habilidades: nomesHabilidades(habilidadesDe(vaga)),
        cidade: nomeOpcao(cidadeVoluntario, vaga.cidade),
        horario: textoHorario(horario),
        total: resultados.length
    });
    buscaAberta = { vaga: vaga.id, indice };
    salvarDados();
    pegar('resultado-busca-voluntarios')?.focus();
}

function montarBusca(voluntarios, vaga, indice) {
    const resultado = criarElemento('div');
    resultado.id = 'resultado-busca-voluntarios';
    resultado.tabIndex = -1;
    resultado.append(criarElemento('p', voluntarios.length
        ? voluntarios.length + ' perfil(is) compatível(is) com este horário.'
        : 'Nenhum voluntário encontrado para este horário.'));

    voluntarios.forEach(perfil => {
        const nome = perfil.nome + ' · ' + nomeOpcao(cidadeVoluntario, perfil.cidade);
        resultado.append(criarElemento('p', nome));
        if (!pedidoAtivo(vaga, indice, perfil)) {
            resultado.append(criarBotao('Convidar ' + perfil.nome,
                () => registrarPedido(vaga, indice, 'convite', perfil)));
        }
    });
    return resultado;
}

function linhasVoluntarios() {
    return dadosLocais.perfis.map(perfil => [
        perfil.nome,
        nomeOpcao(cidadeVoluntario, perfil.cidade),
        [nomesHabilidades(perfil.habilidades), perfil.outra].filter(Boolean).join(', '),
        perfil.faixas.map(textoHorario).join(' / '),
        perfil.recebeConvites ? 'Sim' : 'Não'
    ]);
}

function linhasBuscas() {
    return dadosLocais.buscas.map(busca => [
        new Date(busca.data).toLocaleString('pt-BR'),
        busca.vaga, busca.habilidades, busca.cidade, busca.horario, busca.total
    ]);
}

function atualizarRelatorios() {
    const voluntarios = linhasVoluntarios();
    const buscas = linhasBuscas();
    pegar('total-voluntarios').textContent = voluntarios.length
        ? 'Total de voluntários cadastrados: ' + voluntarios.length : 'Nenhum voluntário cadastrado.';
    pegar('total-buscas').textContent = buscas.length
        ? 'Total de buscas registradas: ' + buscas.length : 'Nenhuma busca registrada.';

    pegar('relatorio-voluntarios').replaceChildren(...voluntarios.map(linha =>
        criarElemento('li', linha.slice(0, 4).join(' · ') + ' · Recebe convites: ' + linha[4])
    ));
    pegar('historico-buscas').replaceChildren(...buscas.map(linha =>
        criarElemento('li', linha.slice(0, 5).join(' · ') + ' · Resultados: ' + linha[5])
    ));
    pegar('exportar-voluntarios').disabled = voluntarios.length === 0;
    pegar('exportar-buscas').disabled = buscas.length === 0;
}

function exportarCsv(nome, cabecalho, linhas) {
    // Escapa aspas e impede que um texto digitado seja interpretado como fórmula.
    const csv = [cabecalho, ...linhas].map(linha => linha.map(valor => {
        let texto = String(valor);
        if (/^\s*[=+@-]/.test(texto) || /^[\t\r\n]/.test(texto)) {
            texto = "'" + texto;
        }
        return '"' + texto.replaceAll('"', '""') + '"';
    }).join(';')).join('\r\n');

    const arquivo = new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(arquivo);
    const link = document.createElement('a');
    link.href = url;
    link.download = nome;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

pegar('exportar-voluntarios').addEventListener('click', () => {
    exportarCsv('voluntarios-dons-em-acao.csv',
        ['Nome', 'Cidade', 'Habilidades', 'Disponibilidade', 'Recebe convites'], linhasVoluntarios());
});

pegar('exportar-buscas').addEventListener('click', () => {
    exportarCsv('buscas-dons-em-acao.csv',
        ['Data e hora', 'Oportunidade', 'Habilidades procuradas', 'Cidade da atividade', 'Horário da atividade', 'Resultados'],
        linhasBuscas());
});

carregarPerfil();
mostrarOutraHabilidade();
atualizarPaineis();

// Etapa 27 - Mostra apenas a área selecionada na navegação.
function mostrarAreaSelecionada() {
    const areaSelecionada = window.location.hash;
    const atalhos = document.querySelectorAll('.navegacao-principal a');

    atalhos.forEach(atalho => {
        const destino = atalho.getAttribute('href');
        const area = document.getElementById(destino.slice(1));
        const selecionada = destino === areaSelecionada;
        area.hidden = !selecionada;

        if (selecionada) {
            atalho.setAttribute('aria-current', 'location');
        } else {
            atalho.removeAttribute('aria-current');
        }
    });
}

window.addEventListener('hashchange', mostrarAreaSelecionada);
mostrarAreaSelecionada();
