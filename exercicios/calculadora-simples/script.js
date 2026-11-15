const visor = document.getElementById('visor') 
// ---- const visor ----
// Criamos uma variável que guarda a referência a esse elemento.
//  Sempre que alterarmos visor.value, a tela atualizará instantaneamente.

function adicionarCaractere(valor){

    visor.value += valor;
}
// --- visor.value pega o texto que está escrito dentro do <input>.
// --- Se o visor contiver "5" e o usuário clicar no +, a instrução visor.value += '+' equivale a:
// --- $$\text{visor.value} = \text{visor.value} + \text{'+'}$$
// --- Como são textos (strings), o sinal de + realiza uma concatenação (junção de texto), transformando "5" em "5+".

 function limparVisor(){
    visor.value = '';
}
// --- Atribuímos uma string vazia '' à propriedade .value. Isso apaga tudo o que estava escrito.

 function calcularResultado(){
     try {
        if (visor.value !== ''){ 

            visor.value = eval(visor.value)
        }
        // --- O que é a função eval()? ---
        // --- A função eval() pega uma frase em formato de texto contendo operações matemáticas (por exemplo: "15 / 3") e a executa diretamente como código JavaScript. O retorno dessa execução é o valor 5, que substitui a conta na tela.
    } catch (erro) {
        visor.value = 'Erro'
        setTimeout(limparVisor, 1500)
    }
    // --- Tratamento de Erros: try...catch --- 
    // --- try { ... }: O JavaScript tenta executar as instruções normais de cálculo.
    // --- catch (erro) { ... }: Se o usuário apertar = com uma conta incompleta ou errada (ex: "5++" ou "8*"), o eval() lançará um erro de sintaxe. Em vez de travar o programa ou exibir uma mensagem genérica no console, o fluxo entra no catch, escreve 'Erro' no visor e aguarda 1,5 segundo (setTimeout) antes de limpar o visor automaticamente.
}