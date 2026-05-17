let expressaoAtual = '';

function adicionar(valor) {
  expressaoAtual += valor;
  document.getElementById('expressao').textContent = expressaoAtual;
}

function limpar() {
  expressaoAtual = '';
  document.getElementById('expressao').textContent = '';
  document.getElementById('resultado').textContent = '0';
}

function calcular() {
  try {
    let resultado = eval(expressaoAtual);
    document.getElementById('resultado').textContent = resultado;
    expressaoAtual = String(resultado);
  } catch (erro) {
    document.getElementById('resultado').textContent = 'Erro';
    expressaoAtual = '';
  }
}
