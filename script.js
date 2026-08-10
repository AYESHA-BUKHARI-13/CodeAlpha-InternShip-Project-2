let current='0';
let previous='';
let operator=null;
const currentEl = document.getElementById('current');
const prevEl = document.getElementById('prev');
function updateDisplay(){
    currentEl.textContent = current;
    prevEl.textContent = previous && operator ? previous + ' ' + operator : '';
}
function appendNum(num){
    if(num==='.' && current.includes('.'))
        return;
    if(current==='0'&& num!=='.'){
        current=num;
    }
    else{
        current=current+num;
    }
    updateDisplay();
}
function chooseOp(op){
    if(operator!==null)
        calculate();
    previous=current;
     operator = op;  
     current = '0';   
    updateDisplay();   
}
function calculate(){
    if (operator===null || previous==='')
        return;
    const a = parseFloat(previous);
    const b = parseFloat(current);
    let result;
    if(operator === '+') result=a+b;
    if (operator ==='-') result=a-b;
    if(operator === '×') result=a*b;
    if(operator ==='÷') result = b === 0 ?'Error':a/b;
    if (operator==='%') result=a%b;
    current = result.toString();
    operator=null;
    previous='';
    updateDisplay();
}
function clearAll(){
       current='0';
       previous='';
       operator=null;
       updateDisplay();
}
function deleteLast(){
    if(current.length > 1){
        current=current.slice(0,-1);
    }
    else{
        current='0';
    }
    updateDisplay();
}
