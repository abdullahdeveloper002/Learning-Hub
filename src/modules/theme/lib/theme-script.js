export const THEME_KEY = "theme";
export const ACCENT_KEY = "accent";
export const TEXT_SIZE_KEY = "text-size";

// Runs in <head> before anything paints (see app/layout.js).
// Theme: "light" or "dark", the saved choice if there is one, otherwise whatever
// the computer prefers when the page loads (it is not followed afterwards).
// Color: the CSS saved by Settings (see accent.js), if a color was picked.
// Text size: the saved percentage (see text-size.js).
// A change made in another tab is picked up too.
// It also colors the bar around the installed app (and a phone's address bar)
// like the header, and again whenever "dark" is switched. The two colors are
// --surface from globals.css.
export const themeScript = `(function(){try{var d=document.documentElement;
function bar(){var m=document.querySelector('meta[name="theme-color"]');if(!m){m=document.createElement("meta");m.name="theme-color";document.head.appendChild(m)}m.content=d.classList.contains("dark")?"#141917":"#ffffff"}
function theme(){var t=null;try{t=localStorage.getItem("${THEME_KEY}")}catch(e){}d.classList.toggle("dark",t==="dark"||(t!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches))}
function color(){var v=null,s=document.getElementById("${ACCENT_KEY}");try{v=JSON.parse(localStorage.getItem("${ACCENT_KEY}"))}catch(e){}if(!v){if(s)s.remove();return}if(!s){s=document.createElement("style");s.id="${ACCENT_KEY}";document.head.appendChild(s)}s.textContent=v.css}
function size(){var n=0;try{n=Number(localStorage.getItem("${TEXT_SIZE_KEY}"))}catch(e){}d.style.setProperty("--text-size",n>=90&&n<=130?n/100:1)}
theme();color();size();bar();
new MutationObserver(bar).observe(d,{attributes:true,attributeFilter:["class"]});
window.addEventListener("storage",function(e){if(e.key==="${THEME_KEY}")theme();if(e.key==="${ACCENT_KEY}")color();if(e.key==="${TEXT_SIZE_KEY}")size()})}catch(e){}})();`;
