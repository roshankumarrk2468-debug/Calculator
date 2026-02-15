let buttons = document.querySelectorAll('button');
let inputField = document.querySelector('input');


for(let button of buttons){
    button.addEventListener('click', (event)=>{
        let buttonText = event.target.innerText;
        if(buttonText === 'AC'){
            inputField.value = ""
        }
        else if(buttonText === '='){
            try{
                inputField.value = eval(inputField.value)
            }
            catch(err){
                inputField.value = 'Invalid';
            }
        }
        else{
            inputField.value += buttonText
        }
    })
}