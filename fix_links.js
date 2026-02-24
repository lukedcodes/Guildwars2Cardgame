const fs = require('fs');
const path = require('path');

function processDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            processDir(fullPath);
        } else if (fullPath.endsWith('.html')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            let updated = content;

            // replace .php#nav with .html#nav
            updated = updated.replace(/\.php#nav/g, '.html#nav');
            // replace .php with .html (general subpages)
            updated = updated.replace(/href=["']([^"']*\.)php["']/g, 'href="$1html"');
            // fix logo
            updated = updated.replace(/http:\/\/lukedowding.com\/guildwars2-cardgame\/img\/guildwars2-cardgame-logo.png/g, 'assets/img/guildwars2-cardgame-logo.png');

            if (content !== updated) {
                fs.writeFileSync(fullPath, updated, 'utf8');
                console.log('Fixed links in: ' + fullPath);
            }
        }
    }
}
processDir('src');
