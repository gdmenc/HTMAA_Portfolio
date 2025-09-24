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
const weekDirectories = ['about', 'week1', 'week2', 'week3', 'week4', 'week5', 'week6', 'week7', 'week8', 'week9', 'week10', 'week11', 'week12'];

// Command implementations
const commands = {
    help: function() {
        this.echo('Available commands:');
        this.echo('  ls           - List directory contents');
        this.echo('  cd <dir>     - Change directory (try: cd week1, cd week2, etc.)');
        this.echo('  pwd          - Print working directory');
        this.echo('  clear        - Clear terminal');
        this.echo('  whoami       - Display current user');
        this.echo('  date         - Show current date and time');
        this.echo('  cat <file>   - Display file contents');
        this.echo('  tree         - Show directory structure');
        this.echo('  help         - Show this help message');
    },
    
    ls: function() {
        if (currentDirectory === '~/home/HTMAA') {
            this.echo('about/ week1/  week2/  week3/  week4/  week5/  week6/  week7/  week8/  week9/  week10/  week11/  week12/');
        } else {
            const weekNum = currentDirectory.split('/').pop().replace('week', '');
            this.echo(`Week ${weekNum} contents:`);
            this.echo('  project_files/');
            this.echo('  documentation/');
            this.echo('  images/');
            this.echo('  README.md');
        }
    },
    
    cd: function(directory) {
    if (!directory) {
        // go home
        window.location.href = '../index.html';
        return;
    }

    if (directory === '..' || directory === '../') {
        // go back to home
        window.location.href = '../index.html';
        return;
    }

    if (weekDirectories.includes(directory) || directory === 'about') {
        // navigate into that folder’s index.html
        window.location.href = `subpages/${directory}/index.html`;
    } else {
        this.echo(`cd: ${directory}: No such file or directory`);
    }
},
    
    pwd: function() {
        this.echo(currentDirectory);
    },
    
    whoami: function() {
        this.echo('guest');
    },
    
    date: function() {
        const now = new Date();
        this.echo(now.toString());
    },
    
    cat: function(filename) {
        if (!filename) {
            this.echo('cat: missing file operand');
            return;
        }
        
        if (filename === 'README.md') {
            if (currentDirectory === '~/home/HTMAA') {
                this.echo('# How to Make (almost) Anything');
                this.echo('');
                this.echo('Welcome to my HTMAA portfolio! This is a terminal-based interface');
                this.echo('where you can explore my weekly projects and documentation.');
                this.echo('');
                this.echo('## Navigation:');
                this.echo('- Use "cd week1", "cd week2", etc. to explore each week');
                this.echo('- Use "ls" to see what\'s in the current directory');
                this.echo('- Use "help" to see all available commands');
                this.echo('');
                this.echo('## About HTMAA:');
                this.echo('How to Make (almost) Anything is a course that explores digital');
                this.echo('fabrication, electronics, and computational design.');
            } else {
                const weekNum = currentDirectory.split('/').pop().replace('week', '');
                this.echo(`# Week ${weekNum} - HTMAA`);
                this.echo('');
                this.echo('This week\'s content includes:');
                this.echo('- Project documentation');
                this.echo('- Design files and code');
                this.echo('- Process documentation');
                this.echo('- Final project outcomes');
                this.echo('');
                this.echo('Explore the directories to learn more about this week\'s work!');
            }
        } else {
            this.echo(`cat: ${filename}: No such file or directory`);
        }
    },
    
    tree: function() {
        this.echo('htmaa_portfolio/');
        this.echo('├── week1/');
        this.echo('│   ├── project_files/');
        this.echo('│   ├── documentation/');
        this.echo('│   ├── images/');
        this.echo('│   └── README.md');
        this.echo('├── week2/');
        this.echo('│   ├── project_files/');
        this.echo('│   ├── documentation/');
        this.echo('│   ├── images/');
        this.echo('│   └── README.md');
        this.echo('├── week3/');
        this.echo('│   ├── project_files/');
        this.echo('│   ├── documentation/');
        this.echo('│   ├── images/');
        this.echo('│   └── README.md');
        this.echo('└── ... (weeks 4-12 follow the same structure)');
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
    completion: function(string, callback) {
        const commands = ['help', 'ls', 'cd', 'pwd', 'whoami', 'date', 'cat', 'tree', 'clear'];
        const dirs = ['week1', 'week2', 'week3', 'week4', 'week5', 'week6', 'week7', 'week8', 'week9', 'week10', 'week11', 'week12'];
        const suggestions = [...commands, ...dirs];
        callback(suggestions.filter(s => s.startsWith(string)));
    }
});

// Display banner and welcome message
term.echo(asciiBanner);
term.echo('Welcome to Guillermo Mendoza Contreras\' HTMAA Portfolio!');
term.echo('Type "help" to see available commands or "cd week1" to start exploring.');
term.echo('');