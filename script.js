const baseInput = document.getElementById('base-servings');
const valorFinal = document.getElementById('target-servings');
const conversorRegrade3 = document.getElementById('multiplier-badge');
const listaDeIngredientes = document.getElementById('ingredients-list');
const calcBtn = document.getElementById('calc-btn');
function calculateConversion() {
    const basePeople = parseFloat(baseInput.value) || 1;
    const targetPeople = parseFloat(valorFinal.value) || 1;
    
    const conta = targetPeople / basePeople;

    conversorRegrade3.textContent = `x ${conta.toFixed(2)}`;
    conversorRegrade3.classList.remove('pulse');
    void conversorRegrade3.offsetWidth; 
    conversorRegrade3.classList.add('pulse');

    const rows = document.querySelectorAll('.ingredient-row');

    rows.forEach(row => {
        
        const baseQtInput = row.querySelector('.qty-base');
        const resultSpan = row.querySelector('.qty-result');
        
        const valorBase = parseFloat(baseQtInput.value);

        if (valorBase) {
           
            let finalValue = valorBase * conta;

           
            let displayValue = Math.round(finalValue);
            
            
            if (displayValue < 1 && valorBase > 0) displayValue = 1;

            
            resultSpan.textContent = displayValue;
        } else {
            resultSpan.textContent = "---";
        }
    });
}


calcBtn.addEventListener('click', calculateConversion);


function addIngredient() {
    const div = document.createElement('div');
    div.className = 'ingredient-row';
    
    div.innerHTML = `
        <input type="number" class="qty-base" placeholder="0">
        <span class="row-arrow">➔</span>
        <span class="qty-result">---</span>
        <input type="text" class="unit" placeholder="un">
        <input type="text" class="name" placeholder="Ingrediente">
        <button class="remove-btn" onclick="removeRow(this)">×</button>
    `;
    listaDeIngredientes.appendChild(div);
}

function removeRow(btn) {
    btn.parentElement.remove();
}