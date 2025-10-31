let currentExpression = '';

function appendNumber(number) {
    currentExpression += number;
    document.getElementById('result').value = currentExpression;
}

function appendOperator(operator) {
    currentExpression += ` ${operator} `;
    document.getElementById('result').value = currentExpression;
}

function calculateResult() {
    try {
        currentExpression = eval(currentExpression.replace(/÷/g, '/').replace(/×/g, '*').replace(/%/g, '$/100'));
        document.getElementById('result').value = currentExpression;
    } catch {
        document.getElementById('result').value = 'Error';
    }
}

function backspace() {
  currentExpression = currentExpression.slice(0, -1);
  document.getElementById('result').value = currentExpression;
}

function clearResult() {
    currentExpression = '';
    document.getElementById('result').value = '';
}