const asciiBanner = [
`[[;#800000;]  ██░ ██  ▒█████   █     █░   ▄▄▄█████▓ ▒█████      ███▄ ▄███▓ ▄▄▄       ██ ▄█▀▓█████ ]`,
`[[;#800000;] ▓██░ ██▒▒██▒  ██▒▓█░ █ ░█░   ▓  ██▒ ▓▒▒██▒  ██▒   ▓██▒▀█▀ ██▒▒████▄     ██▄█▒ ▓█   ▀ ]`,
`[[;#800000;] ▒██▀▀██░▒██░  ██▒▒█░ █ ░█    ▒ ▓██░ ▒░▒██░  ██▒   ▓██    ▓██░▒██  ▀█▄  ▓███▄░ ▒███   ]`,
`[[;#800000;] ░▓█ ░██ ▒██   ██░░█░ █ ░█    ░ ▓██▓ ░ ▒██   ██░   ▒██    ▒██ ░██▄▄▄▄██ ▓██ █▄ ▒▓█  ▄ ]`,
`[[;#800000;] ░▓█▒░██▓░ ████▓▒░░░██▒██▓      ▒██▒ ░ ░ ████▓▒░   ▒██▒   ░██▒ ▓█   ▓██▒▒██▒ █▄░▒████▒]`,
`[[;#800000;]  ▒ ░░▒░▒░ ▒░▒░▒░ ░ ▓░▒ ▒       ▒ ░░   ░ ▒░▒░▒░    ░ ▒░   ░  ░ ▒▒   ▓▒█░▒ ▒▒ ▓▒░░ ▒░ ░]`,
`[[;#800000;]  ▒ ░▒░ ░  ░ ▒ ▒░   ▒ ░ ░         ░      ░ ▒ ▒░    ░  ░      ░  ▒   ▒▒ ░░ ░▒ ▒░ ░ ░  ░]`,
`[[;#800000;]  ░  ░░ ░░ ░ ░ ▒    ░   ░       ░      ░ ░ ░ ▒     ░      ░     ░   ▒   ░ ░░ ░    ░   ]`,
`[[;#800000;]  ░  ░  ░    ░ ░      ░                    ░ ░            ░         ░  ░░  ░      ░  ░]`,
"                                                                                      ",
`[[;#800000;]         ▄▄▄       ██▓     ███▄ ▄███▓ ▒█████    ██████ ▄▄▄█████▓                             ]`,
`[[;#800000;]         ▒████▄    ▓██▒    ▓██▒▀█▀ ██▒▒██▒  ██▒▒██    ▒ ▓  ██▒ ▓▒                             ]`,
`[[;#800000;]         ▒██  ▀█▄  ▒██░    ▓██    ▓██░▒██░  ██▒░ ▓██▄   ▒ ▓██░ ▒░                             ]`,
`[[;#800000;]         ░██▄▄▄▄██ ▒██░    ▒██    ▒██ ▒██   ██░  ▒   ██▒░ ▓██▓ ░                              ]`,
`[[;#800000;]          ▓█   ▓██▒░██████▒▒██▒   ░██▒░ ████▓▒░▒██████▒▒  ▒██▒ ░                              ]`,
`[[;#800000;]          ▒▒   ▓▒█░░ ▒░▓  ░░ ▒░   ░  ░░ ▒░▒░▒░ ▒ ▒▓▒ ▒ ░  ▒ ░░                                ]`,
`[[;#800000;]           ▒   ▒▒ ░░ ░ ▒  ░░  ░      ░  ░ ▒ ▒░ ░ ░▒  ░ ░    ░                                 ]`,
`[[;#800000;]           ░   ▒     ░ ░   ░      ░   ░ ░ ░ ▒  ░  ░  ░    ░                                    ]`,
`[[;#800000;]            ░  ░    ░  ░       ░       ░ ░        ░                                         ]`,
`[[;#800000;]                                                                                      ]`,
`[[;#800000;]    ▄▄▄       ███▄    █▓██   ██▓▄▄▄█████▓ ██░ ██  ██▓ ███▄    █   ▄████                 ]`,
`[[;#800000;]   ▒████▄     ██ ▀█   █ ▒██  ██▒▓  ██▒ ▓▒▓██░ ██▒▓██▒ ██ ▀█   █  ██▒ ▀█▒                ]`,
`[[;#800000;]   ▒██  ▀█▄  ▓██  ▀█ ██▒ ▒██ ██░▒ ▓██░ ▒░▒██▀▀██░▒██▒▓██  ▀█ ██▒▒██░▄▄▄░                ]`,
`[[;#800000;]   ░██▄▄▄▄██ ▓██▒  ▐▌██▒ ░ ▐██▓░░ ▓██▓ ░ ░▓█ ░██ ░██░▓██▒  ▐▌██▒░▓█  ██▓                ]`,
`[[;#800000;]    ▓█   ▓██▒▒██░   ▓██░ ░ ██▒▓░  ▒██▒ ░ ░▓█▒░██▓░██░▒██░   ▓██░░▒▓███▀▒                ]`,
`[[;#800000;]    ▒▒   ▓▒█░░ ▒░   ▒ ▒   ██▒▒▒   ▒ ░░    ▒ ░░▒░▒░▓  ░ ▒░   ▒ ▒  ░▒   ▒                  ]`,
`[[;#800000;]     ▒   ▒▒ ░░ ░░   ░ ▒░▓██ ░▒░     ░     ▒ ░▒░ ░ ▒ ░░ ░░   ░ ▒░  ░   ░                  ]`,
`[[;#800000;]     ░   ▒      ░   ░ ░ ▒ ▒ ░░    ░       ░  ░░ ░ ▒ ░   ░   ░ ░ ░ ░   ░                  ]`,
`[[;#800000;]         ░  ░         ░ ░ ░               ░  ░  ░ ░           ░       ░                 ]`,
`[[;#800000;]                        ░ ░                                                              ]`
];
const schedule = [
    "Schedule for the semester:",
    "   week1: Final Project Idea Modeling",
    "   week2: Website Design and Parametric Construction Kit",
    "   week3: Embedded Program",
    "   week4: Additive Design (3D Printed) and 3D Scanning",
    "   week5: Microcontroller PCB Design",
    "   week6: PCB Manufacturing",
    "   week7: Computer-Controlled Machining",
    "   week8: Input Devices PCB",
    "   week9: Output Devices PCB",
    "   week10: Molding and Casting",
    "   week11: Mechanical Machine Design",
    "   week12: Networking and Communication",
    "   week13: Interface and Application Programming",
    "   week14: Wildcard Week",
]

