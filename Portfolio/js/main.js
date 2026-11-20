
const loadScreen = document.getElementById("loadScreen");
const terminal = document.getElementById("terminal");
const musicPlayer = document.getElementById("musicPlayer");

const title = document.getElementById("terminalTitle");
const subtitle = document.getElementById("terminalSubtitle");
const user = document.getElementById("terminalUser");
const welcome = document.getElementById("welcomeText");
const status = document.getElementById("terminalStatus");
const menuOptions = document.querySelectorAll(".menuOption");
function wait(milliseconds) {
    return new Promise(resolve => setTimeout(resolve, milliseconds));
}
async function typeText(element, text, speed = 35) {
    element.textContent = "";
    for (let i = 0; i < text.length; i++) {
        element.textContent += text[i];
        await wait(speed);
    }
}
async function bootTerminal() {
    await wait(2000);
    loadScreen.hidden = true;
    terminal.hidden = false;
    await typeText(
        title,
        "ROBCO INDUSTRIES UNIFIED OPERATING SYSTEM"
    );
    await typeText(
        subtitle,
        "PERSONAL PORTFOLIO TERMINAL"
    );
    await typeText(
        user,
        "USER: XANDER MYERS"
    );
    await wait(400);
    await typeText(
        welcome,
        "WELCOME TO THE PORTFOLIO ARCHIVE"
    );
    await wait(300);
    for (const option of menuOptions) {
        option.hidden = false;
        await typeText(
            option,
            "> " + option.dataset.label
        );
        await wait(250);
    }
    await typeText(
        status,
        "> Awaiting user input..."
    );
    musicPlayer.hidden = false;
}
bootTerminal();
