/**
 * 4ème Challenge - Script Principal
 * Gère l'interactivité, la progression, les niveaux et les QCM par matière.
 */

document.addEventListener("DOMContentLoaded", () => {
    const STORAGE_KEY = "mmemange-progress-v2";
    const PASS_SCORE = 4;
    const QUESTIONS_PER_LEVEL = 6;
    const XP_PER_CORRECT = 15;
    const XP_PER_LEVEL_CLEAR = 30;
    const XP_PER_SUBJECT_LEVEL = 120;
    const XP_PER_GENERAL_LEVEL = 180;

    // ==========================================
    // 1. Gestion du Temps et de l'Accueil
    // ==========================================
    const timeDisplay = document.getElementById("local-time");
    const greetingTitle = document.getElementById("greeting-title");

    function updateTimeAndGreeting() {
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes().toString().padStart(2, "0");

        timeDisplay.textContent = `${hours}:${minutes}`;

        if (hours >= 18 || hours < 5) {
            greetingTitle.textContent = "Bonsoir, Prêt à relever le défi ?";
        } else {
            greetingTitle.textContent = "Bonjour, Prêt à relever le défi ?";
        }
    }

    updateTimeAndGreeting();
    setInterval(updateTimeAndGreeting, 60000);

    // ==========================================
    // 1.5 Micro-Interactions
    // ==========================================
    function createRipple(event, element) {
        const circle = document.createElement("span");
        const diameter = Math.max(element.clientWidth, element.clientHeight);
        const radius = diameter / 2;
        const rect = element.getBoundingClientRect();

        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - rect.left - radius}px`;
        circle.style.top = `${event.clientY - rect.top - radius}px`;
        circle.classList.add("ripple");

        const existing = element.querySelector(".ripple");
        if (existing) {
            existing.remove();
        }

        element.appendChild(circle);
        setTimeout(() => circle.remove(), 600);
    }

    function addSpringClick(element) {
        element.classList.remove("spring-click");
        void element.offsetWidth;
        element.classList.add("spring-click");
        setTimeout(() => element.classList.remove("spring-click"), 600);
    }

    document.addEventListener("mousedown", (event) => {
        const interactive = event.target.closest(".interactive-btn, .quiz-option-btn, .close-btn");
        if (interactive) {
            createRipple(event, interactive);
            if (!interactive.classList.contains("quiz-option-btn")) {
                addSpringClick(interactive);
            }
        }
    });

    // ==========================================
    // 2. Base de Données des Matières et QCM
    // ==========================================
    const subjectCatalog = {
        maths: {
            title: "Mathématiques",
            emoji: "📐",
            desc: "Calcul, géométrie, proportionnalité, statistiques et raisonnement.",
            levels: [
                {
                    id: 1,
                    title: "Calculs essentiels",
                    focus: "Fractions, priorités, relatifs et premières équations.",
                    questions: [
                        { texte: "Combien vaut 3/4 + 1/4 ?", options: ["1", "3/8", "4/8", "2"], reponseCorrecte: 0 },
                        { texte: "Quel est le résultat de -5 + 8 ?", options: ["-13", "3", "-3", "13"], reponseCorrecte: 1 },
                        { texte: "Combien vaut 2^3 ?", options: ["6", "8", "9", "12"], reponseCorrecte: 1 },
                        { texte: "Dans 3 + 2 x 5, quel est le bon résultat ?", options: ["25", "13", "17", "10"], reponseCorrecte: 1 },
                        { texte: "Si 4x + 3 = 19, alors x vaut...", options: ["3", "4", "5", "6"], reponseCorrecte: 1 },
                        { texte: "Les 2/3 de 18 valent...", options: ["6", "9", "12", "15"], reponseCorrecte: 2 }
                    ]
                },
                {
                    id: 2,
                    title: "Geometrie plane",
                    focus: "Triangles, aires, cercles et agrandissements.",
                    questions: [
                        { texte: "Dans un triangle rectangle de cotes 6 cm et 8 cm, l'hypotenuse mesure...", options: ["10 cm", "12 cm", "14 cm", "48 cm"], reponseCorrecte: 0 },
                        { texte: "La somme des angles d'un triangle est...", options: ["90 degres", "180 degres", "270 degres", "360 degres"], reponseCorrecte: 1 },
                        { texte: "L'aire d'un rectangle de 7 cm sur 5 cm est...", options: ["12 cm2", "24 cm2", "35 cm2", "70 cm2"], reponseCorrecte: 2 },
                        { texte: "Le perimetre d'un cercle de rayon 3 cm s'ecrit...", options: ["3pi cm", "6pi cm", "9pi cm", "12pi cm"], reponseCorrecte: 1 },
                        { texte: "Si une figure est agrandie avec un coefficient 2, ses longueurs sont...", options: ["divisees par 2", "doublees", "inchangees", "multipliees par 4"], reponseCorrecte: 1 },
                        { texte: "Le theoreme de Pythagore s'applique dans...", options: ["tout triangle", "un triangle equilateral", "un triangle rectangle", "un rectangle"], reponseCorrecte: 2 }
                    ]
                },
                {
                    id: 3,
                    title: "Donnees et proportionnalite",
                    focus: "Vitesses, remises, moyennes et situations proportionnelles.",
                    questions: [
                        { texte: "Avec une remise de 15 % sur 20 euros, le prix final est...", options: ["15 euros", "16 euros", "17 euros", "18 euros"], reponseCorrecte: 2 },
                        { texte: "La moyenne de 10, 12 et 14 est...", options: ["11", "12", "13", "14"], reponseCorrecte: 1 },
                        { texte: "Si 3 cahiers coutent 6 euros, 5 cahiers coutent...", options: ["8 euros", "9 euros", "10 euros", "12 euros"], reponseCorrecte: 2 },
                        { texte: "Si 3x - 7 = 11, alors x vaut...", options: ["4", "5", "6", "7"], reponseCorrecte: 2 },
                        { texte: "Une voiture parcourt 120 km en 2 h. Sa vitesse moyenne est...", options: ["40 km/h", "50 km/h", "60 km/h", "80 km/h"], reponseCorrecte: 2 },
                        { texte: "Sur un de equilibre, la probabilite d'obtenir un nombre pair est...", options: ["1/6", "1/3", "1/2", "2/3"], reponseCorrecte: 2 }
                    ]
                },
                {
                    id: 4,
                    title: "Theoremes et espace",
                    focus: "Thales, volumes et representations dans l'espace.",
                    questions: [
                        { texte: "Le volume d'un pave droit se calcule par...", options: ["longueur x largeur x hauteur", "base + hauteur", "perimetre x hauteur", "cote x 4"], reponseCorrecte: 0 },
                        { texte: "Dans une configuration de Thales, si les droites sont paralleles alors les longueurs correspondantes sont...", options: ["egales", "proportionnelles", "opposees", "nulles"], reponseCorrecte: 1 },
                        { texte: "Le volume d'un cube d'arete 4 cm vaut...", options: ["12 cm3", "16 cm3", "32 cm3", "64 cm3"], reponseCorrecte: 3 },
                        { texte: "Une section d'un cylindre par un plan parallele a sa base est...", options: ["un triangle", "un cercle", "un rectangle", "un trapeze"], reponseCorrecte: 1 },
                        { texte: "Si sur deux figures semblables le coefficient de reduction est 0,5, une longueur de 10 cm devient...", options: ["2 cm", "5 cm", "10 cm", "20 cm"], reponseCorrecte: 1 },
                        { texte: "Pour prouver qu'un triangle est rectangle, on peut utiliser...", options: ["la reciproque de Pythagore", "le produit en croix", "une moyenne", "la symetrie centrale"], reponseCorrecte: 0 }
                    ]
                },
                {
                    id: 5,
                    title: "Fonctions et algorithmique",
                    focus: "Tableaux de valeurs, expressions litterales et logique d'algorithme.",
                    questions: [
                        { texte: "Si f(x) = 2x + 1, alors f(3) vaut...", options: ["5", "6", "7", "8"], reponseCorrecte: 2 },
                        { texte: "Dans un tableau de proportionnalite, pour passer d'une ligne a l'autre on utilise...", options: ["un meme coefficient", "des additions aleatoires", "un angle droit", "une phrase"], reponseCorrecte: 0 },
                        { texte: "Simplifier 3a + 2a donne...", options: ["5a", "6a", "a2", "3a2"], reponseCorrecte: 0 },
                        { texte: "Un programme qui repete une meme action plusieurs fois utilise souvent...", options: ["une boucle", "une fraction", "un compas", "une parallele"], reponseCorrecte: 0 },
                        { texte: "Si x = 4, combien vaut 5x - 3 ?", options: ["7", "17", "20", "23"], reponseCorrecte: 1 },
                        { texte: "Sur un graphique, une fonction associe a chaque abscisse...", options: ["plusieurs images", "aucune image", "une seule image", "toujours zero"], reponseCorrecte: 2 }
                    ]
                }
            ]
        },
        francais: {
            title: "Français",
            emoji: "📖",
            desc: "Langue, grammaire, figures de style, lecture et ecriture.",
            levels: [
                {
                    id: 1,
                    title: "Langue et grammaire",
                    focus: "Nature des mots, fonctions et orthographe grammaticale.",
                    questions: [
                        { texte: "Dans 'Il parle rapidement', 'rapidement' est...", options: ["un adjectif", "un adverbe", "un nom", "un verbe"], reponseCorrecte: 1 },
                        { texte: "Dans 'Le chat mange la souris', 'la souris' est...", options: ["sujet", "COD", "COI", "attribut du sujet"], reponseCorrecte: 1 },
                        { texte: "Choisis la bonne forme : 'Ils ... en avance.'", options: ["son", "sont", "ont", "on"], reponseCorrecte: 1 },
                        { texte: "Dans 'Les fleurs rouges', 'rouges' s'accorde avec...", options: ["le verbe", "le nom 'fleurs'", "l'article", "la phrase entiere"], reponseCorrecte: 1 },
                        { texte: "Une proposition introduite par 'parce que' exprime souvent...", options: ["la consequence", "la cause", "le but", "l'opposition"], reponseCorrecte: 1 },
                        { texte: "Quel est l'antonyme de 'bruyant' ?", options: ["sonore", "sombre", "silencieux", "rapide"], reponseCorrecte: 2 }
                    ]
                },
                {
                    id: 2,
                    title: "Lecture et style",
                    focus: "Figures de style, types de discours et interpretation.",
                    questions: [
                        { texte: "Dans 'Cette faucille d'or dans le champ des etoiles', on reconnait...", options: ["une metaphore", "une comparaison", "une litote", "une anaphore"], reponseCorrecte: 0 },
                        { texte: "Dans 'Il est fort comme un lion', il s'agit d'...", options: ["une metaphore", "une comparaison", "une hyperbole", "une personnification"], reponseCorrecte: 1 },
                        { texte: "Quand un objet ou un animal agit comme un humain, on parle de...", options: ["personnification", "oxymore", "allitération", "ellipse"], reponseCorrecte: 0 },
                        { texte: "Les paroles d'un personnage rapportees avec des guillemets relevent du...", options: ["discours indirect", "discours direct", "resume", "narrateur externe"], reponseCorrecte: 1 },
                        { texte: "Le champ lexical regroupe...", options: ["des mots de meme nature", "des mots de meme famille sonore", "des mots lies a une meme idee", "des mots toujours synonymes"], reponseCorrecte: 2 },
                        { texte: "Un alexandrin compte normalement...", options: ["8 syllabes", "10 syllabes", "12 syllabes", "14 syllabes"], reponseCorrecte: 2 }
                    ]
                },
                {
                    id: 3,
                    title: "Conjugaison et ecriture",
                    focus: "Temps, voix, types de phrases et coherence du texte.",
                    questions: [
                        { texte: "Dans un recit au passe, l'imparfait sert souvent a...", options: ["exprimer une action breve", "decrire ou exprimer une habitude", "donner un ordre", "exprimer le futur"], reponseCorrecte: 1 },
                        { texte: "La phrase 'Ferme la porte !' est une phrase...", options: ["declarative", "interrogative", "exclamative", "injonctive"], reponseCorrecte: 3 },
                        { texte: "Dans 'La porte est fermee par le gardien', la phrase est a la voix...", options: ["active", "passive", "impersonnelle", "narrative"], reponseCorrecte: 1 },
                        { texte: "Choisis la bonne forme : 'Si j'avais le temps, je ... davantage.'", options: ["lis", "lirais", "lirai", "lisais"], reponseCorrecte: 1 },
                        { texte: "Dans 'Les eleves arrivent et ils s'installent', 'ils' reprend...", options: ["les eleves", "arrivent", "installent", "le temps"], reponseCorrecte: 0 },
                        { texte: "Pour ecrire un texte coherent, il faut notamment...", options: ["changer de sujet a chaque phrase", "utiliser des connecteurs logiques", "supprimer tous les verbes", "eviter la ponctuation"], reponseCorrecte: 1 }
                    ]
                },
                {
                    id: 4,
                    title: "Theatre et argumentation",
                    focus: "Didascalies, repliques, these et arguments.",
                    questions: [
                        { texte: "Dans une piece de theatre, une didascalie sert surtout a...", options: ["indiquer des indications de jeu ou de decor", "remplacer les repliques", "faire rimer les phrases", "nommer l'auteur"], reponseCorrecte: 0 },
                        { texte: "Un dialogue est compose de...", options: ["strophes", "repliques", "couplets", "equations"], reponseCorrecte: 1 },
                        { texte: "Dans un texte argumentatif, la these est...", options: ["l'opinion defendue", "une figure de style", "le titre du texte", "la conclusion seulement"], reponseCorrecte: 0 },
                        { texte: "Un argument sert a...", options: ["decorer une phrase", "soutenir une idee", "supprimer un verbe", "indiquer l'heure"], reponseCorrecte: 1 },
                        { texte: "L'expression 'cependant' introduit souvent...", options: ["une addition", "une opposition", "une cause", "une definition"], reponseCorrecte: 1 },
                        { texte: "Une tirade est...", options: ["une longue prise de parole", "une ponctuation", "une rime finale", "un type de narrateur"], reponseCorrecte: 0 }
                    ]
                },
                {
                    id: 5,
                    title: "Poesie et lexique",
                    focus: "Sons, registres, nuances de vocabulaire et cohesion du texte.",
                    questions: [
                        { texte: "Une repetition de sons consonnes dans une phrase est souvent une...", options: ["alliteration", "metaphore", "ellipse", "synecdoque"], reponseCorrecte: 0 },
                        { texte: "Le registre tragique cherche souvent a faire naitre...", options: ["le rire", "la peur et la pitie", "la curiosite scientifique", "le suspense policier uniquement"], reponseCorrecte: 1 },
                        { texte: "Le mot 'immense' est plus intense que...", options: ["gigantesque", "grand", "colossal", "enorme"], reponseCorrecte: 1 },
                        { texte: "Dans un poeme, un groupe de vers forme souvent...", options: ["une strophe", "une scene", "un chapitre", "une thèse"], reponseCorrecte: 0 },
                        { texte: "Les pronoms et les reprises nominales servent a...", options: ["eviter les repetitions et assurer la cohesion", "allonger les phrases sans raison", "remplacer la ponctuation", "faire des rimes"], reponseCorrecte: 0 },
                        { texte: "L'expression 'un froid glacial' produit un effet de...", options: ["pleonasme ou insistance", "discours indirect", "comparaison", "anaphore"], reponseCorrecte: 0 }
                    ]
                }
            ]
        },
        anglais: {
            title: "Anglais",
            emoji: "🇬🇧",
            desc: "Vocabulaire, grammaire, comprehension, expression et culture anglophone.",
            levels: [
                {
                    id: 1,
                    title: "Bases du quotidien",
                    focus: "Salutations, nombres, jours et expressions utiles.",
                    questions: [
                        { texte: "Comment dit-on 'bonjour' en anglais ?", options: ["Goodbye", "Please", "Hello", "Thank you"], reponseCorrecte: 2 },
                        { texte: "Quel est le bon mot pour 'lundi' ?", options: ["Monday", "Sunday", "Friday", "Tuesday"], reponseCorrecte: 0 },
                        { texte: "Le nombre 'twelve' correspond a...", options: ["20", "12", "2", "11"], reponseCorrecte: 1 },
                        { texte: "Pour demander 'Comment ça va ?', on dit souvent...", options: ["How are you?", "Where are you?", "Who are you?", "How old are you?"], reponseCorrecte: 0 },
                        { texte: "Le mot anglais pour 'chat' est...", options: ["dog", "bird", "cat", "fish"], reponseCorrecte: 2 },
                        { texte: "Comment répond-on poliment à 'Thank you' ?", options: ["Good night", "You're welcome", "See you", "Excuse me"], reponseCorrecte: 1 }
                    ]
                },
                {
                    id: 2,
                    title: "Grammaire essentielle",
                    focus: "Pronoms, verbe be, articles et present simple.",
                    questions: [
                        { texte: "Complète : 'She ... my friend.'", options: ["am", "is", "are", "be"], reponseCorrecte: 1 },
                        { texte: "Quel pronom remplace 'Tom and I' ?", options: ["he", "they", "we", "you"], reponseCorrecte: 2 },
                        { texte: "Complète : 'I have ... apple.'", options: ["a", "an", "the", "some"], reponseCorrecte: 1 },
                        { texte: "Au present simple, 'he play' devient...", options: ["he plays", "he playes", "he playing", "he played"], reponseCorrecte: 0 },
                        { texte: "La forme negative de 'They are ready' est...", options: ["They aren't ready", "They doesn't ready", "They not ready", "They don't are ready"], reponseCorrecte: 0 },
                        { texte: "Quel mot est un adjectif ?", options: ["quickly", "beautiful", "sing", "teacher"], reponseCorrecte: 1 }
                    ]
                },
                {
                    id: 3,
                    title: "Vie quotidienne",
                    focus: "Heure, routines, maison et actions habituelles.",
                    questions: [
                        { texte: "Que signifie 'I get up at seven' ?", options: ["Je mange à sept heures", "Je me leve a sept heures", "Je pars a sept heures", "Je dors a sept heures"], reponseCorrecte: 1 },
                        { texte: "Quel mot correspond à 'cuisine' ?", options: ["kitchen", "bedroom", "garden", "street"], reponseCorrecte: 0 },
                        { texte: "Complète : 'He ... TV every evening.'", options: ["watch", "watches", "watching", "watched"], reponseCorrecte: 1 },
                        { texte: "Pour demander l'heure, on dit...", options: ["What time is it?", "Where time is it?", "How time is it?", "When is time?"], reponseCorrecte: 0 },
                        { texte: "Le mot 'always' exprime...", options: ["une frequence", "une couleur", "un lieu", "une emotion"], reponseCorrecte: 0 },
                        { texte: "Dans 'My brother doesn't like milk', le sujet est...", options: ["doesn't", "milk", "my brother", "like"], reponseCorrecte: 2 }
                    ]
                },
                {
                    id: 4,
                    title: "Comprendre et raconter",
                    focus: "Questions, preterit simple et reperes dans un texte.",
                    questions: [
                        { texte: "Quel auxiliaire utilise-t-on souvent pour poser une question au present simple ?", options: ["do", "have", "will", "can"], reponseCorrecte: 0 },
                        { texte: "Le prétérit de 'go' est...", options: ["goed", "gone", "went", "goes"], reponseCorrecte: 2 },
                        { texte: "Dans un texte, 'yesterday' indique généralement...", options: ["le futur", "le passe", "une obligation", "un lieu"], reponseCorrecte: 1 },
                        { texte: "Que signifie 'There is a book on the table' ?", options: ["Il y a un livre sur la table", "Le livre est sous la table", "La table est dans le livre", "Il n'y a pas de livre"], reponseCorrecte: 0 },
                        { texte: "Complète : 'Did you ... the film?' ", options: ["liked", "like", "likes", "liking"], reponseCorrecte: 1 },
                        { texte: "Le mot 'because' sert surtout à exprimer...", options: ["la cause", "l'opposition", "le lieu", "la comparaison"], reponseCorrecte: 0 }
                    ]
                },
                {
                    id: 5,
                    title: "Expression et modalites",
                    focus: "Can, must, comparatifs et communication pratique.",
                    questions: [
                        { texte: "Que signifie 'can' dans 'I can swim' ?", options: ["devoir", "pouvoir", "vouloir", "avoir"], reponseCorrecte: 1 },
                        { texte: "Complète : 'You ... wear a helmet.'", options: ["must", "can", "like", "are"], reponseCorrecte: 0 },
                        { texte: "Le comparatif de 'small' est...", options: ["more small", "smaller", "the smallest", "most small"], reponseCorrecte: 1 },
                        { texte: "Dans 'My bag is heavier than yours', on compare...", options: ["deux objets", "deux actions", "deux moments", "deux couleurs"], reponseCorrecte: 0 },
                        { texte: "Pour proposer de l'aide, on peut dire...", options: ["Can I help you?", "Do I help you?", "Must I helping you?", "I help can you?"], reponseCorrecte: 0 },
                        { texte: "Quel mot complète bien : 'This exercise is ... than the first one.'", options: ["easy", "easier", "easiest", "more easiest"], reponseCorrecte: 1 }
                    ]
                },
                {
                    id: 6,
                    title: "Culture et comprehension",
                    focus: "Civilisation, repérage d'informations et nuances de sens.",
                    questions: [
                        { texte: "Quelle ville est la capitale du Royaume-Uni ?", options: ["Dublin", "London", "Liverpool", "Manchester"], reponseCorrecte: 1 },
                        { texte: "Dans un message, 'See you soon' signifie...", options: ["A bientot", "Merci beaucoup", "S'il te plait", "Je suis en retard"], reponseCorrecte: 0 },
                        { texte: "Si un texte dit 'He is fond of music', cela signifie qu'il...", options: ["deteste la musique", "aime la musique", "etudie uniquement la musique", "joue toujours du piano"], reponseCorrecte: 1 },
                        { texte: "Le mot 'however' introduit le plus souvent...", options: ["une opposition", "une addition", "une date", "une salutation"], reponseCorrecte: 0 },
                        { texte: "Dans 'She has lived here for two years', l'idée principale est...", options: ["une action future", "une habitude terminee", "une situation qui dure", "une obligation"], reponseCorrecte: 2 },
                        { texte: "Quel mot anglais signifie 'ameliorer' ?", options: ["to break", "to improve", "to borrow", "to answer"], reponseCorrecte: 1 }
                    ]
                }
            ]
        },
        svt: {
            title: "SVT",
            emoji: "🧬",
            desc: "Le vivant, le corps humain, la genetique et la planete Terre.",
            levels: [
                {
                    id: 1,
                    title: "Corps humain",
                    focus: "Circulation, respiration, digestion et reflexes.",
                    questions: [
                        { texte: "Quel organe pompe le sang dans le corps ?", options: ["poumon", "coeur", "foie", "rein"], reponseCorrecte: 1 },
                        { texte: "Les echanges entre l'air et le sang se font surtout dans...", options: ["les alveoles pulmonaires", "l'estomac", "les muscles", "le cerveau"], reponseCorrecte: 0 },
                        { texte: "Le glucose est un nutriment provenant surtout de la digestion des...", options: ["lipides", "protides", "glucides", "vitamines"], reponseCorrecte: 2 },
                        { texte: "Une artere transporte le sang...", options: ["vers le coeur", "hors du coeur", "uniquement dans les poumons", "seulement vers le cerveau"], reponseCorrecte: 1 },
                        { texte: "Un reflexe rapide peut etre commande en priorite par...", options: ["la moelle epiniere", "le foie", "les reins", "la peau"], reponseCorrecte: 0 },
                        { texte: "Respirer permet notamment d'apporter au corps...", options: ["du dioxygene", "du glucose", "de l'amidon", "du calcium"], reponseCorrecte: 0 }
                    ]
                },
                {
                    id: 2,
                    title: "Cellules et heredite",
                    focus: "ADN, chromosomes, reproduction et information genetique.",
                    questions: [
                        { texte: "Le support principal de l'information genetique est...", options: ["l'ADN", "le sang", "l'eau", "le calcium"], reponseCorrecte: 0 },
                        { texte: "Les chromosomes se trouvent dans...", options: ["la membrane", "le noyau", "les poumons", "les os"], reponseCorrecte: 1 },
                        { texte: "L'union d'un spermatozoide et d'un ovule forme...", options: ["un chromosome", "une cellule-oeuf", "une hormone", "un organe"], reponseCorrecte: 1 },
                        { texte: "Deux cellules issues d'une division cellulaire possedent en general...", options: ["aucune information genetique", "la meme information genetique de depart", "toujours des genes totalement differents", "seulement la moitie des chromosomes"], reponseCorrecte: 1 },
                        { texte: "Une caracteristique hereditaire est un caractere...", options: ["transmis de generation en generation", "cree uniquement par le sport", "toujours visible a l'oeil nu", "propre aux plantes seulement"], reponseCorrecte: 0 },
                        { texte: "Chez l'etre humain, les genes sont portes par...", options: ["les organes", "les chromosomes", "les muscles", "les nutriments"], reponseCorrecte: 1 }
                    ]
                },
                {
                    id: 3,
                    title: "Planete et environnement",
                    focus: "Volcanisme, seismes, erosion et equilibres de la Terre.",
                    questions: [
                        { texte: "Le magma qui atteint la surface s'appelle...", options: ["du granite", "de la lave", "du sable", "du carbone"], reponseCorrecte: 1 },
                        { texte: "Les seismes sont souvent lies...", options: ["au mouvement des plaques tectoniques", "a la photosynthese", "a la digestion", "aux marees"], reponseCorrecte: 0 },
                        { texte: "Un fossile apporte des informations sur...", options: ["la musique antique", "la vie et les milieux du passe", "les maths modernes", "la vitesse de la lumiere"], reponseCorrecte: 1 },
                        { texte: "Le dioxyde de carbone est un gaz qui participe...", options: ["a l'effet de serre", "a la digestion des plantes", "a la solidification du granite", "a la formation des chromosomes"], reponseCorrecte: 0 },
                        { texte: "Parmi ces energies, laquelle est renouvelable ?", options: ["charbon", "petrole", "solaire", "gaz naturel"], reponseCorrecte: 2 },
                        { texte: "L'erosion modifie les paysages notamment sous l'action...", options: ["de l'eau et du vent", "du noyau des cellules", "du sucre", "de l'encre"], reponseCorrecte: 0 }
                    ]
                },
                {
                    id: 4,
                    title: "Nutrition et defenses",
                    focus: "Besoins des organes, sang, microbes et reaction immunitaire.",
                    questions: [
                        { texte: "Les muscles ont besoin de dioxygene et de nutriments pour...", options: ["produire de l'energie", "fabriquer des os", "devenir des neurones", "arreter la circulation"], reponseCorrecte: 0 },
                        { texte: "Les globules blancs participent surtout a...", options: ["la digestion", "la defense de l'organisme", "la respiration des plantes", "la fabrication de l'ADN"], reponseCorrecte: 1 },
                        { texte: "Un vaccin permet generalement...", options: ["d'eviter toute fatigue", "de preparer le systeme immunitaire", "de remplacer le sang", "de digerer plus vite"], reponseCorrecte: 1 },
                        { texte: "Les nutriments absorbés passent dans...", options: ["les os uniquement", "le sang", "les cheveux", "les poumons"], reponseCorrecte: 1 },
                        { texte: "Les micro-organismes pathogènes sont...", options: ["toujours utiles", "toujours visibles a l'oeil nu", "capables de provoquer des maladies", "des organes du corps"], reponseCorrecte: 2 },
                        { texte: "Lors d'un effort physique, le rythme cardiaque...", options: ["diminue toujours", "reste fixe", "augmente souvent", "devient nul"], reponseCorrecte: 2 }
                    ]
                },
                {
                    id: 5,
                    title: "Biodiversite et evolution",
                    focus: "Relations dans les ecosystemes, selection et adaptation.",
                    questions: [
                        { texte: "Dans un ecosysteme, un producteur primaire est souvent...", options: ["une plante chlorophyllienne", "un carnivore", "un champignon decomposant seulement", "une roche"], reponseCorrecte: 0 },
                        { texte: "La biodiversite designe...", options: ["une seule espece tres nombreuse", "la diversite des etres vivants", "la quantite d'oxygene de l'air", "la vitesse de reproduction"], reponseCorrecte: 1 },
                        { texte: "Une chaine alimentaire montre...", options: ["des liens de nutrition entre etres vivants", "la forme des chromosomes", "le trajet du sang", "le cycle de l'eau domestique"], reponseCorrecte: 0 },
                        { texte: "Une adaptation favorable augmente souvent...", options: ["les chances de survie", "la taille des cellules uniquement", "le nombre de planetes", "la vitesse de la lumiere"], reponseCorrecte: 0 },
                        { texte: "Les decomposants transforment la matiere organique morte en...", options: ["matiere reutilisable par le milieu", "electricite", "gaz rares seulement", "tissus musculaires"], reponseCorrecte: 0 },
                        { texte: "La selection naturelle correspond a...", options: ["un choix humain en laboratoire uniquement", "une meilleure survie des individus les mieux adaptes", "une disparition obligatoire de toute espece", "un phenomene sans lien avec le milieu"], reponseCorrecte: 1 }
                    ]
                }
            ]
        },
        physique: {
            title: "Physique-Chimie",
            emoji: "🧪",
            desc: "Matiere, transformations, electricite, lumiere et mouvement.",
            levels: [
                {
                    id: 1,
                    title: "Matiere et transformations",
                    focus: "Molecules, atomes, melanges et reactions simples.",
                    questions: [
                        { texte: "Quelle est la formule chimique de l'eau ?", options: ["CO2", "H2O", "O2", "NaCl"], reponseCorrecte: 1 },
                        { texte: "Un atome est electriquement neutre si...", options: ["il n'a aucun electron", "il a autant de protons que d'electrons", "il a plus d'electrons que de protons", "il n'a pas de noyau"], reponseCorrecte: 1 },
                        { texte: "L'eau salee est un melange...", options: ["heterogene", "homogene", "pur", "radioactif"], reponseCorrecte: 1 },
                        { texte: "Pour une combustion, il faut en general...", options: ["du diazote", "du dioxygene", "de l'eau", "du vide"], reponseCorrecte: 1 },
                        { texte: "Une solution de pH 3 est...", options: ["acide", "neutre", "basique", "metalique"], reponseCorrecte: 0 },
                        { texte: "Dans une transformation chimique realisee dans un systeme ferme, la masse...", options: ["disparait", "augmente toujours", "se conserve", "devient nulle"], reponseCorrecte: 2 }
                    ]
                },
                {
                    id: 2,
                    title: "Electricite et lumiere",
                    focus: "Circuits, tensions, conducteurs et decomposition de la lumiere.",
                    questions: [
                        { texte: "Dans un circuit en serie, si une lampe grille...", options: ["les autres restent toujours allumees", "tout le circuit peut s'eteindre", "la tension devient nulle partout", "le generateur disparait"], reponseCorrecte: 1 },
                        { texte: "L'unite de la tension electrique est...", options: ["l'ampere", "le watt", "le volt", "le joule"], reponseCorrecte: 2 },
                        { texte: "Parmi ces materiaux, lequel est bon conducteur electrique ?", options: ["plastique", "verre", "bois sec", "cuivre"], reponseCorrecte: 3 },
                        { texte: "L'intensite du courant se mesure avec...", options: ["un voltmetre", "un amperemetre", "une balance", "un thermometre"], reponseCorrecte: 1 },
                        { texte: "Pourquoi est-il dangereux de manipuler une prise avec les mains mouillees ?", options: ["l'eau peut conduire le courant", "la prise devient plus legere", "le courant s'arrete", "la tension disparait"], reponseCorrecte: 0 },
                        { texte: "Un prisme permet de decomposer la lumiere blanche en...", options: ["sons", "couleurs", "electrons", "vapeur"], reponseCorrecte: 1 }
                    ]
                },
                {
                    id: 3,
                    title: "Mouvements et forces",
                    focus: "Vitesse, trajectoire, actions mecaniques et frottements.",
                    questions: [
                        { texte: "La vitesse moyenne se calcule par...", options: ["distance x temps", "distance / temps", "temps / distance", "distance + temps"], reponseCorrecte: 1 },
                        { texte: "Un coureur parcourt 150 m en 10 s. Sa vitesse moyenne est...", options: ["10 m/s", "12 m/s", "15 m/s", "20 m/s"], reponseCorrecte: 2 },
                        { texte: "La trajectoire d'un satellite autour de la Terre peut etre...", options: ["rectiligne", "circulaire", "fixe", "immobile"], reponseCorrecte: 1 },
                        { texte: "En physique, une force se represente souvent par...", options: ["un cercle", "une fleche", "une fraction", "une photo"], reponseCorrecte: 1 },
                        { texte: "Dans le vide, un objet lourd tombe-t-il forcement plus vite qu'un objet leger ?", options: ["oui", "non", "seulement la nuit", "cela depend de la couleur"], reponseCorrecte: 1 },
                        { texte: "Les frottements ont souvent pour effet...", options: ["d'accelerer automatiquement un objet", "de ralentir le mouvement", "de supprimer la masse", "de rendre l'objet invisible"], reponseCorrecte: 1 }
                    ]
                },
                {
                    id: 4,
                    title: "Energie et puissance",
                    focus: "Conversions d'energie, puissance electrique et chaleur.",
                    questions: [
                        { texte: "Une lampe allumee convertit principalement l'energie electrique en...", options: ["lumiere et chaleur", "masse", "matiere solide", "vide"], reponseCorrecte: 0 },
                        { texte: "L'unite de la puissance electrique est...", options: ["le volt", "le joule", "le watt", "l'ampere"], reponseCorrecte: 2 },
                        { texte: "Un appareil de 1000 W consomme plus de puissance qu'un appareil de...", options: ["1500 W", "100 W", "1200 W", "2000 W"], reponseCorrecte: 1 },
                        { texte: "Lorsqu'on chauffe un corps, sa temperature...", options: ["baisse toujours", "peut augmenter", "devient negative obligatoirement", "disparait"], reponseCorrecte: 1 },
                        { texte: "Une energie renouvelable est par exemple...", options: ["le charbon", "le petrole", "l'energie eolienne", "le gazole"], reponseCorrecte: 2 },
                        { texte: "Dans une chaine energetique, un convertisseur est...", options: ["un appareil qui transforme une forme d'energie", "une unite de mesure", "un metal precieux", "un type de molecule"], reponseCorrecte: 0 }
                    ]
                },
                {
                    id: 5,
                    title: "Signaux et optique",
                    focus: "Propagation de la lumiere, sons et transmission d'information.",
                    questions: [
                        { texte: "La lumiere se propage en ligne droite dans...", options: ["un milieu homogene", "tous les solides seulement", "le vide uniquement", "aucun milieu"], reponseCorrecte: 0 },
                        { texte: "Le son a besoin pour se propager...", options: ["d'un milieu materiel", "de lumiere", "d'un aimant", "d'un vide parfait"], reponseCorrecte: 0 },
                        { texte: "Un miroir plan permet surtout d'obtenir...", options: ["une image symetrique", "une combustion", "un courant electrique", "une masse plus grande"], reponseCorrecte: 0 },
                        { texte: "La frequence d'un son est liee a...", options: ["sa hauteur", "sa couleur", "sa masse", "sa vitesse de chute"], reponseCorrecte: 0 },
                        { texte: "Un signal numerique transmet une information sous forme...", options: ["continue uniquement", "de valeurs codees", "de rayons X seulement", "de chaleur pure"], reponseCorrecte: 1 },
                        { texte: "Quand un rayon lumineux change de direction en passant d'un milieu a un autre, on parle de...", options: ["combustion", "refraction", "dissolution", "conduction"], reponseCorrecte: 1 }
                    ]
                }
            ]
        }
    };

    const subjectColors = {
        maths: "var(--neon-maths)",
        francais: "var(--neon-francais)",
        anglais: "var(--neon-anglais)",
        svt: "var(--neon-svt)",
        physique: "var(--neon-physique)"
    };

    const praiseMessages = ["Super !", "Exact !", "Parfait !", "Bravo !"];
    const wrongMessages = ["Oups !", "Presque !", "Raté !", "Pas encore !"];
    const subjectCelebrationPalettes = {
        maths: ["#00f0ff", "#8ef7ff", "#00b7ff", "#ffffff"],
        francais: ["#b026ff", "#d88dff", "#7a5cff", "#ffffff"],
        anglais: ["#4f7cff", "#7fd6ff", "#ff6b8a", "#ffffff"],
        svt: ["#00ff66", "#8cffc0", "#c8ffe4", "#ffffff"],
        physique: ["#ff5e00", "#ffb347", "#ffd166", "#ffffff"]
    };
    const wrongCelebrationPalette = ["#ff007a", "#ff4d9d", "#ffc1da", "#ffffff"];

    const generalTitles = [
        "Apprenti Savant",
        "Explorateur du College",
        "Strategiste de 4e",
        "Esprit Methodique",
        "Pilote du Cycle 4",
        "Maitre des Modules",
        "Champion des Matieres",
        "Architecte des Savoirs",
        "Legende de 4e"
    ];
    const subjectRankTitles = [
        "Decouverte",
        "Apprenti",
        "Confirme",
        "Solide",
        "Expert",
        "Maitre",
        "Elite"
    ];

    // ==========================================
    // 3. Elements DOM principaux
    // ==========================================
    const subjectCards = document.querySelectorAll(".subject-card");
    const workspaceContent = document.getElementById("workspace-content");
    const quizOverlay = document.getElementById("quiz-overlay");
    const closeQuizBtn = document.getElementById("close-quiz-btn");
    const quizContent = document.getElementById("quiz-content");
    const quizTitle = document.getElementById("quiz-title");
    const levelBadge = document.querySelector(".level-badge");
    const levelTitle = document.querySelector(".level-title");
    const xpContainer = document.querySelector(".xp-container");
    const xpProgress = document.querySelector(".xp-progress");

    let currentSubjectKey = "";
    let currentLevelId = 1;
    let currentQuestions = [];
    let currentQuestionIndex = 0;
    let currentLevelConfig = null;
    let score = 0;
    let isAnswering = false;

    // ==========================================
    // 4. Progression persistante
    // ==========================================
    function createDefaultProgress() {
        const subjects = {};
        Object.keys(subjectCatalog).forEach((subjectKey) => {
            subjects[subjectKey] = {
                unlockedLevel: 1,
                completedLevels: [],
                bestScores: {}
            };
        });

        return { subjects };
    }

    function sanitizeProgress(rawProgress) {
        const fallback = createDefaultProgress();
        if (!rawProgress || typeof rawProgress !== "object" || !rawProgress.subjects) {
            return fallback;
        }

        Object.keys(subjectCatalog).forEach((subjectKey) => {
            const rawSubject = rawProgress.subjects[subjectKey] || {};
            const totalLevels = subjectCatalog[subjectKey].levels.length;

            fallback.subjects[subjectKey] = {
                unlockedLevel: Math.min(Math.max(Number(rawSubject.unlockedLevel) || 1, 1), totalLevels),
                completedLevels: Array.isArray(rawSubject.completedLevels)
                    ? rawSubject.completedLevels
                        .map((value) => Number(value))
                        .filter((value) => value >= 1 && value <= totalLevels)
                    : [],
                bestScores: {}
            };

            if (rawSubject.bestScores && typeof rawSubject.bestScores === "object") {
                Object.entries(rawSubject.bestScores).forEach(([levelId, bestScore]) => {
                    const normalizedLevelId = Number(levelId);
                    if (normalizedLevelId >= 1 && normalizedLevelId <= totalLevels) {
                        fallback.subjects[subjectKey].bestScores[String(normalizedLevelId)] = Math.max(
                            0,
                            Math.min(Number(bestScore) || 0, QUESTIONS_PER_LEVEL)
                        );
                    }
                });
            }

            fallback.subjects[subjectKey].completedLevels = [...new Set(fallback.subjects[subjectKey].completedLevels)].sort((a, b) => a - b);
        });

        return fallback;
    }

    function loadProgress() {
        try {
            const savedProgress = localStorage.getItem(STORAGE_KEY);
            return sanitizeProgress(savedProgress ? JSON.parse(savedProgress) : null);
        } catch (error) {
            return createDefaultProgress();
        }
    }

    function saveProgress() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progressState));
    }

    const progressState = loadProgress();

    function getSubjectState(subjectKey) {
        return progressState.subjects[subjectKey];
    }

    function computeSubjectStats(subjectKey) {
        const subject = subjectCatalog[subjectKey];
        const subjectState = getSubjectState(subjectKey);
        const totalLevels = subject.levels.length;
        const completedLevels = subjectState.completedLevels.length;
        const percent = Math.round((completedLevels / totalLevels) * 100);
        const unlockedLevel = Math.min(subjectState.unlockedLevel, totalLevels);
        const nextPlayableLevel = completedLevels === totalLevels ? totalLevels : unlockedLevel;
        const totalBestScore = subject.levels.reduce((sum, level) => {
            return sum + (subjectState.bestScores[String(level.id)] || 0);
        }, 0);
        const subjectXp = subject.levels.reduce((sum, level) => {
            const bestScore = subjectState.bestScores[String(level.id)] || 0;
            const isCompleted = subjectState.completedLevels.includes(level.id);
            return sum + (bestScore * XP_PER_CORRECT) + (isCompleted ? XP_PER_LEVEL_CLEAR : 0);
        }, 0);
        const subjectLevel = Math.floor(subjectXp / XP_PER_SUBJECT_LEVEL) + 1;
        const subjectXpIntoLevel = subjectXp % XP_PER_SUBJECT_LEVEL;
        const subjectXpPercent = Math.round((subjectXpIntoLevel / XP_PER_SUBJECT_LEVEL) * 100);

        return {
            totalLevels,
            completedLevels,
            percent,
            unlockedLevel,
            nextPlayableLevel,
            totalBestScore,
            subjectXp,
            subjectLevel,
            subjectXpIntoLevel,
            subjectXpPercent,
            subjectLevelTitle: subjectRankTitles[Math.min(subjectLevel - 1, subjectRankTitles.length - 1)]
        };
    }

    function computeGlobalStats() {
        let totalXp = 0;
        let completedLevels = 0;
        let totalLevels = 0;

        Object.keys(subjectCatalog).forEach((subjectKey) => {
            const subject = subjectCatalog[subjectKey];
            const subjectState = getSubjectState(subjectKey);

            totalLevels += subject.levels.length;
            completedLevels += subjectState.completedLevels.length;

            subject.levels.forEach((level) => {
                const bestScore = subjectState.bestScores[String(level.id)] || 0;
                const isCompleted = subjectState.completedLevels.includes(level.id);
                totalXp += bestScore * XP_PER_CORRECT;
                if (isCompleted) {
                    totalXp += XP_PER_LEVEL_CLEAR;
                }
            });
        });

        const level = Math.floor(totalXp / XP_PER_GENERAL_LEVEL) + 1;
        const xpIntoLevel = totalXp % XP_PER_GENERAL_LEVEL;
        const xpPercent = Math.round((xpIntoLevel / XP_PER_GENERAL_LEVEL) * 100);

        return {
            totalXp,
            xpIntoLevel,
            xpPercent,
            level,
            completedLevels,
            totalLevels,
            title: generalTitles[Math.min(level - 1, generalTitles.length - 1)]
        };
    }

    function updateDashboardProgress() {
        const globalStats = computeGlobalStats();

        levelBadge.textContent = `Niveau ${globalStats.level}`;
        levelTitle.textContent = globalStats.title;
        xpProgress.style.width = `${globalStats.xpPercent}%`;
        xpContainer.title = `${globalStats.xpIntoLevel}/${XP_PER_GENERAL_LEVEL} XP vers le niveau ${globalStats.level + 1}`;

        subjectCards.forEach((card) => {
            const subjectKey = card.getAttribute("data-subject");
            const stats = computeSubjectStats(subjectKey);
            const progressText = card.querySelector(".progress-text");
            const progressFill = card.querySelector(".progress-fill");

            if (progressText) {
                progressText.textContent = `Nv. ${stats.subjectLevel} • Module ${stats.nextPlayableLevel} • ${stats.completedLevels}/${stats.totalLevels}`;
            }

            if (progressFill) {
                progressFill.style.width = `${stats.percent}%`;
            }

            card.setAttribute("title", `${subjectCatalog[subjectKey].title} • Niveau matiere ${stats.subjectLevel} (${stats.subjectLevelTitle}) • ${stats.completedLevels}/${stats.totalLevels} niveaux valides`);
        });
    }

    function syncProgressViews(subjectKey = currentSubjectKey) {
        updateDashboardProgress();

        if (subjectKey) {
            renderSubjectWorkspace(subjectKey);
        }
    }

    function getCelebrationLayer() {
        let layer = document.getElementById("quiz-celebration-layer");

        if (!layer) {
            layer = document.createElement("div");
            layer.id = "quiz-celebration-layer";
            layer.className = "quiz-celebration-layer";
            document.body.appendChild(layer);
        }

        return layer;
    }

    function clearCelebrationLayer() {
        const layer = document.getElementById("quiz-celebration-layer");
        if (layer) {
            layer.replaceChildren();
        }
    }

    function getCelebrationPalette(subjectKey) {
        return subjectCelebrationPalettes[subjectKey] || subjectCelebrationPalettes.maths;
    }

    function formatScoreLabel(value) {
        return `${value} bonne${value > 1 ? "s" : ""} reponse${value > 1 ? "s" : ""}`;
    }

    function createCorrectShockwave(button, color) {
        const wave = document.createElement("span");
        wave.className = "quiz-correct-ripple";
        wave.style.setProperty("--celebration-color", color);
        button.appendChild(wave);
        setTimeout(() => wave.remove(), 650);
    }

    function createWrongShockwave(button, color) {
        const wave = document.createElement("span");
        wave.className = "quiz-wrong-ripple";
        wave.style.setProperty("--celebration-color", color);
        button.appendChild(wave);
        setTimeout(() => wave.remove(), 700);
    }

    function createPraisePopup(button, color) {
        const rect = button.getBoundingClientRect();
        const layer = getCelebrationLayer();
        const praise = document.createElement("div");
        const rotation = `${((Math.random() * 10) - 5).toFixed(2)}deg`;

        praise.className = "quiz-praise-pop";
        praise.textContent = praiseMessages[Math.floor(Math.random() * praiseMessages.length)];
        praise.style.left = `${rect.left + (rect.width / 2)}px`;
        praise.style.top = `${rect.top - 8}px`;
        praise.style.setProperty("--celebration-color", color);
        praise.style.setProperty("--praise-rotate", rotation);

        layer.appendChild(praise);
        setTimeout(() => praise.remove(), 1000);
    }

    function createWrongPopup(button, color) {
        const rect = button.getBoundingClientRect();
        const layer = getCelebrationLayer();
        const warning = document.createElement("div");
        const rotation = `${((Math.random() * 10) - 5).toFixed(2)}deg`;

        warning.className = "quiz-warning-pop";
        warning.textContent = wrongMessages[Math.floor(Math.random() * wrongMessages.length)];
        warning.style.left = `${rect.left + (rect.width / 2)}px`;
        warning.style.top = `${rect.top - 4}px`;
        warning.style.setProperty("--celebration-color", color);
        warning.style.setProperty("--praise-rotate", rotation);

        layer.appendChild(warning);
        setTimeout(() => warning.remove(), 1100);
    }

    function createParticleSvg(shape, color) {
        if (shape === "star") {
            return `
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="${color}" d="M12 1.8l2.83 5.74 6.34.92-4.58 4.46 1.08 6.31L12 16.34 6.33 19.23l1.08-6.31L2.83 8.46l6.34-.92L12 1.8z"/>
                </svg>
            `;
        }

        if (shape === "triangle") {
            return `
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="${color}" d="M12 3l9 18H3L12 3z"/>
                </svg>
            `;
        }

        return `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="9" fill="${color}"/>
            </svg>
        `;
    }

    function launchSvgConfettiBurst(button, palette) {
        const layer = getCelebrationLayer();
        const rect = button.getBoundingClientRect();
        const shapes = ["circle", "triangle", "star"];
        const particleCount = 18;
        const originX = rect.left + (rect.width / 2);
        const originY = rect.top + (rect.height / 2);

        for (let index = 0; index < particleCount; index++) {
            const shape = shapes[index % shapes.length];
            const particle = document.createElement("span");
            const distanceX = (Math.random() - 0.5) * 170;
            const distanceY = -70 - (Math.random() * 130);
            const rotation = `${(Math.random() * 300) - 150}deg`;
            const scale = (0.75 + Math.random() * 0.7).toFixed(2);
            const duration = `${700 + Math.round(Math.random() * 380)}ms`;
            const delay = `${Math.round(Math.random() * 70)}ms`;
            const size = `${12 + Math.round(Math.random() * 10)}px`;
            const color = palette[index % palette.length];

            particle.className = "quiz-confetti-particle";
            particle.innerHTML = createParticleSvg(shape, color);
            particle.style.left = `${originX}px`;
            particle.style.top = `${originY}px`;
            particle.style.setProperty("--tx", `${distanceX.toFixed(2)}px`);
            particle.style.setProperty("--ty", `${distanceY.toFixed(2)}px`);
            particle.style.setProperty("--particle-rotate", rotation);
            particle.style.setProperty("--particle-scale", scale);
            particle.style.setProperty("--particle-duration", duration);
            particle.style.setProperty("--particle-delay", delay);
            particle.style.width = size;
            particle.style.height = size;

            layer.appendChild(particle);
            setTimeout(() => particle.remove(), 1400);
        }
    }

    function launchCanvasConfettiBurst(button, palette) {
        if (typeof window.confetti !== "function") {
            return;
        }

        const rect = button.getBoundingClientRect();
        const origin = {
            x: (rect.left + (rect.width / 2)) / window.innerWidth,
            y: (rect.top + (rect.height * 0.45)) / window.innerHeight
        };

        [
            { angle: 72, spread: 38, particleCount: 16 },
            { angle: 108, spread: 38, particleCount: 16 },
            { angle: 90, spread: 52, particleCount: 22 }
        ].forEach((burst) => {
            window.confetti({
                particleCount: burst.particleCount,
                angle: burst.angle,
                spread: burst.spread,
                startVelocity: 44,
                decay: 0.93,
                gravity: 1.05,
                scalar: 0.95,
                ticks: 120,
                origin,
                colors: palette,
                zIndex: 1200
            });
        });
    }

    function launchErrorParticleBurst(button, palette) {
        const layer = getCelebrationLayer();
        const rect = button.getBoundingClientRect();
        const shapes = ["triangle", "triangle", "circle"];
        const particleCount = 14;
        const originX = rect.left + (rect.width / 2);
        const originY = rect.top + (rect.height / 2);

        for (let index = 0; index < particleCount; index++) {
            const shape = shapes[index % shapes.length];
            const particle = document.createElement("span");
            const distanceX = (Math.random() - 0.5) * 135;
            const distanceY = -20 - (Math.random() * 55);
            const rotation = `${(Math.random() * 260) - 130}deg`;
            const scale = (0.65 + Math.random() * 0.55).toFixed(2);
            const duration = `${560 + Math.round(Math.random() * 260)}ms`;
            const delay = `${Math.round(Math.random() * 40)}ms`;
            const size = `${10 + Math.round(Math.random() * 8)}px`;
            const color = palette[index % palette.length];

            particle.className = "quiz-error-particle";
            particle.innerHTML = createParticleSvg(shape, color);
            particle.style.left = `${originX}px`;
            particle.style.top = `${originY}px`;
            particle.style.setProperty("--tx", `${distanceX.toFixed(2)}px`);
            particle.style.setProperty("--ty", `${distanceY.toFixed(2)}px`);
            particle.style.setProperty("--particle-rotate", rotation);
            particle.style.setProperty("--particle-scale", scale);
            particle.style.setProperty("--particle-duration", duration);
            particle.style.setProperty("--particle-delay", delay);
            particle.style.width = size;
            particle.style.height = size;

            layer.appendChild(particle);
            setTimeout(() => particle.remove(), 1100);
        }
    }

    function animateQuizScoreGain(xpAmount, color) {
        const scorePill = document.getElementById("quiz-score-pill");
        const scoreValue = document.getElementById("quiz-score-value");

        if (!scorePill || !scoreValue) {
            return;
        }

        scoreValue.textContent = formatScoreLabel(score);
        scorePill.style.setProperty("--celebration-color", color);
        scoreValue.style.setProperty("--celebration-color", color);

        scorePill.classList.remove("quiz-score-pop");
        scoreValue.classList.remove("quiz-score-value-pop");
        void scorePill.offsetWidth;

        scorePill.classList.add("quiz-score-pop");
        scoreValue.classList.add("quiz-score-value-pop");

        const xpBurst = document.createElement("span");
        xpBurst.className = "quiz-xp-burst";
        xpBurst.textContent = `+${xpAmount} XP`;
        xpBurst.style.setProperty("--celebration-color", color);
        scorePill.appendChild(xpBurst);

        setTimeout(() => {
            scorePill.classList.remove("quiz-score-pop");
            scoreValue.classList.remove("quiz-score-value-pop");
            xpBurst.remove();
        }, 1000);
    }

    function animateQuizScoreMiss(color) {
        const scorePill = document.getElementById("quiz-score-pill");
        const scoreValue = document.getElementById("quiz-score-value");

        if (!scorePill || !scoreValue) {
            return;
        }

        scoreValue.textContent = formatScoreLabel(score);
        scorePill.style.setProperty("--celebration-color", color);
        scoreValue.style.setProperty("--celebration-color", color);

        scorePill.classList.remove("quiz-score-warning");
        scoreValue.classList.remove("quiz-score-warning-value");
        void scorePill.offsetWidth;

        scorePill.classList.add("quiz-score-warning");
        scoreValue.classList.add("quiz-score-warning-value");

        setTimeout(() => {
            scorePill.classList.remove("quiz-score-warning");
            scoreValue.classList.remove("quiz-score-warning-value");
        }, 900);
    }

    function triggerCorrectCelebration(button) {
        const palette = getCelebrationPalette(currentSubjectKey);
        const primaryColor = palette[0];

        button.style.setProperty("--celebration-color", primaryColor);
        button.classList.remove("celebrating-correct");
        void button.offsetWidth;
        button.classList.add("celebrating-correct");

        createCorrectShockwave(button, primaryColor);
        createPraisePopup(button, primaryColor);
        launchSvgConfettiBurst(button, palette);
        launchCanvasConfettiBurst(button, palette);
        animateQuizScoreGain(XP_PER_CORRECT, primaryColor);

        setTimeout(() => button.classList.remove("celebrating-correct"), 1200);
    }

    function triggerWrongCelebration(button) {
        const palette = wrongCelebrationPalette;
        const primaryColor = palette[0];

        button.style.setProperty("--celebration-color", primaryColor);
        button.classList.remove("celebrating-wrong");
        void button.offsetWidth;
        button.classList.add("celebrating-wrong");

        createWrongShockwave(button, primaryColor);
        createWrongPopup(button, primaryColor);
        launchErrorParticleBurst(button, palette);
        animateQuizScoreMiss(primaryColor);

        setTimeout(() => button.classList.remove("celebrating-wrong"), 950);
    }

    // ==========================================
    // 5. Animations des cartes
    // ==========================================
    function injectCardAnimationLayers(card, subjectKey) {
        if (subjectKey === "maths") {
            const bgMaths = document.createElement("div");
            bgMaths.className = "bg-maths animation-layer";
            bgMaths.innerHTML = `
                <span class="maths-grid"></span>
                <span class="maths-curve"></span>
                <span class="maths-shape maths-circle"></span>
                <span class="maths-shape maths-triangle"></span>
                <span class="maths-formula formula-1">x²</span>
                <span class="maths-formula formula-2">π</span>
                <span class="maths-formula formula-3">√16</span>
                <span class="maths-formula formula-4">Δ</span>
                <span class="maths-formula formula-5">3/4</span>
            `;
            card.appendChild(bgMaths);
        }

        if (subjectKey === "francais") {
            const bgFrancais = document.createElement("div");
            bgFrancais.className = "bg-francais animation-layer";
            bgFrancais.innerHTML = `
                <span class="francais-ink"></span>
                <span class="francais-line francais-line-1"></span>
                <span class="francais-line francais-line-2"></span>
                <span class="francais-line francais-line-3"></span>
                <span class="francais-quote quote-open">«</span>
                <span class="francais-quote quote-close">»</span>
            `;
            card.appendChild(bgFrancais);
        }

        if (subjectKey === "anglais") {
            const bgAnglais = document.createElement("div");
            bgAnglais.className = "bg-anglais animation-layer";
            bgAnglais.innerHTML = `
                <span class="anglais-notebook"></span>
                <span class="anglais-bubble anglais-bubble-1">HELLO!</span>
                <span class="anglais-bubble anglais-bubble-2">HOW ARE YOU?</span>
                <span class="anglais-bubble anglais-bubble-3">LET'S SPEAK</span>
                <span class="anglais-chip anglais-chip-1">EN</span>
                <span class="anglais-chip anglais-chip-2">ABC</span>
                <span class="anglais-underline"></span>
            `;
            card.appendChild(bgAnglais);
        }

        if (subjectKey === "svt") {
            const bgSVT = document.createElement("div");
            bgSVT.className = "bg-svt animation-layer";
            bgSVT.innerHTML = `
                <span class="svt-wave"></span>
                <span class="svt-cell svt-cell-1"></span>
                <span class="svt-cell svt-cell-2"></span>
                <span class="svt-cell svt-cell-3"></span>
                <span class="svt-cell svt-cell-4"></span>
            `;
            card.appendChild(bgSVT);
        }

        if (subjectKey === "physique") {
            const bgPhysique = document.createElement("div");
            bgPhysique.className = "bg-physique animation-layer";
            bgPhysique.innerHTML = `
                <span class="atom-core"></span>
                <span class="atom-orbit orbit-1"></span>
                <span class="atom-orbit orbit-2"></span>
                <span class="atom-orbit orbit-3"></span>
                <span class="energy-particle particle-1"></span>
                <span class="energy-particle particle-2"></span>
                <span class="energy-particle particle-3"></span>
            `;
            card.appendChild(bgPhysique);
        }
    }

    function setupFrenchFloatingFragments(card, subjectKey) {
        let floatTimer = null;
        let activeFragments = 0;
        const maxFragments = 3;
        let isHoverActive = false;

        function removeFloatingLetter(letter) {
            if (!letter || !letter.parentNode) {
                return;
            }

            letter.remove();
            activeFragments = Math.max(0, activeFragments - 1);
        }

        function spawnFloatingLetter() {
            if (subjectKey !== "francais" || !isHoverActive || activeFragments >= maxFragments) {
                return;
            }

            activeFragments++;
            const letter = document.createElement("span");
            letter.className = "floating-letter";
            const fragments = ["verbe", "rime", "metaphore", "accord", "poeme", "syllabe", "roman", "« »", "e", "a", "c", "?", "..."];
            const fragment = fragments[Math.floor(Math.random() * fragments.length)];

            letter.textContent = fragment;
            letter.style.fontSize = fragment.length > 3 ? "1rem" : "2.1rem";
            letter.style.letterSpacing = fragment.length > 3 ? "0.04em" : "0";
            letter.style.left = `${Math.floor(Math.random() * 70) + 15}%`;
            letter.classList.add(`float-var-${Math.floor(Math.random() * 3) + 1}`);
            letter.addEventListener("animationend", () => removeFloatingLetter(letter), { once: true });

            card.appendChild(letter);
        }

        function scheduleFloatingLetter() {
            if (subjectKey !== "francais" || !isHoverActive) {
                return;
            }

            spawnFloatingLetter();
            floatTimer = setTimeout(scheduleFloatingLetter, Math.floor(Math.random() * 450) + 650);
        }

        card.addEventListener("mouseenter", () => {
            if (subjectKey === "francais" && !isHoverActive) {
                isHoverActive = true;
                scheduleFloatingLetter();
            }
        });

        card.addEventListener("mouseleave", () => {
            if (floatTimer) {
                clearTimeout(floatTimer);
                floatTimer = null;
            }

            isHoverActive = false;
            const letters = card.querySelectorAll(".floating-letter");
            letters.forEach((letter) => {
                letter.style.opacity = "0";
                letter.style.transition = "opacity 0.3s ease";
                setTimeout(() => removeFloatingLetter(letter), 300);
            });
        });
    }

    subjectCards.forEach((card) => {
        const subjectKey = card.getAttribute("data-subject");
        injectCardAnimationLayers(card, subjectKey);
        setupFrenchFloatingFragments(card, subjectKey);

        card.addEventListener("mousemove", (event) => {
            requestAnimationFrame(() => {
                const rect = card.getBoundingClientRect();
                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -10;
                const rotateY = ((x - centerX) / centerX) * 10;

                card.style.setProperty("--rx", `${rotateX}deg`);
                card.style.setProperty("--ry", `${rotateY}deg`);

                if (subjectKey === "physique") {
                    card.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
                    card.style.setProperty("--my", `${(y / rect.height) * 100}%`);
                }
            });
        });

        card.addEventListener("mouseleave", () => {
            card.style.setProperty("--rx", "0deg");
            card.style.setProperty("--ry", "0deg");
        });

        card.addEventListener("mousedown", (event) => {
            createRipple(event, card);
            addSpringClick(card);
        });

        card.addEventListener("click", () => {
            showLoader(subjectKey);
            setTimeout(() => {
                renderSubjectWorkspace(subjectKey);
            }, 750);
        });
    });

    // ==========================================
    // 6. Espace de travail et niveaux
    // ==========================================
    function showLoader(subjectKey) {
        const color = subjectColors[subjectKey];
        workspaceContent.className = "workspace-content";
        workspaceContent.innerHTML = "";

        setTimeout(() => {
            workspaceContent.innerHTML = `
                <div class="empty-state blur-slide-up">
                    <div class="loader" style="border-left-color: ${color};"></div>
                    <p style="margin-top: 1rem; color: var(--text-secondary);">Chargement des niveaux de ${subjectCatalog[subjectKey].title}...</p>
                </div>
            `;
        }, 40);
    }

    function renderSubjectWorkspace(subjectKey) {
        currentSubjectKey = subjectKey;
        const subject = subjectCatalog[subjectKey];
        const stats = computeSubjectStats(subjectKey);
        const color = subjectColors[subjectKey];
        const subjectState = getSubjectState(subjectKey);

        const moduleCards = subject.levels.map((level) => {
            const isUnlocked = level.id <= subjectState.unlockedLevel;
            const isCompleted = subjectState.completedLevels.includes(level.id);
            const isCurrent = level.id === stats.nextPlayableLevel;
            const bestScore = subjectState.bestScores[String(level.id)] || 0;

            let statusLabel = "Verrouille";
            if (isCompleted) {
                statusLabel = "Valide";
            } else if (isUnlocked) {
                statusLabel = isCurrent ? "A faire" : "Debloque";
            }

            return `
                <article class="module-card ${isUnlocked ? "unlocked" : "locked"} ${isCompleted ? "completed" : ""} ${isCurrent ? "current" : ""}">
                    <div class="module-card-top">
                        <span class="module-level-tag" style="color:${color}; border-color:${color};">Niveau ${level.id}</span>
                        <span class="module-status">${statusLabel}</span>
                    </div>
                    <h3>${level.title}</h3>
                    <p>${level.focus}</p>
                    <div class="module-card-meta">
                        <span>${QUESTIONS_PER_LEVEL} questions</span>
                        <span>Objectif ${PASS_SCORE}/${QUESTIONS_PER_LEVEL}</span>
                        <span>Meilleur ${bestScore}/${QUESTIONS_PER_LEVEL}</span>
                    </div>
                    ${
                        isUnlocked
                            ? `<button class="module-play-btn interactive-btn" data-subject="${subjectKey}" data-level="${level.id}" style="--module-color:${color};">${isCompleted ? "Rejouer" : "Lancer ce niveau"}</button>`
                            : `<div class="module-locked-note">Valide le niveau precedent pour debloquer celui-ci.</div>`
                    }
                </article>
            `;
        }).join("");

        workspaceContent.innerHTML = `
            <div class="subject-session blur-slide-up">
                <div class="subject-session-header">
                    <div class="subject-main-info">
                        <span class="subject-emoji" style="filter: drop-shadow(0 0 18px ${color});">${subject.emoji}</span>
                        <div>
                            <h2 style="color:${color};">${subject.title}</h2>
                            <p>${subject.desc}</p>
                        </div>
                    </div>
                    <button class="start-btn interactive-btn" data-subject="${subjectKey}" data-level="${stats.nextPlayableLevel}" style="box-shadow: 0 0 15px ${color}40; border-color: ${color};">
                        ${stats.completedLevels === stats.totalLevels ? "Rejouer un niveau" : `Commencer le niveau ${stats.nextPlayableLevel}`}
                    </button>
                </div>

                <div class="subject-level-panel" style="--subject-color:${color};">
                    <div class="subject-level-copy">
                        <span class="subject-level-badge">Niveau matiere ${stats.subjectLevel}</span>
                        <strong>${stats.subjectLevelTitle}</strong>
                    </div>
                    <div class="subject-level-meter">
                        <div class="subject-level-meter-fill" style="width:${stats.subjectXpPercent}%; background:${color}; box-shadow: 0 0 14px ${color};"></div>
                    </div>
                    <p>${stats.subjectXpIntoLevel}/${XP_PER_SUBJECT_LEVEL} XP vers le niveau matiere ${stats.subjectLevel + 1}</p>
                </div>

                <div class="subject-stats-grid">
                    <div class="subject-stat-pill">
                        <strong>Module en cours</strong>
                        <span>${stats.nextPlayableLevel}/${stats.totalLevels}</span>
                    </div>
                    <div class="subject-stat-pill">
                        <strong>Progression</strong>
                        <span>${stats.completedLevels}/${stats.totalLevels} valides</span>
                    </div>
                    <div class="subject-stat-pill">
                        <strong>Meilleur cumul</strong>
                        <span>${stats.totalBestScore}/${stats.totalLevels * QUESTIONS_PER_LEVEL}</span>
                    </div>
                    <div class="subject-stat-pill">
                        <strong>XP matiere</strong>
                        <span>${stats.subjectXp} XP</span>
                    </div>
                </div>

                <div class="workspace-progress">
                    <div class="workspace-progress-bar">
                        <div class="workspace-progress-fill" style="width:${stats.percent}%; background:${color}; box-shadow: 0 0 14px ${color};"></div>
                    </div>
                    <span>${stats.percent}% du parcours ${subject.title} termine</span>
                </div>

                <div class="module-grid">
                    ${moduleCards}
                </div>
            </div>
        `;
    }

    document.addEventListener("click", (event) => {
        const moduleButton = event.target.closest(".module-play-btn");
        if (moduleButton) {
            const subjectKey = moduleButton.getAttribute("data-subject");
            const levelId = Number(moduleButton.getAttribute("data-level"));
            setTimeout(() => openQuiz(subjectKey, levelId), 250);
            return;
        }

        const startButton = event.target.closest(".start-btn[data-subject]");
        if (startButton) {
            const subjectKey = startButton.getAttribute("data-subject");
            const levelId = Number(startButton.getAttribute("data-level")) || null;
            setTimeout(() => openQuiz(subjectKey, levelId), 250);
        }
    });

    // ==========================================
    // 7. QCM plein ecran
    // ==========================================
    closeQuizBtn.addEventListener("click", closeQuiz);

    function getPlayableLevel(subjectKey, requestedLevelId) {
        const subject = subjectCatalog[subjectKey];
        const subjectState = getSubjectState(subjectKey);
        const allowedLevelId = requestedLevelId && requestedLevelId <= subjectState.unlockedLevel
            ? requestedLevelId
            : computeSubjectStats(subjectKey).nextPlayableLevel;

        return subject.levels.find((level) => level.id === allowedLevelId) || subject.levels[0];
    }

    function openQuiz(subjectKey, requestedLevelId) {
        currentSubjectKey = subjectKey;
        currentLevelConfig = getPlayableLevel(subjectKey, requestedLevelId);
        currentLevelId = currentLevelConfig.id;
        currentQuestions = currentLevelConfig.questions;
        currentQuestionIndex = 0;
        score = 0;
        isAnswering = false;

        const color = subjectColors[subjectKey];
        const title = subjectCatalog[subjectKey].title;

        quizTitle.textContent = `Quiz : ${title} • Niveau ${currentLevelId}`;
        quizTitle.style.color = color;
        quizOverlay.setAttribute("data-subject", subjectKey);
        quizOverlay.style.display = "flex";

        setTimeout(() => {
            quizOverlay.classList.add("active");
        }, 10);

        renderQuestion();
    }

    function closeQuiz(onClosed) {
        const closeCallback = typeof onClosed === "function" ? onClosed : null;

        quizOverlay.classList.remove("active");
        quizContent.classList.remove("success-flash");
        clearCelebrationLayer();

        setTimeout(() => {
            quizOverlay.style.display = "none";
            quizContent.innerHTML = "";
            quizOverlay.removeAttribute("data-subject");

            if (closeCallback) {
                closeCallback();
            }
        }, 400);
    }

    function renderQuestion() {
        isAnswering = false;
        quizContent.classList.remove("success-flash");
        clearCelebrationLayer();

        const question = currentQuestions[currentQuestionIndex];
        const color = subjectColors[currentSubjectKey];
        const stats = computeSubjectStats(currentSubjectKey);
        const questionProgress = Math.round((currentQuestionIndex / currentQuestions.length) * 100);

        const optionsHtml = question.options.map((option, index) => `
            <div class="quiz-option-slot">
                <button class="quiz-option-btn" data-index="${index}" style="color:${color};">
                    <span>${option}</span>
                </button>
            </div>
        `).join("");

        quizContent.innerHTML = `
            <div class="quiz-meta fade-in-up">
                <div class="quiz-chip-row">
                    <span class="quiz-chip" style="border-color:${color}; color:${color};">Niveau ${currentLevelId}</span>
                    <span class="quiz-chip">${currentLevelConfig.title}</span>
                    <span class="quiz-chip">Question ${currentQuestionIndex + 1}/${currentQuestions.length}</span>
                </div>
                <div class="quiz-run-progress">
                    <div class="quiz-run-progress-fill" style="width:${questionProgress}%; background:${color}; box-shadow: 0 0 16px ${color};"></div>
                </div>
            </div>

            <div class="quiz-question-panel fade-in-up" style="animation-delay: 0.05s;">
                <p class="quiz-part-title">${currentLevelConfig.focus}</p>
                <div class="quiz-question">
                    <span style="color:${color}; font-weight:700;">Q${currentQuestionIndex + 1}.</span>
                    ${question.texte}
                </div>
                <div class="quiz-session-grid">
                    <div id="quiz-score-pill" class="quiz-session-pill">
                        <strong>Score</strong>
                        <span id="quiz-score-value">${formatScoreLabel(score)}</span>
                    </div>
                    <div class="quiz-session-pill">
                        <strong>Validation</strong>
                        <span>${PASS_SCORE}/${QUESTIONS_PER_LEVEL} pour valider</span>
                    </div>
                    <div class="quiz-session-pill">
                        <strong>Niveau matiere</strong>
                        <span>${stats.subjectLevel} • ${stats.subjectLevelTitle}</span>
                    </div>
                </div>
            </div>

            <div class="quiz-options fade-in-up" style="animation-delay: 0.12s;">
                ${optionsHtml}
            </div>

            <div id="quiz-feedback" class="quiz-feedback"></div>
        `;

        quizContent.querySelectorAll(".quiz-option-btn").forEach((button) => {
            button.addEventListener("click", handleOptionClick);
        });
    }

    function handleOptionClick(event) {
        if (isAnswering) {
            return;
        }

        isAnswering = true;

        const selectedButton = event.currentTarget;
        const selectedIndex = Number(selectedButton.getAttribute("data-index"));
        const question = currentQuestions[currentQuestionIndex];
        const feedbackDiv = document.getElementById("quiz-feedback");
        const allButtons = quizContent.querySelectorAll(".quiz-option-btn");
        const correctAnswer = question.options[question.reponseCorrecte];

        allButtons.forEach((button) => {
            button.disabled = true;
            button.classList.add("locked-answer");
        });

        if (selectedIndex === question.reponseCorrecte) {
            score++;
            const remainingToPass = Math.max(PASS_SCORE - score, 0);
            selectedButton.classList.add("correct");
            quizContent.classList.add("success-flash");
            triggerCorrectCelebration(selectedButton);
            feedbackDiv.innerHTML = `
                <div class="quiz-feedback-card">
                    <span class="feedback-kicker">Bonne reponse</span>
                    <strong>${correctAnswer}</strong>
                    <p>${remainingToPass === 0 ? "Seuil de validation atteint pour ce niveau." : `Encore ${remainingToPass} bonne${remainingToPass > 1 ? "s" : ""} reponse${remainingToPass > 1 ? "s" : ""} pour valider le bloc.`}</p>
                </div>
            `;
            feedbackDiv.className = "quiz-feedback show success";
            setTimeout(() => quizContent.classList.remove("success-flash"), 650);
            setTimeout(nextQuestion, 1300);
            return;
        }

        selectedButton.classList.add("wrong");
        triggerWrongCelebration(selectedButton);
        feedbackDiv.innerHTML = `
            <div class="quiz-feedback-card">
                <span class="feedback-kicker">A retenir</span>
                <strong>Bonne reponse : ${correctAnswer}</strong>
                <p>${currentLevelConfig.focus}</p>
            </div>
        `;
        feedbackDiv.className = "quiz-feedback show error";

        const correctButton = quizContent.querySelector(`.quiz-option-btn[data-index="${question.reponseCorrecte}"]`);
        if (correctButton) {
            correctButton.classList.add("correct", "reveal-correct");
        }

        setTimeout(nextQuestion, 1900);
    }

    function finalizeLevelProgress() {
        const subjectState = getSubjectState(currentSubjectKey);
        const previousBest = subjectState.bestScores[String(currentLevelId)] || 0;
        const wasCompleted = subjectState.completedLevels.includes(currentLevelId);
        const isPassed = score >= PASS_SCORE;

        subjectState.bestScores[String(currentLevelId)] = Math.max(previousBest, score);

        if (isPassed && !wasCompleted) {
            subjectState.completedLevels.push(currentLevelId);
            subjectState.completedLevels.sort((a, b) => a - b);
        }

        if (isPassed) {
            subjectState.unlockedLevel = Math.min(
                Math.max(subjectState.unlockedLevel, currentLevelId + 1),
                subjectCatalog[currentSubjectKey].levels.length
            );
        }

        saveProgress();
        updateDashboardProgress();
        return { previousBest, isPassed, wasCompleted };
    }

    function nextQuestion() {
        currentQuestionIndex++;

        if (currentQuestionIndex < currentQuestions.length) {
            quizContent.style.opacity = "0";
            setTimeout(() => {
                renderQuestion();
                quizContent.style.opacity = "1";
            }, 220);
            return;
        }

        showResults();
    }

    function showResults() {
        const color = subjectColors[currentSubjectKey];
        const subject = subjectCatalog[currentSubjectKey];
        const levelResult = finalizeLevelProgress();
        const stats = computeSubjectStats(currentSubjectKey);
        const globalStats = computeGlobalStats();
        const canContinue = levelResult.isPassed && currentLevelId < subject.levels.length;
        const nextLevelId = Math.min(currentLevelId + 1, subject.levels.length);
        const xpWon = (score * XP_PER_CORRECT) + (levelResult.isPassed && !levelResult.wasCompleted ? XP_PER_LEVEL_CLEAR : 0);

        quizContent.style.opacity = "0";

        setTimeout(() => {
            quizContent.innerHTML = `
                <div class="quiz-results">
                    <div class="quiz-results-badge" style="border-color:${color}; color:${color};">
                        ${levelResult.isPassed ? "Niveau valide" : "Niveau a retravailler"}
                    </div>
                    <h3 style="color:${color};">${subject.title} • Niveau ${currentLevelId}</h3>
                    <p>${currentLevelConfig.title}</p>
                    <div class="score" style="text-shadow: 0 0 20px ${color}80;">${score} / ${currentQuestions.length}</div>
                    <div class="quiz-results-grid">
                        <div class="quiz-result-pill">
                            <strong>XP gagnee</strong>
                            <span>${xpWon}</span>
                        </div>
                        <div class="quiz-result-pill">
                            <strong>Progression matiere</strong>
                            <span>${stats.completedLevels}/${stats.totalLevels}</span>
                        </div>
                        <div class="quiz-result-pill">
                            <strong>Niveau matiere</strong>
                            <span>${stats.subjectLevel} • ${stats.subjectLevelTitle}</span>
                        </div>
                        <div class="quiz-result-pill">
                            <strong>Niveau global</strong>
                            <span>${globalStats.level}</span>
                        </div>
                        <div class="quiz-result-pill">
                            <strong>Seuil de validation</strong>
                            <span>${PASS_SCORE}/${QUESTIONS_PER_LEVEL}</span>
                        </div>
                        <div class="quiz-result-pill">
                            <strong>Record</strong>
                            <span>${Math.max(score, levelResult.previousBest)}/${QUESTIONS_PER_LEVEL}</span>
                        </div>
                    </div>
                    <div class="action-buttons">
                        <button id="replay-btn" class="start-btn interactive-btn" style="background:${color}20; border-color:${color};">Rejouer ce niveau</button>
                        ${
                            canContinue
                                ? `<button id="continue-btn" class="start-btn interactive-btn" style="background:rgba(255,255,255,0.08); border-color:${color};">Passer au niveau ${nextLevelId}</button>`
                                : ""
                        }
                        <button id="back-to-subject-btn" class="start-btn interactive-btn" style="background:rgba(255,255,255,0.05); border-color:rgba(255,255,255,0.2);">Retour a la matiere</button>
                        <button id="close-results-btn" class="start-btn interactive-btn" style="background:rgba(255,255,255,0.03); border-color:rgba(255,255,255,0.14);">Fermer le quiz</button>
                    </div>
                </div>
            `;

            quizContent.style.opacity = "1";

            document.getElementById("replay-btn").addEventListener("click", () => {
                syncProgressViews(currentSubjectKey);
                openQuiz(currentSubjectKey, currentLevelId);
            });

            const continueButton = document.getElementById("continue-btn");
            if (continueButton) {
                continueButton.addEventListener("click", () => {
                    syncProgressViews(currentSubjectKey);
                    openQuiz(currentSubjectKey, nextLevelId);
                });
            }

            document.getElementById("back-to-subject-btn").addEventListener("click", () => {
                closeQuiz(() => {
                    syncProgressViews(currentSubjectKey);
                });
            });

            document.getElementById("close-results-btn").addEventListener("click", () => {
                closeQuiz(() => {
                    syncProgressViews(currentSubjectKey);
                });
            });
        }, 220);
    }

    // ==========================================
    // 8. Initialisation
    // ==========================================
    updateDashboardProgress();
});
