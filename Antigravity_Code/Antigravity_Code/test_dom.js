const fs = require('fs');
const jsdom = require("jsdom");
const { JSDOM, VirtualConsole } = jsdom;

const html = fs.readFileSync('admin.html', 'utf8');
let adminJs = fs.readFileSync('js/admin.js', 'utf8');

adminJs = adminJs.replace('function updateDashboardStats() {', 'function updateDashboardStats() { console.log("portfolioData:", JSON.stringify(portfolioData)); ');

const wrappedJs = `
try {
  ${adminJs}
} catch (e) {
  console.error("CAUGHT JS ERROR:", e.message, e.stack);
}
`;

const headInj = `<script>
    const storage = {};
    window.localStorage = {
        getItem: (k) => storage[k] || null,
        setItem: (k, v) => storage[k] = v,
        removeItem: (k) => delete storage[k]
    };
    window.localStorage.setItem('portfolio_admin_auth', 'true');
</script>`;

const finalHtml = html.replace('<head>', `<head>${headInj}`).replace('<script src="js/admin.js"></script>', `<script>${wrappedJs}</script>`);

const virtualConsole = new VirtualConsole();
virtualConsole.on("jsdomError", (e) => {
  console.error("JSDOM ERROR CAUGHT:", e.message);
});
virtualConsole.on("console", (method, ...args) => {
  console.log("JSDOM CONSOLE:", method, ...args);
});
virtualConsole.on("log", (...args) => console.log("JSDOM LOG:", ...args));


const dom = new JSDOM(finalHtml, {
  runScripts: "dangerously",
  url: "http://localhost/",
  virtualConsole
});