// window.addEventListener("load", () => {
//     const saved = localStorage.getItem("terminal_state");
//     if (saved) {
//         const state = JSON.parse(saved);

//         // Restore terminal internal state
//         globalThis.currentDirectory = state.currentDirectory;
//         globalThis.contentPath = state.contentPath;
//         globalThis.directories = state.directories;
//         globalThis.project_files = state.project_files;
//         globalThis.sub_directories_dict = state.sub_directories_dict;

//         // Restore command history
//         setTimeout(() => {
//             state.history.forEach(line => term.history().append(line));
//         }, 200);
//     }
// });

// initialize global variables
globalThis.currentDirectory = '~/home/HTMAA';
globalThis.contentPath = 'HTMAA';
globalThis.directories = ['week1', 'week2', 'week3', 'week4', 'week5', 'week6', 'week7', 'week8', 'week9', 'week10', 'week11', 'week12', 'week13', 'week14', 'final_project'];
globalThis.project_files = ['about_me.html'];
globalThis.sub_directories_dict = null;

function getDirectories() {
    directories_mapping = fetch('directories_mapping.json')
      .then(response => {
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        return response.json();
      });
    return directories_mapping;
}

function updateDirectoriesAndFiles(target_directory) {
    getDirectories().then(directories_mapping => {
        if (target_directory.includes('media')) {
            globalThis.project_files = sub_directories_dict['media'];
            // console.log(sub_directories_dict['media'])
            globalThis.directories = []
        }
        if (target_directory.includes('project_files')) {
            globalThis.project_files = sub_directories_dict['project_files'];
            // console.log(sub_directories_dict['project_files'])
            globalThis.directories = []
        }
        if (target_directory in directories_mapping) {
            globalThis.project_files = directories_mapping[target_directory][1]['project_files'];
            globalThis.sub_directories_dict = directories_mapping[target_directory][0]['directories'];
            // console.log(globalThis.sub_directories_dict)
            if ((target_directory.includes('week')) || (target_directory.includes('final_project'))) {
                globalThis.directories = Object.keys(globalThis.sub_directories_dict);
            }
            else {
                globalThis.directories = globalThis.sub_directories_dict;
            }
        }
    });
}

function ls_output() {
    output = [];
    // console.log(globalThis.project_files)
    // console.log(globalThis.directories)
    globalThis.project_files.forEach(function(file, index) {
        if (file.includes("jpg")) {
            output.push(`[[;#75507b;]${file}]`);
        } else {
            output.push(file);
        }
    })
    globalThis.directories.forEach(function(directory, index) {
        if (typeof directory === "object") {
            const keys = Object.keys(directory);
            output.push(`[[;#3465a4;]${keys[0]}]`);
        }
        else {
            output.push(`[[;#3465a4;]${directory}]`);
        }
    });
    return output
}

