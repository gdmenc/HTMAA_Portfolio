// ASCII banner for "How to Make (almost) Anything"
const asciiBanner = [
" __    __    ______   ____    __    ____    .___________.  ______      .___  ___.      ___       __  ___  _______ ",
"|  |  |  |  /  __  \\  \\   \\  /  \\  /   /    |           | /  __  \\     |   \\/   |     /   \\     |  |/  / |   ____|",
"|  |__|  | |  |  |  |  \\   \\/    \\/   /     `---|  |----`|  |  |  |    |  \\  /  |    /  ^  \\    |  '  /  |  |__   ",
"|   __   | |  |  |  |   \\            /          |  |     |  |  |  |    |  |\\/|  |   /  /_\\  \\   |    <   |   __|  ",
"|  |  |  | |  `--'  |    \\    /\\    /           |  |     |  `--'  |    |  |  |  |  /  _____  \\  |  .  \\  |  |____ ",
"|__|  |__|  \\______/      \\__/  \\__/            |__|      \\______/     |__|  |__| /__/     \\__\\ |__|\\__\\ |_______|",
"                                                                                                                  ",
"  ___     ___       __      .___  ___.   ______        _______.___________.___                                    ",
" /  /    /   \\     |  |     |   \\/   |  /  __  \\      /       |           |\\  \\                                   ",
"|  |    /  ^  \\    |  |     |  \\  /  | |  |  |  |    |   (----`---|  |----` |  |                                  ",
"|  |   /  /_\\  \\   |  |     |  |\\/|  | |  |  |  |     \\   \\       |  |      |  |                                  ",
"|  |  /  _____  \\  |  `----.|  |  |  | |  `--'  | .----)   |      |  |      |  |                                  ",
"|  | /__/     \\__\\ |_______||__|  |__|  \\______/  |_______/       |__|      |  |                                  ",
" \\__\\                                                                      /__/                                   ",
"     ___      .__   __. ____    ____ .___________. __    __   __  .__   __.   _______                             ",
"    /   \\     |  \\ |  | \\   \\  /   / |           ||  |  |  | |  | |  \\ |  |  /  _____|                            ",
"   /  ^  \\    |   \\|  |  \\   \\/   /  `---|  |----`|  |__|  | |  | |   \\|  | |  |  __                              ",
"  /  /_\\  \\   |  . `  |   \\_    _/       |  |     |   __   | |  | |  . `  | |  | |_ |                             ",
" /  _____  \\  |  |\\   |     |  |         |  |     |  |  |  | |  | |  |\\   | |  |__| |                             ",
"/__/     \\__\\ |__| \\__|     |__|         |__|     |__|  |__| |__| |__| \\__|  \\______|                             ",
"                                                                                                                  "
];

asciiBanner.forEach(line => console.log(line));

// Current directory state
let currentDirectory = '~/home/HTMAA';
const textFiles = [
    'about','week1','week2','week3','week4','week5','week6',
    'week7','week8','week9','week10','week11','week12'
];

// Folder where HTML fragments live
const contentPath = 'content/';

// Initialize terminal commands
const commands = {
    help() {
        this.echo('Available commands:');
        this.echo('  ls           - List directory contents');
        this.echo('  pwd          - Print working directory');
        this.echo('  clear        - Clear terminal');
        this.echo('  whoami       - Display current user');
        this.echo('  date         - Show current date and time');
        this.echo('  cat <file>   - Display file contents (text + images)');
        this.echo('  help         - Show this help message');
    },
    ls() {
        if (currentDirectory === '~/home/HTMAA') {
            this.echo(textFiles.join(' '));
        } else {
            this.echo(`No further directories inside ${currentDirectory}`);
        }
    },
    pwd() {
        this.echo(currentDirectory);
    },
    whoami() {
        this.echo('guest');
    },
    date() {
        this.echo(new Date().toString());
    },
    cd(directory) {
        if (!directory || directory === '..') {
            currentDirectory = '~/home/HTMAA';
        } else if (textFiles.includes(directory)) {
            currentDirectory = `~/home/HTMAA/${directory}`;
        } else {
            this.echo(`cd: ${directory}: No such file or directory`);
        }
    },
    cat(filename) {
        if (!filename) {
            this.echo('cat: missing file operand');
            return;
        }
        if (!textFiles.includes(filename)) {
            this.echo(`cat: ${filename}: No such file or directory`);
            return;
        }

        // Fetch the HTML fragment dynamically
        fetch(`${contentPath}${filename}.html`)
            .then(res => {
                if (!res.ok) throw new Error('File not found');
                return res.text();
            })
            .then(html => {
                // Create a temporary container to extract text
                const temp = document.createElement('div');
                temp.innerHTML = html;

                // Display text content in terminal
                this.echo(temp.innerText);

                // Render images below terminal
                const images = temp.querySelectorAll('img');
                images.forEach(img => {
                    const imgEl = document.createElement('img');
                    imgEl.src = img.src;
                    imgEl.style.maxWidth = '300px';
                    imgEl.style.display = 'block';
                    imgEl.style.margin = '5px 0';
                    document.body.appendChild(imgEl);
                });
            })
            .catch(err => this.echo(`cat: ${filename}: ${err.message}`));
    }
};

// Initialize terminal
const term = $('body').terminal(commands, {
    greetings: false,
    prompt: () => `[[;#4e9a06;]guest@][[;#4e9a06;]gdmen_htmaa]:[[;#3465a4;]${currentDirectory}]$  `,
    name: 'htmaa-terminal',
    height: '100vh',
    width: '100%',
    checkArity: false,
    completion(string, callback) {
        const suggestions = ['help','ls','cd','pwd','whoami','date','cat','clear',...textFiles];
        callback(suggestions.filter(s => s.startsWith(string)));
    }
});

// Display banner and welcome message
term.echo(asciiBanner);
term.echo('Welcome to my HTMAA website!');
term.echo('Type "help" to see available commands or "cat about" to start exploring.');
term.echo('');
