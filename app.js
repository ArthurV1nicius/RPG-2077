"use strict";
let nome = '';
let territorio = '';
let hp = 100;
let xp = 0;
let nivel = 1;
let reputacao = 0;
let fase = 'criacao_nome';
let episodioAtual = 1;
let passoInterno = 1;
let opcoesAtuais = [];
const terminalScreen = document.getElementById('terminal-screen');
const statusBar = document.getElementById('status-bar');
const controlPanel = document.getElementById('control-panel');
const valNome = document.getElementById('val-nome');
const valHp = document.getElementById('val-hp');
const valLvl = document.getElementById('val-lvl');
const valRep = document.getElementById('val-rep');
function atualizarStatusDOM() {
    if (fase === 'jogando' || fase === 'fim') {
        statusBar.style.display = 'grid';
        valNome.textContent = nome;
        valHp.textContent = `${hp}%`;
        valLvl.textContent = nivel.toString();
        valRep.textContent = reputacao.toString();
    }
    else {
        statusBar.style.display = 'none';
    }
}
function adicionarLog(mensagem) {
    const p = document.createElement('p');
    let className = 'sys-msg';
    if (mensagem.startsWith('>'))
        className = 'user-cmd';
    else if (mensagem.startsWith('[SISTEMA]'))
        className = 'sys-msg text-yellow-400';
    else if (mensagem.startsWith('[EVENTO'))
        className = 'sys-msg text-blue-400';
    else if (mensagem.startsWith('---'))
        className = 'sys-msg text-green-400 font-bold text-center border-y border-green-900 py-2 my-4';
    p.className = className;
    p.textContent = mensagem;
    terminalScreen.appendChild(p);
    terminalScreen.scrollTop = terminalScreen.scrollHeight;
}
function verificarLevelUp() {
    if (xp >= nivel * 50) {
        nivel += 1;
        hp = 100;
        adicionarLog(`[SISTEMA] UPGRADE CONCLUÍDO! Nível ${nivel} alcançado. Integridade neural restaurada a 100%.`);
        atualizarStatusDOM();
    }
}
function renderizarControles() {
    controlPanel.innerHTML = '';
    if (fase === 'criacao_nome') {
        controlPanel.innerHTML = `
      <div class="input-wrapper">
        <input type="text" id="input-nome" class="neon-input" placeholder="DIGITE SEU NOME DE OPERADOR..." autofocus autocomplete="off" />
      </div>
    `;
        const inputNome = document.getElementById('input-nome');
        inputNome.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && inputNome.value.trim() !== '') {
                nome = inputNome.value.trim();
                adicionarLog(`> ${nome}`);
                adicionarLog(`Identidade confirmada: ${nome}. De qual território você opera?`);
                opcoesAtuais = [
                    { id: 'A', texto: 'Zona Sul (Acesso corporativo)' },
                    { id: 'B', texto: 'Zona Leste (Mercado clandestino)' },
                    { id: 'C', texto: 'Centro (Fluxo de dados)' }
                ];
                fase = 'criacao_ter';
                renderizarControles();
            }
        });
    }
    else if (fase === 'criacao_ter' || (fase === 'jogando' && hp > 0)) {
        const btnGrid = document.createElement('div');
        btnGrid.className = 'button-grid';
        opcoesAtuais.forEach(opcao => {
            const btn = document.createElement('button');
            btn.className = 'neon-button';
            btn.innerHTML = `<span class="btn-id">[${opcao.id}] <span class="kbd-hint">KBD</span></span> ${opcao.texto}`;
            btn.onclick = () => {
                if (fase === 'criacao_ter') {
                    handleEscolhaTerritorio(opcao.id, opcao.texto);
                }
                else {
                    processarEscolha(opcao.id);
                }
            };
            btnGrid.appendChild(btn);
        });
        controlPanel.appendChild(btnGrid);
    }
    else if (hp <= 0 && fase !== 'fim') {
        const btnGrid = document.createElement('div');
        btnGrid.className = 'button-grid';
        const btn = document.createElement('button');
        btn.className = 'neon-button error';
        btn.textContent = 'CRITICAL ERROR: NEURAL LINK SEVERED [SHUTDOWN]';
        btn.onclick = () => processarEscolha('MORTO');
        btnGrid.appendChild(btn);
        controlPanel.appendChild(btnGrid);
    }
}
function sortearEventoContextual(episodio) {
    if (Math.random() > 0.45)
        return { texto: '', deltaRep: 0, deltaHp: 0, deltaXp: 0, tipo: 'neutro' };
    let evento = null;
    const roll = Math.random();
    if (episodio <= 3) {
        if (roll < 0.3)
            evento = { texto: "Uma falha no firewall da NakaCorp facilitou seu acesso. Brecha aproveitada.", deltaRep: 1, deltaHp: 0, deltaXp: 20, tipo: 'bonus' };
        else if (roll < 0.6)
            evento = { texto: "Um drone de patrulha passou rente a você. Arranhão leve, mas o alerta foi ativado.", deltaRep: 0, deltaHp: -15, deltaXp: 0, tipo: 'penalidade' };
        else
            evento = { texto: "Chuva ácida intensa cobre a cidade. Visibilidade reduzida, mas os sensores também falham.", deltaRep: 0, deltaHp: 0, deltaXp: 5, tipo: 'neutro' };
    }
    else if (episodio <= 6) {
        if (roll < 0.3)
            evento = { texto: "Você hackeou um terminal de cura clandestino nas vielas. Integridade restaurada.", deltaRep: 0, deltaHp: 30, deltaXp: 15, tipo: 'bonus' };
        else if (roll < 0.6)
            evento = { texto: "Serrano rastreou seu ping. Um disparo de plasma passou de raspão — reputação abalada.", deltaRep: -1, deltaHp: -25, deltaXp: 10, tipo: 'penalidade' };
        else
            evento = { texto: "Apagão na região central. Ambos os lados ficam às cegas por alguns minutos.", deltaRep: 0, deltaHp: 0, deltaXp: 5, tipo: 'neutro' };
    }
    else {
        if (roll < 0.4)
            evento = { texto: "Sua rede de contatos enviou dados encriptados com informações vitais para a missão.", deltaRep: 1, deltaHp: 0, deltaXp: 30, tipo: 'bonus' };
        else if (roll < 0.8)
            evento = { texto: "Sobrecarga neural severa. O estresse acumulado dos sistemas começa a cobrar seu preço.", deltaRep: 0, deltaHp: -20, deltaXp: 0, tipo: 'penalidade' };
        else
            evento = { texto: "Um falso positivo nos radares corporativos desviou a atenção dos agentes por tempo suficiente.", deltaRep: 0, deltaHp: 0, deltaXp: 10, tipo: 'neutro' };
    }
    if (evento) {
        adicionarLog(`[EVENTO ALEATÓRIO] ${evento.texto}`);
        return evento;
    }
    return { texto: '', deltaRep: 0, deltaHp: 0, deltaXp: 0, tipo: 'neutro' };
}
function processarEscolha(escolhaId) {
    if (hp <= 0 && fase !== 'fim') {
        finalizarJogo(reputacao, hp);
        return;
    }
    adicionarLog(`> ${escolhaId}`);
    let deltaRepOpcao = 0;
    let deltaHpOpcao = 0;
    let deltaXpOpcao = 0;
    if (episodioAtual === 1) {
        if (passoInterno === 1) {
            if (escolhaId === 'A') {
                adicionarLog("Você foi ao armazém abandonado. Local seguro, sem câmeras. O contato apareceu na hora marcada e entregou o arquivo sem falar uma palavra.");
                deltaRepOpcao = 2;
                deltaXpOpcao = 20;
            }
            else {
                adicionarLog("Você foi à cafeteria do Centro. Arriscado, mas movimentado o suficiente para não levantar suspeitas. O contato se sentou na mesa ao lado e deslizou o chip discretamente.");
                deltaRepOpcao = 1;
                deltaXpOpcao = 10;
            }
            opcoesAtuais = [{ id: 'A', texto: 'Guardar no servidor seguro' }, { id: 'B', texto: 'Destruir agora' }];
            passoInterno = 2;
        }
        else {
            if (escolhaId === 'A') {
                adicionarLog("Arquivo criptografado e armazenado no servidor seguro. Boa alavanca para negociações futuras.");
                deltaRepOpcao = 2;
            }
            else {
                adicionarLog("Arquivo destruído. Menos risco imediato, mas você abriu mão de uma carta importante.");
                deltaRepOpcao = 1;
            }
            iniciarEpisodio2();
        }
    }
    else if (episodioAtual === 2) {
        if (passoInterno === 1) {
            if (escolhaId === 'A') {
                adicionarLog("Você foi sozinho de madrugada. Cortou a energia bruta do setor para desativar os sensores. Funcionou, mas deixou marcas no grid.");
                deltaRepOpcao = 2;
                deltaHpOpcao = -10;
            }
            else {
                adicionarLog("Inês cobriu você com acesso remoto aos painéis. Entrada limpa, sem alarmes. Você deve um favor a ela.");
                deltaRepOpcao = 1;
            }
            opcoesAtuais = [{ id: 'A', texto: 'Cópia completa dos dados' }, { id: 'B', texto: 'Extração parcial e rápida' }];
            passoInterno = 2;
        }
        else {
            if (escolhaId === 'A') {
                adicionarLog("Você forçou a cópia completa. O sensor de integridade disparou no último segundo. A fuga foi tensa — corredores, saltos, tiro raspando na parede.");
                deltaRepOpcao = 2;
                deltaHpOpcao = -20;
                deltaXpOpcao = 40;
            }
            else {
                adicionarLog("Extração parcial. Você saiu limpo, sem deixar rastro. Os dados são incompletos, mas você ainda está inteiro.");
                deltaRepOpcao = 1;
                deltaXpOpcao = 20;
            }
            iniciarEpisodio3();
        }
    }
    else if (episodioAtual === 3) {
        if (escolhaId === 'A') {
            adicionarLog("Você entregou o arquivo à Rennick. Ela recebeu sem dar explicações. Você ganhou proteção, mas perdeu o controle da informação.");
            deltaRepOpcao = 1;
        }
        else if (escolhaId === 'B') {
            adicionarLog("Você queimou tudo e sumiu por três dias. Quando voltou, o rastro havia desaparecido. Ninguém te procurou — pelo menos por enquanto.");
            deltaRepOpcao = 2;
            deltaHpOpcao = 30;
        }
        else {
            adicionarLog("Você vazou o arquivo para jornalistas independentes. A cidade inteira leu em 24 horas. Agora você é o alvo número um de três corporações.");
            deltaRepOpcao = 3;
            deltaXpOpcao = 50;
        }
        iniciarEpisodio4();
    }
    else if (episodioAtual === 4) {
        if (escolhaId === 'A') {
            adicionarLog("Você confrontou Nakamura no bunker. Ele estava esperando — e te ofereceu um pendrive com dados que valem mais do que tudo que você viu até agora.");
            deltaRepOpcao = 3;
            deltaXpOpcao = 30;
        }
        else if (escolhaId === 'B') {
            adicionarLog("Você se infiltrou na torre sem ser visto. Acesso aos servidores principais em silêncio total. Missão limpa.");
            deltaRepOpcao = 2;
            deltaXpOpcao = 20;
        }
        else {
            adicionarLog("Você acionou o colapso da rede local. Os sistemas caíram em cascata. Ninguém sabia de onde veio o ataque.");
            deltaRepOpcao = 2;
        }
        iniciarEpisodio5();
    }
    else if (episodioAtual === 5) {
        if (escolhaId === 'A') {
            adicionarLog("Você destruiu os servidores com uma sobrecarga direcionada. Os dados se foram para sempre — junto com qualquer prova contra você.");
            deltaRepOpcao = 1;
        }
        else if (escolhaId === 'B') {
            adicionarLog("Você assumiu o controle do sistema. Acesso total às comunicações internas. Uma posição de poder que ninguém esperava.");
            deltaRepOpcao = 2;
            deltaXpOpcao = 40;
        }
        else {
            adicionarLog("Você copiou tudo e redistribuiu em um servidor fantasma. Ninguém sabe onde está — só você tem o endereço.");
            deltaRepOpcao = 3;
        }
        iniciarEpisodio6();
    }
    else if (episodioAtual === 6) {
        if (escolhaId === 'A') {
            adicionarLog("0xLis apagou seu rastro com precisão cirúrgica. Custou caro, mas agora você é um fantasma perfeito na rede.");
            deltaRepOpcao = 2;
        }
        else if (escolhaId === 'B') {
            adicionarLog("Você tentou fazer sozinho. O resultado foi imperfeito — ainda há fragmentos de log que podem ser rastreados por alguém determinado.");
            deltaRepOpcao = 1;
            deltaHpOpcao = -10;
        }
        else {
            adicionarLog("Você criou uma identidade paralela completa. Novo nome, novo histórico, nova rota de acesso. Quem era você antes?");
            deltaRepOpcao = 3;
            deltaXpOpcao = 30;
        }
        iniciarEpisodio7();
    }
    else if (episodioAtual === 7) {
        if (escolhaId === 'A') {
            adicionarLog("Você aceitou a proposta de Rennick. Proteção garantida, mas a um custo: você agora trabalha para ela.");
            deltaRepOpcao = 1;
        }
        else if (escolhaId === 'B') {
            adicionarLog("Você se aliou aos Comuns. Uma escolha arriscada — mas eles acreditam no que você fez. E isso conta.");
            deltaRepOpcao = 3;
        }
        else {
            adicionarLog("Você jogou os dois lados ao mesmo tempo. Funcionou por um tempo, até as rachaduras começarem a aparecer.");
            deltaRepOpcao = 2;
            deltaHpOpcao = -15;
        }
        iniciarEpisodio8();
    }
    else if (episodioAtual === 8) {
        if (escolhaId === 'A') {
            adicionarLog("Você publicou tudo simultaneamente em todas as redes. Caos global em menos de uma hora. Impossível conter.");
            deltaRepOpcao = 3;
            deltaXpOpcao = 60;
        }
        else if (escolhaId === 'B') {
            adicionarLog("Você usou o arquivo como moeda de troca. Negociou imunidade e saída segura. Pragmático até o fim.");
            deltaRepOpcao = 2;
        }
        else {
            adicionarLog("Você silenciou o arquivo para sempre. A verdade foi enterrada — mas você ainda está vivo e livre.");
            deltaRepOpcao = 1;
        }
        iniciarEpisodio9();
    }
    else if (episodioAtual === 9) {
        if (escolhaId === 'A') {
            adicionarLog("Você desapareceu sem deixar rastro. Novo rosto, nova cidade, nova vida. Ninguém vai te encontrar.");
            deltaRepOpcao = 2;
        }
        else if (escolhaId === 'B') {
            adicionarLog("Você deixou um manifesto público com tudo que sabia. Em 48 horas, seu nome estava em todos os terminais da cidade.");
            deltaRepOpcao = 3;
        }
        else {
            adicionarLog("Você se entregou às autoridades com as provas em mãos. Alguns chamaram de traição. Outros chamaram de coragem.");
            deltaRepOpcao = 1;
        }
    }
    const evts = sortearEventoContextual(episodioAtual);
    reputacao = Math.max(0, reputacao + deltaRepOpcao + evts.deltaRep);
    hp = Math.min(100, hp + deltaHpOpcao + evts.deltaHp);
    xp += deltaXpOpcao + evts.deltaXp;
    verificarLevelUp();
    atualizarStatusDOM();
    renderizarControles();
    if (episodioAtual === 9) {
        finalizarJogo(reputacao, hp);
    }
}
function iniciarEpisodio1() { episodioAtual = 1; passoInterno = 1; adicionarLog("--- EP.1: CONTATO INICIAL ---"); adicionarLog("Uma mensagem criptografada chegou há três minutos. Você tem um arquivo que não deveria existir. O contato quer se encontrar. Onde?"); opcoesAtuais = [{ id: 'A', texto: 'Armazém abandonado na Zona Sul' }, { id: 'B', texto: 'Cafeteria movimentada no Centro' }]; }
function iniciarEpisodio2() { episodioAtual = 2; passoInterno = 1; adicionarLog("--- EP.2: DENTRO DO SISTEMA ---"); adicionarLog("O arquivo aponta para um servidor físico da NakaCorp. Você precisa entrar no prédio e extrair os dados. Como você vai fazer isso?"); opcoesAtuais = [{ id: 'A', texto: 'Entrar sozinho de madrugada' }, { id: 'B', texto: 'Entrar com suporte remoto de Inês' }]; }
function iniciarEpisodio3() { episodioAtual = 3; passoInterno = 1; adicionarLog("--- EP.3: A FRATURA ---"); adicionarLog("Você tem os dados. O que está dentro muda tudo — contratos ilegais, nomes conhecidos, provas de algo que não deveria ter acontecido. O que você faz?"); opcoesAtuais = [{ id: 'A', texto: 'Entregar o arquivo à Rennick' }, { id: 'B', texto: 'Queimar tudo e sumir' }, { id: 'C', texto: 'Vazar para jornalistas independentes' }]; }
function iniciarEpisodio4() { episodioAtual = 4; adicionarLog("--- EP.4: SEM RETORNO ---"); adicionarLog("O nome de Nakamura aparece em cada linha dos documentos. Ele sabe que você sabe. Antes que ele tome a iniciativa, você precisa agir."); opcoesAtuais = [{ id: 'A', texto: 'Confrontar Nakamura no bunker' }, { id: 'B', texto: 'Infiltrar silenciosamente a torre' }, { id: 'C', texto: 'Acionar colapso da rede local' }]; }
function iniciarEpisodio5() { episodioAtual = 5; adicionarLog("--- EP.5: O ÚLTIMO CÓDIGO ---"); adicionarLog("Os servidores centrais da NakaCorp estão ao seu alcance. Você tem uma janela de três minutos. O que você faz com esse acesso?"); opcoesAtuais = [{ id: 'A', texto: 'Destruir os servidores' }, { id: 'B', texto: 'Assumir o controle do sistema' }, { id: 'C', texto: 'Copiar tudo e desaparecer' }]; }
function iniciarEpisodio6() { episodioAtual = 6; adicionarLog("--- EP.6: FANTASMA NA REDE ---"); adicionarLog("Seu rastro digital ainda existe. Se os agentes corporativos investigarem fundo, vão te encontrar. Você precisa sumir da rede — agora."); opcoesAtuais = [{ id: 'A', texto: 'Contratar 0xLis para apagar tudo' }, { id: 'B', texto: 'Fazer você mesmo (resultado imperfeito)' }, { id: 'C', texto: 'Criar uma identidade paralela completa' }]; }
function iniciarEpisodio7() { episodioAtual = 7; adicionarLog("--- EP.7: ALIANÇA TÓXICA ---"); adicionarLog("Dois grupos querem você do lado deles. Rennick oferece proteção e recursos. Os Comuns oferecem causa e lealdade. Ou você pode tentar usar os dois."); opcoesAtuais = [{ id: 'A', texto: 'Aceitar a aliança com Rennick' }, { id: 'B', texto: 'Se juntar aos Comuns' }, { id: 'C', texto: 'Jogar os dois lados ao mesmo tempo' }]; }
function iniciarEpisodio8() { episodioAtual = 8; adicionarLog("--- EP.8: O ARQUIVO REAL ---"); adicionarLog("O arquivo que você carrega é maior do que pensava. Dentro dele há provas de um esquema que vai além da NakaCorp. O que você faz com essa bomba?"); opcoesAtuais = [{ id: 'A', texto: 'Publicar tudo simultaneamente em todas as redes' }, { id: 'B', texto: 'Usar como moeda de troca por imunidade' }, { id: 'C', texto: 'Destruir o arquivo definitivamente' }]; }
function iniciarEpisodio9() { episodioAtual = 9; adicionarLog("--- EP.9: VEREDITO FINAL ---"); adicionarLog("Tudo chegou ao fim. A cidade continua. Os corporativos continuam. Mas você tem uma escolha sobre como sair dessa história."); opcoesAtuais = [{ id: 'A', texto: 'Desaparecer sem deixar rastro' }, { id: 'B', texto: 'Publicar um manifesto público' }, { id: 'C', texto: 'Se entregar com todas as provas' }]; }
function handleEscolhaTerritorio(id, texto) {
    const parts = texto.split(' ');
    territorio = `${parts[0]} ${parts[1]}`;
    adicionarLog(`> Território estabelecido: ${texto}`);
    fase = 'jogando';
    atualizarStatusDOM();
    iniciarEpisodio1();
    renderizarControles();
}
function finalizarJogo(repFinal, hpFinal) {
    fase = 'fim';
    opcoesAtuais = [];
    atualizarStatusDOM();
    renderizarControles();
    adicionarLog("--- CONEXÃO ENCERRADA ---");
    adicionarLog(`REPUTAÇÃO FINAL: ${repFinal} pts`);
    if (hpFinal <= 0) {
        adicionarLog("STATUS: LINK NEURAL ROMPIDO. VOCÊ FOI ELIMINADO. A Quebrada não perdoa quem perde o fio.");
    }
    else if (repFinal >= 30) {
        adicionarLog("FINAL: MESTRE OCULTO. Você desapareceu com a verdade intacta. Ninguém sabe onde você está — e isso é exatamente como você queria.");
    }
    else if (repFinal >= 22) {
        adicionarLog("FINAL: REI DO SISTEMA. Você acumulou poder suficiente para nunca mais precisar esconder. A cidade te teme ou te respeita — tanto faz.");
    }
    else if (repFinal >= 14) {
        adicionarLog("FINAL: FANTASMA FUNCIONAL. Você sobreviveu. Não foi bonito, mas ainda está na rede, operando nas sombras.");
    }
    else {
        adicionarLog("FINAL: DEV LENDÁRIO. Você apagou tudo e saiu sem nada. Vitória moral, derrota técnica. A consciência está limpa.");
    }
}
function iniciarJogo() {
    adicionarLog(`CÓDIGO DA QUEBRADA 2077 v2.0`);
    adicionarLog(`[SISTEMA] Iniciando conexão neural...`);
    adicionarLog(`Bem-vindo à rede. Qual é a sua identificação, operador?`);
    atualizarStatusDOM();
    renderizarControles();
}
window.addEventListener('keydown', (e) => {
    if (fase === 'criacao_nome')
        return;
    const tecla = e.key.toUpperCase();
    const opcaoEncontrada = opcoesAtuais.find(opt => opt.id === tecla);
    if (opcaoEncontrada) {
        if (fase === 'criacao_ter') {
            handleEscolhaTerritorio(opcaoEncontrada.id, opcaoEncontrada.texto);
        }
        else if (fase === 'jogando') {
            processarEscolha(opcaoEncontrada.id);
        }
    }
});
iniciarJogo();
