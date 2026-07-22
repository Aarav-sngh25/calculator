  
 
console.log('Calculator Loaded!')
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