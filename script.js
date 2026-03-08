let counts = 0;

function increase(){
    counts++;
    document.getElementById('counter').innerHTML = counts;
    counter.style.color = 'green';

}

function decrease(){
    counts--;
    document.getElementById('counter').innerHTML = counts;
    counter.style.color = 'blue';
}


function reset(){
    counts=0;
    document.getElementById('counter').innerHTML = counts;
    counter.style.color = 'red';

}



//dark mode
function darkMode(){
    let dark = document.body;
    dark.classList.toggle('dark-mode')
}



//Greeting App
const hour = new Date().getHours()

let greetings;
if (hour < 12) {
    greetings = 'Good Morning';
}else if (hour < 18)  {
    greetings = 'Good Afternoon';
}else {
    greetings = 'Good Evening';
}
document.getElementById('greeting').innerHTML = greetings;