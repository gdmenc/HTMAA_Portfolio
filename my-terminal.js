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

// ----------------------
// Paging state
// ----------------------
let currentPagedFile = null;
let currentPageIndex = 0;
let pagedSections = [];

// Split HTML into sections by <!-- layout: ... -->
function splitIntoSections(html) {
    const rawSections = html.split(/<!--\s*layout:\s*(.+?)\s*-->/);
    const results = [];
    for (let i = 1; i < rawSections.length; i += 2) {
        results.push({
            layout: rawSections[i].trim(),
            content: rawSections[i + 1] ? rawSections[i + 1].trim() : ""
        });
    }
    return results;
}

// Render a section (either two-column or one-column)
function renderSection(layout, content, termInstance) {
    const temp = document.createElement('div');
    temp.innerHTML = content;

    if (layout === "two-column") {
        const paragraphs = [...temp.querySelectorAll('p')]
            .map(p => `<p>${p.innerHTML}</p>`).join('');
        const imgs = [...temp.querySelectorAll('img')]
            .map(img => `<img src="${img.getAttribute('src')}" style="max-width:400px; border-radius:12px; margin:5px 0;">`).join('');

        const layoutDiv = $(`
            <div style="display:flex; gap:20px; align-items:flex-start;">
                <div style="flex:1; min-width:250px;">
                    ${paragraphs}
                </div>
                <div style="flex:0 0 auto;">
                    ${imgs}
                </div>
            </div>
        `);
        termInstance.echo(layoutDiv);
    } else {
        // one-column: echo nodes in order
        [...temp.childNodes].forEach(node => {
            if (node.nodeType === Node.TEXT_NODE) {
                const trimmed = node.textContent.trim();
                if (trimmed) termInstance.echo(trimmed);
            } else if (node.tagName === 'P' || node.tagName === 'H1' || node.tagName === 'H2' || node.tagName === 'H3' || node.tagName === 'H4') {
                termInstance.echo(node.textContent);
            } else if (node.tagName === 'IMG') {
                const img = $('<img>', {
                    src: node.getAttribute('src'),
                    style: 'max-width:600px; display:block; margin:5px 0; border-radius:12px;'
                });
                termInstance.echo(img);
            } else {
                // fallback: echo outerHTML for unusual nodes
                termInstance.echo(node.outerHTML || node.textContent);
            }
        });
    }
}

// ----------------------
// Commands
// ----------------------
const commands = {
    help() {
        this.echo('Available commands:');
        this.echo('  ls           - List directory contents');
        this.echo('  pwd          - Print working directory');
        this.echo('  clear        - Clear terminal');
        this.echo('  whoami       - Display current user');
        this.echo('  date         - Show current date and time');
        this.echo('  cat <file>   - Display file contents (paged)');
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

        // Fetch fragment
        fetch(`${contentPath}${filename}.html`)
            .then(res => {
                if (!res.ok) throw new Error('File not found');
                return res.text();
            })
            .then(html => {
                pagedSections = splitIntoSections(html);
                currentPagedFile = filename;
                currentPageIndex = 0;

                // Do NOT clear the terminal (avoids banner "reset" side-effects)
                // Append the first section
                renderSection(pagedSections[0].layout, pagedSections[0].content, this);

                if (pagedSections.length > 1) {
                    this.echo("\n[Press ↓ to load more — press 'q' and Enter to quit pager]");
                } else {
                    this.echo("\n[End of file]");
                }

                // Enter a simple "pager" interpreter that blocks other commands.
                // While in this interpreter, only 'q' will exit; other commands show a hint.
                const parentTerm = this;
                this.push(function (command, pushedTerm) {
                    const cmd = (command || "").trim().toLowerCase();
                    if (cmd === 'q' || cmd === 'quit') {
                        // exit pager
                        currentPagedFile = null;
                        currentPageIndex = 0;
                        pagedSections = [];
                        pushedTerm.pop();
                        return;
                    }
                    // any other typed command during pager is not executed
                    pushedTerm.echo("[Pager active] Use ↓ to load more, or type 'q' then Enter to quit pager.");
                }, {
                    prompt: '' // empty prompt gives the "hang" feel
                });

            })
            .catch(err => {
                this.echo(`cat: ${filename}: ${err.message}`);
            });
    }
};

// ----------------------
// Terminal init
// ----------------------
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

// Display banner and welcome message (only once, at init)
term.echo(asciiBanner);
term.echo('Welcome to my HTMAA website!');
term.echo('Type "help" to see available commands or "cat about" to start exploring.');
term.echo('');

// ----------------------
// Global key handlers for paging
// ----------------------
$(document).on("keydown", function (e) {
    if (!currentPagedFile || pagedSections.length === 0) return;

    // intercept arrow keys while pager is active
    if (e.key === "ArrowDown") {
        e.preventDefault();
        if (currentPageIndex < pagedSections.length - 1) {
            currentPageIndex++;
            renderSection(pagedSections[currentPageIndex].layout, pagedSections[currentPageIndex].content, term);
            if (currentPageIndex === pagedSections.length - 1) {
                term.echo("\n[End of file — type 'q' and Enter to exit pager]");
            }
        } else {
            term.echo("\n[End of file — type 'q' and Enter to exit pager]");
        }
    } else if (e.key === "ArrowUp") {
        e.preventDefault();
        // Rewinding is not enabled (avoids clearing/re-render complexity).
        term.echo("[Pager] Rewind not supported in this build. Type 'q' then Enter to quit and re-open if you want to restart reading.");
    }
});
