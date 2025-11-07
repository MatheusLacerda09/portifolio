const translations = {
    en: {
        sbrm: "ABOUT ME",
        prj: "PROJECTS",
        cnt: "CONTACT",
        cv: "MY CV",
        im: "HELLO! I'M",
        ds: "developer",
        abt2: "ABOUT ME:",
        txtsb: "Hello, my name is Matheus, I am 16 years old, and I am attending COTEMIG technical high school, where I studied Web Development. I am currently in my second year of high school at Colégio COTEMIG. I really enjoy developing high-quality, detailed websites, as well as doing back-end work. I have experience in HTML, CSS, JavaScript, Figma for websites, and am familiar with C#.",
        rdss: "Social Media:",
        htmla: "HTML is the standard markup language used to create and structure web pages; it defines several things.",
        cssa: "CSS is a styling language that separates a website's content (HTML) from its visual presentation.",
        csh: "C# is a modern, object-oriented, general-purpose and adapted programming language created by Microsoft.",
        jsh: "JavaScript is a lightweight and versatile language used to make web pages dynamic and interactive.",
        prja: "Projects:",
        fgm: "Figma is a design and prototyping tool used to create interfaces for websites, apps, and other digital products.",
        cntu: "Contact:",
        titulo: "CONTACT US // CONTACT US \n CONTACT US // CONTACT US",
        nm: "Name:",
        msng: "Message:",
        env: "To send:"
    },
    pt: {
        sbrm: "SOBRE MIM",
        prj: "PROJETOS",
        cnt: "CONTATO",
        cv: "MEU CURRÍCULO",
        im: "OI! EU SOU",
        ds: "desenvolvedor",
        abt2: "SOBRE MIM:",
        txtsb: "Olá, sou o Matheus, tenho 16 anos e estou cursando o ensino médio técnico do COTEMIG, onde aprendi o curso de Desenvolvimento Web. Atualmente estou no 2º ano do curso do ensino médio no Colégio COTEMIG. Eu gosto muito de desenvolver sites de alta qualidade e com detalhes, além de fazer o back-end. Tenho experiência em HTML, CSS, JavaScript, Figma para sites, e familiaridade com C#.",
        rdss: "Redes Sociais:",
        htmla: "HTML é a linguagem de marcação padrão usada para criar e estruturar páginas web, ele define várias coisas.",
        cssa: "CSS é uma linguagem de estilo que separa o conteúdo de um site (HTML) de sua apresentação visual.",
        csh: "C# é uma linguagem de programação moderna, orientada a objetos e de uso geral, criada pela Microsoft.",
        jsh: "JavaScript é uma linguagem de programação leve, interpretada e versátil, usada para tornar páginas da web dinâmicas e interativas.",
        prja: "Projetos:",
        fgm: "Figma é uma ferramenta de design e prototipagem, usada para criar interfaces para sites, aplicativos e outros produtos digitais.",
        cntu: "Contato:",
        titulo: "ENTRE EM CONTATO // ENTRE EM CONTATO \n ENTRE EM CONTATO // ENTRE EM CONTATO",
        nm: "Nome:",
        msng: "Mensagem:",
        env: "Enviar:"
    },
    es: {
        sbrm: "ACERCA DE MÍ",
        prj: "PROYECTOS",
        cnt: "CONTACTO",
        cv: "MI CURRÍCULUM",
        im: "HOLA! SOY",
        ds: "codificador",
        abt2: "ACERCA DE MÍ:",
        txtsb: "Hola, soy Matheus, tengo 16 años y estoy cursando la enseñanza secundaria técnica en COTEMIG, donde aprendí el curso de Desarrollo Web. Actualmente estoy en el segundo año del curso de secundaria en el Colegio COTEMIG. Me gusta mucho desarrollar sitios web de alta calidad y con detalles, además de hacer el back-end. Tengo experiencia en HTML, CSS, JavaScript, Figma para sitios web y estoy familiarizado con C#.",
        rdss: "Redes Sociales:",
        htmla: "HTML es el lenguaje de marcado estándar utilizado para crear y estructurar páginas web, y define varias cosas.",
        cssa: "CSS es un lenguaje de estilo que separa el contenido de su elección en un sitio web (HTML) de su presentación visual.",
        csh: "C# es un lenguaje de programación moderno, orientado a objetos y de uso general, creado por Microsoft.",
        jsh: "JavaScript es un lenguaje ligero e interpretado, principalmente en la web, permitiendo crear páginas dinámicas e interactivas.",
        prja: "Proyectos:",
        fgm: "Figma es una herramienta de diseño y prototipado utilizada para crear interfaces para sitios web, aplicaciones y productos digitales.",
        cntu: "Contacto:",
        titulo: "CONTÁCTANOS // CONTÁCTANOS \n CONTÁCTANOS // CONTÁCTANOS",
        nm: "Nombre:",
        msng: "Mensaje:",
        env: "Enviar:"
    },
    fr: {
        sbrm: "À PROPOS DE MOI",
        prj: "PROJETS",
        cnt: "CONTACT",
        cv: "MON CURRICULUM",
        im: "BONJOUR ! JE SUIS",
        ds: "développeur",
        abt2: "À PROPOS DE MOI:",
        txtsb: "Bonjour, je m'appelle Matheus, j'ai 16 ans et je fréquente le lycée technique COTEMIG, où j'ai étudié le développement web. Je suis actuellement en deuxième année au Colégio COTEMIG. J'aime beaucoup développer des sites web de haute qualité et détaillés, ainsi que faire du travail en arrière-plan. J'ai de l'expérience en HTML, CSS, JavaScript, Figma pour les sites web, et je maîtrise C#.",
        rdss: "Réseaux Sociaux:",
        htmla: "HTML est le langage de balisage standard utilisé pour créer et structurer des pages web. Il définit plusieurs éléments.",
        cssa: "CSS est un langage de style qui sépare le contenu d'un site web (HTML) de sa présentation visuelle.",
        csh: "C# est un langage de programmation moderne, orienté objet et à usage général, créé par Microsoft.",
        jsh: "JavaScript est un langage léger et polyvalent, exécuté par le navigateur, qui permet des pages web interactives et dynamiques.",
        prja: "Projets:",
        fgm: "Figma est un outil de conception utilisé pour créer des interfaces, les applications et produits numériques.",
        cntu: "Contact:",
        titulo: "NOUS CONTACTER // NOUS CONTACTER \n NOUS CONTACTER // NOUS CONTACTER",
        nm: "Nom:",
        msng: "Message:",
        env: "Pour envoyer:"
    }
}

