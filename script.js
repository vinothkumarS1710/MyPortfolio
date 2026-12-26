var $ = function (s) { 
    return document.querySelector(s) 
}, RES = "https://drive.google.com/file/d/1AmXNtVBD2toFQYSYkv-SywV2aWqU1zzY/view?usp=drivesdk";

var rt = document.documentElement;

try { 
    var sv = localStorage.getItem("th"); if (sv) rt.dataset.theme = sv 
} catch (e) { }

function ti() { 
    $("#th").textContent = rt.dataset.theme === "dark" ? "☀" : "🌙" 
} ti();

$("#th").onclick = function () { 
    rt.dataset.theme = rt.dataset.theme === "dark" ? "light" : "dark"; 
    try { 
        localStorage.setItem("th", rt.dataset.theme) 
    } catch (e) { 

    } ti() 
};

$("#mb").onclick = function () { 
    $("#lk").classList.toggle("o") 

};


document.querySelectorAll("#lk a").forEach(
    function (a) {
        a.onclick = function () {
            $("#lk").classList.remove("o") 
        } 
    }
);


var roles = ["Software Developer", "Full Stack Developer", "Gen AI Engineer", "Python Developer", "MERN Stack Developer"], ri = 0, ci = 0, del = false, ty = $("#ty");


(function t() {
    var w = roles[ri]; ty.textContent = w.slice(0, ci); if (!del && ci === w.length) { del = true; return setTimeout(t, 1400) } if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length } ci += del ? -1 : 1; setTimeout(t, del ? 40 : 80) }
)();


var io = new IntersectionObserver(
    function (es) { 
        es.forEach(function (e) { 
            if (!e.isIntersecting) return; 
            var s = e.target; 
            s.classList.add("in"); s.querySelectorAll("[data-n]").forEach(function (c) { 
                var n = +c.dataset.n, d = n % 1, k = 0, iv = setInterval(function () {
                    k += n / 40; if (k >= n) { k = n; clearInterval(iv) } c.textContent = d ? k.toFixed(2) : Math.round(k) + (n >= 3 ? "+" : "") }, 30) }); io.unobserve(s) 
        }) }, { threshold: .15 }
);

document.querySelectorAll(".rv").forEach(function (s) { io.observe(s) });

var secs = document.querySelectorAll("section"), so = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
        if (e.isIntersecting) document.querySelectorAll("#lk a").forEach(function (a) {
            a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id) 
        }) 
    }) 
}, { rootMargin: "-45% 0px -50% 0px" });

secs.forEach(function (s) { so.observe(s) });

var cu = $("#cur"), cd = $("#cd"), mx = 0, my = 0, dx = 0, dy = 0;

document.addEventListener("mousemove", function (e) {
    mx = e.clientX; my = e.clientY; cu.style.transform = "translate(" + mx + "px," + my + "px)" 
});

(function l() {
    dx += (mx - dx) * .15; dy += (my - dy) * .15; cd.style.transform = "translate(" + dx + "px," + dy + "px)"; requestAnimationFrame(l)
})();

document.addEventListener("mouseover", function (e) {
    cd.classList.toggle("h", !!e.target.closest("a,button,.card,.tag")) 

});


$("#f").onsubmit = function (e) {
    e.preventDefault(); var n = $("#fn").value, m = $("#fe").value, b = $("#fm").value;
    location.href = "mailto:vinothkumarbscit46@gmail.com?subject=" + encodeURIComponent("Portfolio message from " + n) + "&body=" + encodeURIComponent(b + "\n\n— " + n + " (" + m + ")");
    $("#fs").textContent = "Opening your email app with the message ready to send."
};


var KB = [
    [/who|about|yourself|introduce|him|Vinoth Kumar/, "Vinoth Kumar is a Full stack Developer and MCA IT graduate (CGPA 7.3). He builds web apps using NodeJS, ReactJS and Python, adds AI features with the Gemini API, and currently looking right opportunity."],
    [/project|built|work on|portfolio/, "His projects: <b>BuddyAI</b> (Full-stack AI SaaS Web Application , <a href='https://trybuddyai.vercel.app/' target='_blank' rel='noopener' style='color:inherit;text-decoration:underline'>live on Vercel</a>) and <b>CineTym</b> (Modern movie discovery web application , <a href='https://cinetym.vercel.app/' target='_blank' rel='noopener' style='color:inherit;text-decoration:underline'>live on Vercel</a>)."],
    [/skill|tech|stack|language|tool/, "Python, JavaScript, MySQL, MongoDB, NodeJS, ExpressJS, ReactJS, Tailwind CSS, HTML, CSS, Gemini API, Git, GitHub, Netlify and Vercel."],
    [/intern|experience|greatify|job/, "He was a Python Intern at Uniq Technologies, Coimbatore (May–Dec 2025), where he built full-stack projects with Django, MySQL, JavaScript, React.js and Tailwind CSS."],
    [/educat|college|study|cgpa|degree|school|univers/, "Master of Computer Application at Erode Sengundhar Engineering College, Erode (2022–2024, CGPA 7.3). Bsc. Information Technology at RVS College of Arts & Science, Coimbatore (2019–2022, CGPA 6.9)."],
    [/ai|gemini|genai|generative|llm|prompt/, "He integrates the Gemini API for features like call summaries and sentiment analysis, uses prompt engineering."],
    [/resume|cv/, "You can <a href='" + RES + "' target='_blank' rel='noopener' style='color:inherit;text-decoration:underline'>download his resume here</a>."],
    [/contact|email|mail|reach|linkedin|github|hire|phone/, "Email: vinothkumarbscit46@gmail.com · LinkedIn: linkedin.com/in/vinoth-fullstack · GitHub: github.com/vinothkumarS1710. Or use the form in the Contact section."],
    [/where|locat|live|chennai/, "He’s based in Chennai, TamilNadu."],
    [/hi|hello|hey/, "Hi! Ask me anything about Vinoth: his projects, skills, experience or how to contact him."]
];

var ms = $("#ms");

function add(t, c) {
    var d = document.createElement("div"); d.className = "m " + c; d.innerHTML = t; ms.appendChild(d); ms.scrollTop = ms.scrollHeight 
}

function ans(q) {
    add(q.replace(/</g, "&lt;"), "u"); var a = "I can tell you about Vinoth Kumar’s projects, skills, internship, education, awards or contact details. Try one of the suggestions below."; q = q.toLowerCase(); for (var i = 0; i < KB.length; i++)if (KB[i][0].test(q)) { a = KB[i][1]; break } setTimeout(function () { add(a, "b") }, 450) 
}

["Who is he?", "What projects has he built?", "Skills", "Experience", "Contact"].forEach(function (q) {
    var b = document.createElement("button"); b.textContent = q; b.onclick = function () { ans(q) }; $("#qs").appendChild(b) 
});

$("#cfm").onsubmit = function (e) {
    e.preventDefault(); var v = $("#ci").value.trim(); if (v) { ans(v); $("#ci").value = "" 

} };

var cw = $("#cw");

function tg(o) {
    cw.classList.toggle("x", !o)
}
$("#cf").onclick = function () {
    tg(cw.classList.contains("x")) }; $("#cx").onclick = function () { tg(false) 

};

add("Hi! I’m Vinoth Kumar’s assistant. Ask me who he is, what he has built, or how to reach him.", "b");

setTimeout(function () {
    tg(true)
}, 900);