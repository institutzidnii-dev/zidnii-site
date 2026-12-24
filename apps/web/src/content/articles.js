// Articles du blog (en français). Pour ajouter un article : copier un bloc,
// changer le slug (adresse), le titre, la description, la date et le contenu.
// Types de blocs : { h2 }, { p }, { ul: [...] }, { ol: [...] }, { tip }.

export const articles = [
  {
    slug: 'apprendre-alphabet-arabe',
    title: "Comment apprendre l'alphabet arabe : la méthode en 5 étapes",
    description:
      "28 lettres, une écriture de droite à gauche et des formes qui changent : voici une méthode simple et progressive pour lire l'alphabet arabe, même en partant de zéro.",
    date: '2026-12-24',
    readingMinutes: 6,
    body: [
      { p: "L'alphabet arabe impressionne souvent au premier regard : une écriture de droite à gauche, des lettres qui se lient entre elles, des points au-dessus et en dessous… Pourtant, avec une bonne méthode, la plupart des débutants arrivent à lire des mots simples en quelques semaines. Voici la démarche que nous suivons avec nos élèves." },

      { h2: "1. Comprendre comment fonctionne l'écriture arabe" },
      { p: "Avant de mémoriser les lettres, il est utile de connaître quatre principes de base :" },
      { ul: [
        "L'arabe s'écrit et se lit de droite à gauche.",
        "L'alphabet compte 28 lettres, qui sont toutes des consonnes (certaines servent aussi à noter les voyelles longues).",
        "Dans un mot, la plupart des lettres s'attachent à la suivante. Leur forme change donc légèrement selon leur place : isolée, au début, au milieu ou à la fin du mot.",
        "Les voyelles courtes ne sont pas des lettres : ce sont de petits signes placés au-dessus ou en dessous des lettres.",
      ] },
      { p: "Savoir cela dès le départ évite beaucoup de confusion : quand une lettre « ne ressemble plus » à celle que vous avez apprise, c'est simplement qu'elle a pris sa forme attachée." },

      { h2: '2. Apprendre les lettres par familles de formes' },
      { p: "Plutôt que d'apprendre les 28 lettres dans l'ordre, regroupez celles qui partagent le même tracé et ne se distinguent que par leurs points. Par exemple :" },
      { ul: [
        'ب ت ث (ba, ta, tha) : même forme, avec un point en dessous, deux points au-dessus ou trois points au-dessus.',
        'ج ح خ (jim, ha, kha) : même forme, avec un point en dessous, sans point, ou avec un point au-dessus.',
        'د ذ (dal, dhal) et ر ز (ra, zay) : la seconde lettre de chaque paire porte un point.',
        'س ش (sin, shin) et ص ض (sad, dad) : là encore, seuls les points changent.',
      ] },
      { p: "Cette méthode divise presque par deux l'effort de mémorisation : vous apprenez une forme, puis vous repérez les points." },

      { h2: '3. Retenir les six lettres qui ne s’attachent pas à gauche' },
      { p: "Six lettres ne se lient jamais à la lettre qui les suit : ا د ذ ر ز و (alif, dal, dhal, ra, zay, waw). Après elles, la lettre suivante reprend une forme de début de mot. Les connaître permet de « découper » visuellement un mot et de le lire beaucoup plus facilement." },

      { h2: '4. Ajouter les voyelles courtes et les signes de lecture' },
      { p: "Une fois les lettres reconnues, on apprend les signes qui indiquent comment les prononcer :" },
      { ul: [
        'La fatha (petit trait au-dessus) : le son « a ».',
        'La kasra (petit trait en dessous) : le son « i ».',
        'La damma (petite boucle au-dessus) : le son « ou ».',
        'Le soukoun (petit rond au-dessus) : la lettre est prononcée sans voyelle.',
        'La chadda (petit « w » au-dessus) : la lettre est doublée.',
      ] },
      { p: "Les textes pour débutants, et le texte du Coran, sont entièrement vocalisés : tous ces signes sont écrits. C'est le moment idéal pour commencer à lire de vraies syllabes, puis des mots." },

      { h2: '5. Lire un peu chaque jour, à voix haute' },
      { p: "La régularité compte plus que la durée. Quinze minutes par jour valent mieux qu'une séance de deux heures le week-end. Lisez à voix haute, syllabe par syllabe, puis mot par mot. Écrire les lettres à la main aide aussi beaucoup à les mémoriser." },
      { tip: "Certains sons n'existent pas en français (comme ع, ح ou ق). C'est là qu'un professeur fait toute la différence : il corrige votre prononciation dès le début, avant que les mauvaises habitudes ne s'installent." },

      { h2: 'Combien de temps faut-il ?' },
      { p: "Cela dépend de votre rythme et de votre régularité. Avec une pratique quotidienne et un accompagnement, beaucoup d'élèves lisent des mots vocalisés au bout de quelques semaines. La fluidité vient ensuite avec la pratique." },
      { p: "Vous souhaitez être guidé pas à pas ? Nos cours d'arabe pour débutants sont individuels et adaptés à votre rythme, et le premier cours d'essai est gratuit." },
    ],
  },

  {
    slug: 'regles-de-base-du-tajwid',
    title: 'Les règles de base du tajwid expliquées simplement',
    description:
      "Qu'est-ce que le tajwid, et par quelles règles commencer ? Le noun sakin et le tanwin, le mim sakin, la qalqala et les allongements, expliqués pour les débutants.",
    date: '2026-12-24',
    readingMinutes: 7,
    body: [
      { p: "Le tajwid est l'ensemble des règles qui permettent de réciter le Coran correctement : bien prononcer chaque lettre depuis son point d'articulation, et appliquer les règles de liaison, de nasalisation et d'allongement. Cet article présente les règles par lesquelles commencent la plupart des élèves." },

      { h2: "Avant les règles : les points d'articulation (makharij)" },
      { p: "Chaque lettre arabe a un point de sortie précis : la gorge, la langue, les lèvres, ou la cavité de la bouche. Par exemple, ع et ح sortent du milieu de la gorge, alors que ب et م sortent des lèvres. Bien prononcer les lettres isolées est la base de tout le reste ; c'est pourquoi on commence généralement par là." },

      { h2: 'Le noun sakin et le tanwin : quatre règles' },
      { p: "Le noun sakin est un ن portant un soukoun ; le tanwin est le son « n » final noté par un signe doublé (ـً ـٍ ـٌ). Selon la lettre qui les suit, on applique l'une de ces quatre règles :" },
      { ol: [
        "L'izhar (prononciation claire) : devant les six lettres de la gorge ء ه ع ح غ خ, le « n » est prononcé clairement, sans nasalisation prolongée.",
        "L'idgham (assimilation) : devant les lettres ي ر م ل و ن, le « n » se fond dans la lettre suivante. Avec ي ن م و, l'assimilation se fait avec une nasalisation (ghunna) ; avec ل et ر, elle se fait sans nasalisation.",
        "L'iqlab (transformation) : devant la lettre ب, le « n » se transforme en un son « m » léger, accompagné d'une nasalisation.",
        "L'ikhfa (dissimulation) : devant les quinze autres lettres, le « n » est à moitié caché, entre la prononciation claire et l'assimilation, avec une nasalisation.",
      ] },
      { tip: "Pour retenir les lettres de l'idgham, on utilise souvent le mot يَرْمَلُون (yarmaloun), qui les contient toutes les six." },

      { h2: 'Le mim sakin : trois règles' },
      { p: 'Le mim sakin (مْ) suit une logique proche :' },
      { ul: [
        "Devant ب : ikhfa chafawi, le mim est légèrement caché, avec nasalisation.",
        "Devant un autre م : idgham, les deux mim se fondent en un seul, avec nasalisation.",
        'Devant toutes les autres lettres : izhar chafawi, le mim est prononcé clairement.',
      ] },

      { h2: 'La qalqala : le petit rebond' },
      { p: "Cinq lettres, regroupées dans l'expression قُطْبُ جَدٍّ (qoutbou jaddin), produisent un léger rebond sonore lorsqu'elles portent un soukoun : ق ط ب ج د. Ce rebond est plus marqué quand on s'arrête sur la lettre à la fin d'un verset." },

      { h2: 'Les allongements (madd)' },
      { p: "Le madd consiste à allonger certaines voyelles. L'allongement naturel, le plus fréquent, dure deux temps : il se produit sur les lettres ا, و et ي lorsqu'elles prolongent la voyelle qui les précède. D'autres allongements, plus longs, dépendent de ce qui suit (une hamza, un soukoun…). On les étudie progressivement, une fois l'allongement naturel bien maîtrisé." },

      { h2: 'Comment progresser en tajwid ?' },
      { ul: [
        'Commencer par les points d’articulation, lettre par lettre.',
        "Apprendre une règle à la fois, et l'appliquer immédiatement sur de courtes sourates.",
        'Écouter régulièrement des récitateurs reconnus et les imiter.',
        "Réciter devant un professeur : le tajwid se transmet avant tout à l'oral, et une oreille extérieure repère ce que l'on n'entend pas soi-même.",
      ] },
      { p: "Notre programme de tajwid accompagne tous les niveaux, avec des cours individuels en ligne et un suivi personnalisé. Le premier cours d'essai est gratuit." },
    ],
  },

  {
    slug: 'apprendre-arabe-enfant-conseils-parents',
    title: "Apprendre l'arabe à son enfant : 7 conseils pour les parents",
    description:
      "Comment donner envie à son enfant d'apprendre l'arabe et le Coran, et l'aider à progresser à la maison ? Sept conseils pratiques pour les parents, même s'ils ne parlent pas arabe.",
    date: '2026-12-24',
    readingMinutes: 5,
    body: [
      { p: "Beaucoup de parents souhaitent que leurs enfants apprennent l'arabe, pour lire le Coran, garder un lien avec leurs origines ou simplement s'ouvrir à une nouvelle langue. Mais entre l'école, les activités et les écrans, il n'est pas toujours facile de s'y tenir. Voici sept conseils simples pour rendre cet apprentissage agréable et régulier." },

      { h2: '1. Commencer tôt, mais sans pression' },
      { p: "Les enfants apprennent les sons d'une langue très facilement. Il n'est jamais trop tôt pour leur faire entendre l'arabe : comptines, petites sourates, mots du quotidien. L'essentiel est que l'expérience reste positive, sans comparaison ni reproche." },

      { h2: '2. Privilégier des séances courtes et régulières' },
      { p: "Pour un enfant, 20 à 45 minutes de cours, deux ou trois fois par semaine, sont souvent plus efficaces qu'une longue séance hebdomadaire. Entre les cours, quelques minutes de révision par jour suffisent à fixer ce qui a été appris." },

      { h2: '3. Créer un petit rituel' },
      { p: "Associer l'arabe à un moment fixe de la journée (après le goûter, avant de dormir…) aide l'enfant à s'y habituer sans négociation. Un coin calme, un cahier dédié et quelques crayons de couleur rendent ce moment encore plus agréable." },

      { h2: '4. Jouer avec les lettres' },
      { p: "Cartes de lettres, coloriages, jeux de mémoire, lettres magnétiques sur le frigo : le jeu est le meilleur allié de l'apprentissage chez l'enfant. Il retient bien mieux une lettre qu'il a dessinée, cherchée ou attrapée qu'une lettre simplement récitée." },

      { h2: '5. Encourager les efforts plus que les résultats' },
      { p: "Félicitez la régularité et les progrès, même petits : « Tu as lu toute la ligne sans t'arrêter ! ». Un enfant qui se sent capable a envie de continuer. À l'inverse, trop de corrections d'un coup peut le décourager." },

      { h2: "6. S'impliquer, même sans parler arabe" },
      { p: "Vous ne parlez pas arabe ? Ce n'est pas un obstacle. Vous pouvez demander à votre enfant de vous « enseigner » ce qu'il a appris, écouter avec lui ses récitations, ou apprendre à ses côtés. Voir ses parents intéressés est une grande source de motivation." },

      { h2: "7. Choisir un professeur adapté aux enfants" },
      { p: "Enseigner à un enfant demande de la patience et une pédagogie particulière : des explications simples, des supports visuels, des activités variées et beaucoup d'encouragements. Un cours individuel permet aussi d'avancer au rythme de l'enfant, sans le stress du groupe." },
      { tip: "Les cours en ligne ont un vrai avantage pour les familles : pas de trajet, des horaires adaptés à l'emploi du temps de l'enfant, et la possibilité pour les parents d'assister discrètement aux séances." },

      { p: "Nos cours pour enfants (6 à 14 ans) sont ludiques, individuels et adaptés à chaque niveau, pour apprendre l'arabe et le Coran avec plaisir. Le premier cours d'essai est gratuit." },
    ],
  },
];

export const getArticle = (slug) => articles.find((a) => a.slug === slug);