const PAGE_SIZE = 3;
let currentPagedFile = null;
let currentPageIndex = 0;
let pagedSections = [];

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

function renderSection(layout, content, termInstance) {
    const temp = document.createElement('div');
    temp.innerHTML = content;

    if (layout === "two-column") {
        const paragraphs = [...temp.querySelectorAll('p')]
            .map(p => `<p style="color: inherit; margin: 0.5em 0;">${p.innerHTML}</p>`)
            .join('');

        const imgElements = [...temp.querySelectorAll('img')];
        const imgs = imgElements.map(img =>
            `<img src="${img.getAttribute('src')}" style="max-width:400px; border-radius:12px; margin:5px 0;">`
        );
        const videoElements = [...temp.querySelectorAll('video')];
        const videos = videoElements.map(video =>
            `<video src="${video.getAttribute('src')}" controls
                style="max-width:400px; border-radius:12px; margin:5px 0;"></video>`
        );

        let layoutDiv;
        if (paragraphs) {
            layoutDiv = $(`
                <div style="display:flex; gap:20px; align-items:flex-start; background:transparent; color: inherit;">
                    <div style="flex:1; min-width:250px; background:transparent; color: inherit;">${paragraphs}</div>
                    <div style="flex:0 0 auto; display:flex; flex-direction:column; gap:10px; background:transparent;">
                        ${imgs.join('')}
                    </div>
                </div>
            `);
        }
        else {
            layoutDiv = $(`
                <div style="display:flex; flex-direction:row; gap:10px; background:transparent;">
                    ${imgs.join('')}
                </div>
            `);
        }
        termInstance.echo(layoutDiv);
    } else {
        [...temp.childNodes].forEach(node => {
            if (node.nodeType === Node.TEXT_NODE) {
                const t = node.textContent.trim();
                if (t) termInstance.echo(t);
            } else if (['P','H1','H2','H3','H4'].includes(node.tagName)) {
                termInstance.echo(node.textContent);
            } else if (node.tagName === 'IMG') {
                const img = $('<img>', {
                    src: node.getAttribute('src'),
                    style: 'max-width:600px;display:block;margin:5px 0;border-radius:12px;'
                });
                termInstance.echo(img);
            } else if (node.tagName === 'VIDEO') {
                console.log(node.getAttribute('src'))
                const video = $('<video>', {
                    src: node.getAttribute('src'),
                    controls: true,
                    style: 'max-width:600px; display:block; margin:10px 0; border-radius:12px;'
                });
                termInstance.echo(video);
            } 
            else {
                termInstance.echo(node.outerHTML || node.textContent);
            }
        });
    }
}


