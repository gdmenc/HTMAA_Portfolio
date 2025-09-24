// ========================
// ASCII Banner
// ========================
const asciiBanner = [
" ██░ ██  ▒█████   █     █░   ▄▄▄█████▓ ▒█████      ███▄ ▄███▓ ▄▄▄       ██ ▄█▀▓█████ ",
"▓██░ ██▒▒██▒  ██▒▓█░ █ ░█░   ▓  ██▒ ▓▒▒██▒  ██▒   ▓██▒▀█▀ ██▒▒████▄     ██▄█▒ ▓█   ▀ ",
"▒██▀▀██░▒██░  ██▒▒█░ █ ░█    ▒ ▓██░ ▒░▒██░  ██▒   ▓██    ▓██░▒██  ▀█▄  ▓███▄░ ▒███   ",
"░▓█ ░██ ▒██   ██░░█░ █ ░█    ░ ▓██▓ ░ ▒██   ██░   ▒██    ▒██ ░██▄▄▄▄██ ▓██ █▄ ▒▓█  ▄ ",
"░▓█▒░██▓░ ████▓▒░░░██▒██▓      ▒██▒ ░ ░ ████▓▒░   ▒██▒   ░██▒ ▓█   ▓██▒▒██▒ █▄░▒████▒",
" ▒ ░░▒░▒░ ▒░▒░▒░ ░ ▓░▒ ▒       ▒ ░░   ░ ▒░▒░▒░    ░ ▒░   ░  ░ ▒▒   ▓▒█░▒ ▒▒ ▓▒░░ ▒░ ░",
" ▒ ░▒░ ░  ░ ▒ ▒░   ▒ ░ ░         ░      ░ ▒ ▒░    ░  ░      ░  ▒   ▒▒ ░░ ░▒ ▒░ ░ ░  ░",
" ░  ░░ ░░ ░ ░ ▒    ░   ░       ░      ░ ░ ░ ▒     ░      ░     ░   ▒   ░ ░░ ░    ░   ",
" ░  ░  ░    ░ ░      ░                    ░ ░            ░         ░  ░░  ░      ░  ░",
"                                                                                      ",
" ▄▄▄       ██▓     ███▄ ▄███▓ ▒█████    ██████ ▄▄▄█████▓                             ",
"▒████▄    ▓██▒    ▓██▒▀█▀ ██▒▒██▒  ██▒▒██    ▒ ▓  ██▒ ▓▒                             ",
"▒██  ▀█▄  ▒██░    ▓██    ▓██░▒██░  ██▒░ ▓██▄   ▒ ▓██░ ▒░                             ",
"░██▄▄▄▄██ ▒██░    ▒██    ▒██ ▒██   ██░  ▒   ██▒░ ▓██▓ ░                              ",
" ▓█   ▓██▒░██████▒▒██▒   ░██▒░ ████▓▒░▒██████▒▒  ▒██▒ ░                              ",
" ▒▒   ▓▒█░░ ▒░▓  ░░ ▒░   ░  ░░ ▒░▒░▒░ ▒ ▒▓▒ ▒ ░  ▒ ░░                                ",
"  ▒   ▒▒ ░░ ░ ▒  ░░  ░      ░  ░ ▒ ▒░ ░ ░▒  ░ ░    ░                                 ",
"  ░   ▒     ░ ░   ░      ░   ░ ░ ░ ▒  ░  ░  ░    ░                                    ",
"      ░  ░    ░  ░       ░       ░ ░        ░                                         ",
"                                                                                      ",
" ▄▄▄       ███▄    █▓██   ██▓▄▄▄█████▓ ██░ ██  ██▓ ███▄    █   ▄████                 ",
"▒████▄     ██ ▀█   █ ▒██  ██▒▓  ██▒ ▓▒▓██░ ██▒▓██▒ ██ ▀█   █  ██▒ ▀█▒                ",
"▒██  ▀█▄  ▓██  ▀█ ██▒ ▒██ ██░▒ ▓██░ ▒░▒██▀▀██░▒██▒▓██  ▀█ ██▒▒██░▄▄▄░                ",
"░██▄▄▄▄██ ▓██▒  ▐▌██▒ ░ ▐██▓░░ ▓██▓ ░ ░▓█ ░██ ░██░▓██▒  ▐▌██▒░▓█  ██▓                ",
" ▓█   ▓██▒▒██░   ▓██░ ░ ██▒▓░  ▒██▒ ░ ░▓█▒░██▓░██░▒██░   ▓██░░▒▓███▀▒                ",
" ▒▒   ▓▒█░░ ▒░   ▒ ▒   ██▒▒▒   ▒ ░░    ▒ ░░▒░▒░▓  ░ ▒░   ▒ ▒  ░▒   ▒                  ",
"  ▒   ▒▒ ░░ ░░   ░ ▒░▓██ ░▒░     ░     ▒ ░▒░ ░ ▒ ░░ ░░   ░ ▒░  ░   ░                  ",
"  ░   ▒      ░   ░ ░ ▒ ▒ ░░    ░       ░  ░░ ░ ▒ ░   ░   ░ ░ ░ ░   ░                  ",
"      ░  ░         ░ ░ ░               ░  ░  ░ ░           ░       ░                 ",
"                     ░ ░                                                              "
];


