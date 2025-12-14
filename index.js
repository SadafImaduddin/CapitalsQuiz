
const button = document.querySelector('.btn');
const answers = document.querySelectorAll('.answer');
const reset = document.querySelector('.reset');

button.addEventListener('click', function(e){
    e.preventDefault();
    let point = 0;
    answers.forEach(element => {
        if(element.checked) point++;
    });
    const result = document.querySelector('.result');
    result.textContent = 'result: ' + point;
    result.style.display = 'block';
    reset.style.display = 'block';

})

reset.addEventListener('click', () =>{
    answers.forEach(element => {
        element.checked = false;
    } )
})