const languageSelectop = document.querySelector("select");
let sbrm = document.getElementById("sbrm");
let prj = document.getElementById("prj");
let cnt = document.getElementById("cnt");
let cv = document.getElementById("cv");
let im = document.getElementById("im");
let ds = document.getElementById("ds");
let abt2 = document.getElementById("abt2");
let txtsb = document.getElementById("txtsb");
let rdss = document.getElementById("rdss");
let htmla = document.getElementById("htmla");
let cssa = document.getElementById("cssa");
let csh = document.getElementById("csh");
let jsh = document.getElementById("jsh");
let prja = document.getElementById("prja");
let fgm = document.getElementById("fgm");
let cntu = document.getElementById("cntu");
let titulo = document.getElementById("titulo");
let nm = document.getElementById("nm");
let msng = document.getElementById("msng");
let env = document.getElementById("env");

languageSelectop.addEventListener("change", (event) => {
    setLanguage(event.target.value)
})

const setLanguage = (language) => {
    if (language == "pt") {
        sbrm.innerText = translations.pt.sbrm;
        prj.innerText = translations.pt.prj;
        cnt.innerText = translations.pt.cnt;
        cv.innerText = translations.pt.cv;
        im.innerText = translations.pt.im;
        ds.innerText = translations.pt.ds;
        abt2.innerText = translations.pt.abt2;
        txtsb.innerText = translations.pt.txtsb;
        rdss.innerText = translations.pt.rdss;
        htmla.innerText = translations.pt.htmla;
        cssa.innerText = translations.pt.cssa;
        csh.innerText = translations.pt.csh;
        jsh.innerText = translations.pt.jsh;
        prja.innerText = translations.pt.prja;
        fgm.innerText = translations.pt.fgm;
        cntu.innerText = translations.pt.cntu;
        titulo.innerText = translations.pt.titulo;
        nm.innerText = translations.pt.nm;
        msng.innerText = translations.pt.msng;
        env.innerText = translations.pt.env;
    }
    else if (language == "en") {
        sbrm.innerText = translations.en.sbrm;
        prj.innerText = translations.en.prj;
        cnt.innerText = translations.en.cnt;
        cv.innerText = translations.en.cv;
        im.innerText = translations.en.im;
        ds.innerText = translations.en.ds;
        abt2.innerText = translations.en.abt2;
        txtsb.innerText = translations.en.txtsb;
        rdss.innerText = translations.en.rdss;
        htmla.innerText = translations.en.htmla;
        cssa.innerText = translations.en.cssa;
        csh.innerText = translations.en.csh;
        jsh.innerText = translations.en.jsh;
        prja.innerText = translations.en.prja;
        fgm.innerText = translations.en.fgm;
        cntu.innerText = translations.en.cntu;
        titulo.innerText = translations.en.titulo;
        nm.innerText = translations.en.nm;
        msng.innerText = translations.en.msng;
        env.innerText = translations.en.env;
    }
    else if (language == "es") {
        sbrm.innerText = translations.es.sbrm;
        prj.innerText = translations.es.prj;
        cnt.innerText = translations.es.cnt;
        cv.innerText = translations.es.cv;
        im.innerText = translations.es.im;
        ds.innerText = translations.es.ds;
        abt2.innerText = translations.es.abt2;
        txtsb.innerText = translations.es.txtsb;
        rdss.innerText = translations.es.rdss;
        htmla.innerText = translations.es.htmla;
        cssa.innerText = translations.es.cssa;
        csh.innerText = translations.es.csh;
        jsh.innerText = translations.es.jsh;
        prja.innerText = translations.es.prja;
        fgm.innerText = translations.es.fgm;
        cntu.innerText = translations.es.cntu;
        titulo.innerText = translations.es.titulo;
        nm.innerText = translations.es.nm;
        msng.innerText = translations.es.msng;
        env.innerText = translations.es.env;
    }
    else if (language == "fr") {
        sbrm.innerText = translations.fr.sbrm;
        prj.innerText = translations.fr.prj;
        cnt.innerText = translations.fr.cnt;
        cv.innerText = translations.fr.cv;
        im.innerText = translations.fr.im;
        ds.innerText = translations.fr.ds;
        abt2.innerText = translations.fr.abt2;
        txtsb.innerText = translations.fr.txtsb;
        rdss.innerText = translations.fr.rdss;
        htmla.innerText = translations.fr.htmla;
        cssa.innerText = translations.fr.cssa;
        csh.innerText = translations.fr.csh;
        jsh.innerText = translations.fr.jsh;
        prja.innerText = translations.fr.prja;
        fgm.innerText = translations.fr.fgm;
        cntu.innerText = translations.fr.cntu;
        titulo.innerText = translations.fr.titulo;
        nm.innerText = translations.fr.nm;
        msng.innerText = translations.fr.msng;
        env.innerText = translations.fr.env;
    }
}