// Current directory state
let currentDirectory = '~/home/HTMAA';
const textFiles = [
    'about','week1','week2','week3','week4','week5','week6',
    'week7','week8','week9','week10','week11','week12'
];
const contentPath = 'content/';

// Paging config
const PAGE_SIZE = 3; // load this many sections at once initially
let currentPagedFile = null;
let currentPageIndex = 0;
let pagedSections = [];

// Split into sections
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

// Render section
function renderSection(layout, content, termInstance) {
    const temp = document.createElement('div');
    temp.innerHTML = content;
    if (layout === "two-column") {
        const paragraphs = [...temp.querySelectorAll('p')].map(p => `<p>${p.innerHTML}</p>`).join('');
        const imgs = [...temp.querySelectorAll('img')].map(img => 
            `<img src="${img.getAttribute('src')}" style="max-width:400px; border-radius:12px; margin:5px 0;">`
        ).join('');
        const layoutDiv = $(`
            <div style="display:flex; gap:20px; align-items:flex-start;">
                <div style="flex:1; min-width:250px;">${paragraphs}</div>
                <div style="flex:0 0 auto;">${imgs}</div>
            </div>
        `);
        termInstance.echo(layoutDiv);
    } else {
        [...temp.childNodes].forEach(node => {
            if (node.nodeType === Node.TEXT_NODE) {
                const t = node.textContent.trim();
                if (t) termInstance.echo(t);
            } else if (['P','H1','H2','H3','H4'].includes(node.tagName)) {
                termInstance.echo(node.textContent);
            } else if (node.tagName === 'IMG') {
                const img = $('<img>', {src: node.getAttribute('src'),
                    style:'max-width:600px;display:block;margin:5px 0;border-radius:12px;'});
                termInstance.echo(img);
            } else {
                termInstance.echo(node.outerHTML || node.textContent);
            }
        });
    }
}

// Commands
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
    pwd() { this.echo(currentDirectory); },
    whoami() { this.echo('guest'); },
    date() { this.echo(new Date().toString()); },
    cd(dir) {
        if (!dir || dir === '..') currentDirectory = '~/home/HTMAA';
        else if (textFiles.includes(dir)) currentDirectory = `~/home/HTMAA/${dir}`;
        else this.echo(`cd: ${dir}: No such file or directory`);
    },
    cat(filename) {
        if (!filename) { this.echo('cat: missing file operand'); return; }
        if (!textFiles.includes(filename)) {
            this.echo(`cat: ${filename}: No such file or directory`); return;
        }
        fetch(`${contentPath}${filename}.html`)
            .then(res => { if (!res.ok) throw new Error('File not found'); return res.text(); })
            .then(html => {
                pagedSections = splitIntoSections(html);
                currentPagedFile = filename;
                currentPageIndex = -1;

                // start pager
                const parentTerm = this;
                this.push(function(cmd, t) {
                    if ((cmd || "").trim().toLowerCase() === 'q') {
                        currentPagedFile = null; currentPageIndex = 0; pagedSections = [];
                        t.pop();
                        return;
                    }
                    t.echo("[Pager active] Use ↓ to load more, or 'q' to quit.");
                }, {prompt:''});

                // initial PAGE_SIZE load
                for (let i=0; i<PAGE_SIZE && i<pagedSections.length; i++) {
                    currentPageIndex++;
                    renderSection(pagedSections[currentPageIndex].layout,
                                  pagedSections[currentPageIndex].content, this);
                }
                if (currentPageIndex < pagedSections.length-1) {
                    this.echo("\n[Press down arrow to load more or enter 'q' to quit]");
                } else {
                    this.echo("\n[End of file — enter 'q' to quit]");
                }
            })
            .catch(err => this.echo(`cat: ${filename}: ${err.message}`));
    }
};

// Terminal init
const term = $('body').terminal(commands, {
    greetings:false,
    prompt:() => `[[;#4e9a06;]guest@][[;#4e9a06;]gdmen_htmaa]:[[;#3465a4;]${currentDirectory}]$  `,
    name:'htmaa-terminal',
    height:'100vh',
    width:'100%',
    checkArity:false,
    completion(str,cb){
        const sugg=['help','ls','cd','pwd','whoami','date','cat','clear',...textFiles];
        cb(sugg.filter(s=>s.startsWith(str)));
    }
});

// Banner & welcome
term.echo(asciiBanner);
term.echo('Welcome to my HTMAA website!');
term.echo('Type "help" or "cat about" to start.');
term.echo('');

// Key handler only when pager is active
term.on('keydown', function(e){
    if (!currentPagedFile || pagedSections.length===0) return;
    if (e.key==="ArrowDown") {
        e.preventDefault();
        if (currentPageIndex < pagedSections.length-1) {
            currentPageIndex++;
            renderSection(pagedSections[currentPageIndex].layout,
                          pagedSections[currentPageIndex].content, term);
            if (currentPageIndex===pagedSections.length-1) {
                term.echo("\n[End of file — 'q' to quit]");
            }
        }
    }
});