// define command response to be used in the website
const commands = {
    // help command to display all possible commands and short summary of what they do
    help() {
        this.echo('Available commands:');
        this.echo('  ls                      - List directory contents');
        this.echo('  w3m <html file>         - Load webpage from local file');
        this.echo('  wget <file>             - Download file');
        this.echo('  node <action> <file>    - Run JavaScript File');
        this.echo('  cat <file>              - Display file contents');
        this.echo('  clear                   - Clear terminal');
        this.echo('  help                    - Show this help message');
    },
    // ls to display all the files in the current directory
    ls(dir) { 
        if (!dir) {
            this.echo(ls_output());
        }
        else if (directories.includes(dir)) {
            // updateDirectoriesAndFiles(`${currentDirectory}/${dir}`);
            this.echo(ls_output(dir));
            // updateDirectoriesAndFiles(currentDirectory);
        }
        else {
            this.echo(`ls: ${dir}: No such file or directory`);
        }
    },
    cd(dir) {
        if (dir === '~') {
            globalThis.currentDirectory = '~/home/HTMAA';
            globalThis.contentPath = 'HTMAA';
        }
        else if (dir === '..' && currentDirectory != '~/home/HTMAA') {
            const lastIndex = currentDirectory.lastIndexOf('/');
            currentDirectory = currentDirectory.substring(0, lastIndex);
            
            const cd_move = contentPath.lastIndexOf('/');
            contentPath = contentPath.substring(0, cd_move);
        }
        else if (directories != null && directories.includes(dir)) {
            currentDirectory = `${currentDirectory}/${dir}`;
            contentPath = `${contentPath}/${dir}`;
        }
        else if (directories != null && dir != '..' && !directories.includes(dir)) {
            this.echo(`cd: ${dir}: No such file or directory`);
        }
        updateDirectoriesAndFiles(currentDirectory);
    },
    // w3m to create subpage
    w3m(filename) {
        if (!filename) {
            this.echo('w3m: missing html filename');
            return;
        }
        if (!project_files.includes(filename)){
            this.echo(`w3m: ${filename}: No such file`)
            return;
        }

        // const termState = {
        //     history: this.history().data(),
        //     currentDirectory,
        //     contentPath,
        //     directories,
        //     project_files,
        //     sub_directories_dict
        // };

        // localStorage.setItem("terminal_state", JSON.stringify(termState));

        // special cases of offsite loading
        if (filename.includes('group')) {
            console.log('Query group site');
            return;
        }
        if (filename.includes('gpt')) {
            console.log('ChatGPT logs');
            return;
        }

        const fileUrl = `${contentPath}/${filename}`;
        // window.location.href = fileUrl;
        fetch(fileUrl)
            .then(res => { if (!res.ok) throw new Error('File not found'); return res.text(); })
            .then(html => {
                pagedSections = splitIntoSections(html);
                currentPagedFile = filename;
                currentPageIndex = -1;

                const parentTerm = this;
                this.push(function(cmd, t) {
                    if ((cmd || "").trim().toLowerCase() === 'q') {
                        currentPagedFile = null; currentPageIndex = 0; pagedSections = [];
                        t.pop();
                        return;
                    }
                    t.echo("[Pager active] Use ↓ to load more, or 'q' to quit.");
                }, {prompt:''});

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
            .catch(err => this.echo(`w3m: ${filename}: ${err.message}`));
    },
    // wget to download a file
    wget(filename) {
        if (!filename) {
            this.echo('wget: missing filename');
            this.echo('Usage: wget [OPTION]... [FILENAME]...')
            return;
        }
        if (!project_files.includes(filename)) {
            this.echo(`wget: ${filename}: No such file or directory`); 
            return;
        }
        const fileUrl = `${contentPath}/${filename}`;
        fetch(fileUrl)
        .then(res => {
            if (!res.ok) throw new Error('File not found');
            return res.blob(); // use blob so we can handle binary files too
        })
        .then(blob => {
            // Create a temporary <a> element
            const a = document.createElement('a');
            const url = URL.createObjectURL(blob);
            a.href = url;
            a.download = filename; // suggest the original filename
            document.body.appendChild(a);
            a.click(); // trigger the download
            document.body.removeChild(a);
            URL.revokeObjectURL(url); // clean up
            const now = new Date();
            const hours = now.getHours();
            const minutes = now.getMinutes();
            const seconds = now.getSeconds();
            this.echo(`${hours}:${minutes}:${seconds} - '${filename}' saved`);
        })
        .catch(err => {
            this.echo(`wget: error downloading ${filename}: ${err.message}`);
        });
    },
    // cat to show file content
    cat(filename) {
        if (!filename) {
            this.echo('cat: missing filename');
            return;
        }
        if (!project_files.includes(filename)) {
            this.echo(`cat: ${filename}: No such file or directory`); return;
        }
        if (project_files.includes(filename)) {
            fetch(`${contentPath}/${filename}`) 
                .then(res => { if (!res.ok) throw new Error ('File not found'); 
                    return res.text();
                })
                .then(file => {
                    this.echo(file)
                })
        }
    },
    // node to run files (like 3D visualization, in web games)
    node(action, filename) {
        if (!action) {
            this.echo('node: try \'node --help\' for more information')
        }
        else if (action == '--help') {
            this.echo()
        }
        if (!filename) {
            this.echo('node: missing filename');
            return;
        }
        if (!project_files.includes(filename)) {
            this.echo(`cat: ${filename}: No such file or directory`); return;
        }
        if (project_files.includes(filename)) {
            fetch(`${contentPath}/${filename}`) 
                .then(res => { if (!res.ok) throw new Error ('File not found'); 
                    return res.text();
                })
                .then(file => {
                    this.echo(file)
                })
        }
    },
}

const term = $('body').terminal(commands, {
    greetings:false,
    prompt:() => `[[;#4e9a06;]guest@][[;#4e9a06;]gdmen_htmaa]:[[;#3465a4;]${currentDirectory}]$  `,
    name:'htmaa-terminal',
    height:'100vh',
    width:'100%',
    checkArity:false,
    completion(str,cb){
        const sugg=['help','ls','cd','cat','wget','w3m','clear',...directories,...project_files];
        cb(sugg.filter(s=>s.startsWith(str)));
    }
});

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

// intialized state
term.echo(asciiBanner);
term.echo('Welcome to Guillermo\'s How to Make (almost) Anything website!');
schedule.forEach(line => term.echo(line));
term.echo('Enter "help" or "w3m about_me.html" to start.');
term.echo('');