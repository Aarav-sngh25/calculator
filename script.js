console.log('Calculator Loaded!')

document.body.addEventListener('keydown', (event) => {
  if(event.key === '=' || event.key === 'Enter') {
    result();
  
  } else if(event.key === 'Delete') {
    clearCalc();
  }

  if(event.key === 'x' || event.key === 'X') {
    updateCalculation(' * ');
    return;
  
  } else if(event.key === '+' || event.key === '-'|| event.key === '*' || event.key === '/') {
    updateCalculation(` ${event.key} `);
    return;
  }

  if(event.key === '1' || event.key === '2' || event.key === '3' || event.key === '4' || event.key === '5' || event.key === '6' || event.key === '7' || event.key === '8' || event.key === '9' || event.key === '.' || event.key === '0') {
  updateCalculation(`${event.key}`);
  }
});

let calculation = localStorage.getItem('calculation') || ''
updateDom();

function updateCalculation (mathExp) {
  calculation += mathExp;
  localStorage.setItem('calculation', calculation);
  updateDom();
}
function result() {
  calculation = eval(calculation);
  localStorage.setItem('calculation', calculation);
  updateDom();
}
function clearCalc() {
  calculation = ''; 
  updateDom();
  localStorage.removeItem('calculation');
  
}

function updateDom() {
  document.querySelector('.js-upd-calc').innerHTML = `${calculation}`;
}