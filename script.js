 var root = document.querySelector(':root');

var inputs = document.querySelectorAll('input');

inputs.forEach(input => input.addEventListener('input',changeValue));


function changeValue(){
    let sizing = this.dataset.sizing || "";
    root.style.setProperty(`--${this.name}`,`${this.value}${sizing}` );
    
    root.style.setProperty('--base',`${this.value}`);
} 

