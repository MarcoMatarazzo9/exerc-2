
const btnMostrar = document.getElementById('btnMostrar');
const container = document.getElementById('container');


btnMostrar.addEventListener('click', function() {

    container.innerHTML = '';
    
 
    const quadradoAzul = document.createElement('div');
    quadradoAzul.className = 'quadrado-azul';
    

    const quadradoVermelho = document.createElement('div');
    quadradoVermelho.className = 'quadrado-vermelho';
    

    quadradoAzul.appendChild(quadradoVermelho);
    
    container.appendChild(quadradoAzul);
});