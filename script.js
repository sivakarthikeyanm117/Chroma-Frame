/*  var root = document.querySelector(':root');

var inputs = document.querySelectorAll('input');

inputs.forEach(input => input.addEventListener('input',changeValue));


function changeValue(){
    let sizing = this.dataset.sizing || "";
    root.style.setProperty(`--${this.name}`,`${this.value}${sizing}` );
    
    root.style.setProperty('--base',`${this.value}`);
}  */

var inputs = document.querySelectorAll("input");

function Update(){
    let sizing = this.dataset.sizing || "";
    document.documentElement.style.setProperty(`--${this.name}`,this.value);
    document.documentElement.style.setProperty(`--${this.name}`,this.value+sizing);
    document.documentElement.style.setProperty(`--${this.name}`,this.value+sizing);
}
inputs.forEach(input=> input.addEventListener('change',Update));
inputs.forEach(input=> input.addEventListener('mousemove',Update));