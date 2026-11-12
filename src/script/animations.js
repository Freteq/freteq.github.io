const heroText = document.getElementById("hero-text");
const heroPara = document.getElementById("hero-paragraph");
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const menu = document.querySelector("menu");

async function heroAnimacja(){
    await heroText.animate([
        { opacity: 0, transform: 'translateY(20px)' },
        { opacity: 1, transform: 'translateY(0)' }
    ], {
        duration: 1000,
        easing: 'ease-out',
        fill: 'forwards'
    }).finished;
    
    await wait(300);

    await heroPara.animate([
        {opacity: 0, transform: 'translateY(20px)'},
        {opacity: 1, transform: 'translate(0)'}
    ],{
        duration: 1000,
        easing: 'ease-out',
        fill: 'forwards'
    }).finished;
}

let menuAnimated = false;

window.addEventListener("scroll", () => {
    if (window.scrollY > 400 && !menuAnimated) {
        document.querySelector("menu").removeAttribute("hidden");
        menuAnimated = true;

        menu.animate([
            {opacity: 0},
            {opacity: 1}
        ],{
            duration: 500,
            easing: 'ease-out',
            fill: 'forwards'
        })
    }
    else if(window.scrollY < 400 && menuAnimated){
        menuAnimated = false;
        menu.animate([
            {opacity: 1},
            {opacity: 0}
        ],{
            duration: 500,
            easing: 'ease-out',
            fill: 'forwards'
        })
    }
});

const showMenuOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            menu.hidden = false;
        }
    })
})

//===========================================

const terminal = document.querySelector('#abt-cmd-wnd');
const cursor = document.querySelector(".cursor");
const commandLine = document.querySelector(".command");
const commandAnswer = document.querySelector(".cmd-answer");

let command = "whoami";
let answer = "My name is Daniel and I'm Junior web developer specializing in Database connections and Automation with Python.\n Currently im learning web design and C++ for app development and other usages";

async function commandType(){
    for(let i = 0; i < command.length; i++){
        commandLine.textContent += command[i];
        await new Promise(resolve => setTimeout(resolve, 100));
    }
}

async function answerType(){
    for(let j = 0; j < answer.length; j++){
        commandAnswer.textContent += answer[j];
        await new Promise(resolve => setTimeout(resolve, 50));
    }
}

let animatedTerminal = false;

async function terminalAnimation(){
    animatedTerminal = true;
    await cursor.animate([
        {opacity: 1},
        {opacity: 0}
        ], {
            duration: 500,
            iterations: 10
    }).finished;
    cursor.style.display = "none";
    await commandType();
    wait(1000);
    await answerType();
}
const terminalObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting && !animatedTerminal){
            terminalAnimation()
        }
    });
});

terminalObserver.observe(terminal);
heroAnimacja();

const lista = document.querySelector('#about-list');
const elementy = lista.querySelectorAll('li');

const listObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            elementy.forEach((li, index) => {
                setTimeout(() => {
                    li.classList.add('show');
                }, index * 300);
            });

            listObserver.unobserve(lista);
        }
    });
}, {
    threshold: 0.2
});

listObserver.observe(lista);