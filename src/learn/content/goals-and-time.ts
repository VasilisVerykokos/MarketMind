import type { Lesson } from '../types.ts';

const lesson: Lesson = {
    id: 'goals-and-time',
    unit: 'before',
    minutes: 4,
    title: { en: 'Your goal and your time', el: 'Ο στόχος και ο χρόνος σας' },
    summary: {
        en: 'You will be able to sort your money by when you need it, before you think about any stock.',
        el: 'Θα μπορείτε να χωρίσετε τα χρήματά σας ανάλογα με το πότε τα χρειάζεστε, πριν σκεφτείτε οποιαδήποτε μετοχή.',
    },
    steps: [
        {
            heading: { en: 'Start with what it is for', el: 'Ξεκινήστε από τον σκοπό' },
            body: {
                en: 'Two people each have €5,000. One needs it for rent next spring. The other is putting it aside for a pension in 25 years. The amount is the same, but the money has two very different jobs.\n\nSo the first question is not "which stock?". It is "what is this money for, and when will I need it?". Write the answer down with a date.',
                el: 'Δύο άνθρωποι έχουν από 5.000 €. Ο ένας τα χρειάζεται για ενοίκια την άνοιξη. Ο άλλος τα βάζει στην άκρη για σύνταξη σε 25 χρόνια. Το ποσό είναι ίδιο, αλλά τα χρήματα έχουν εντελώς διαφορετική δουλειά να κάνουν.\n\nΆρα η πρώτη ερώτηση δεν είναι «ποια μετοχή;». Είναι «για τι είναι αυτά τα χρήματα και πότε θα τα χρειαστώ;». Γράψτε την απάντηση, μαζί με μια ημερομηνία.',
            },
        },
        {
            heading: { en: 'First, a cushion', el: 'Πρώτα, ένα μαξιλάρι' },
            body: {
                en: 'A broken boiler or a lost job does not wait for a good day on the market. An [[emergency-fund|emergency fund]] is money kept somewhere safe and easy to reach. US investor-education sites often suggest three to six months of living costs.\n\nExpensive debt comes first as well. Paying off a credit card that charges 18% a year saves you that 18% for certain. No investment can promise as much.',
                el: 'Ένας χαλασμένος λέβητας ή μια απόλυση δεν περιμένουν μια καλή ημέρα στο χρηματιστήριο. Το [[emergency-fund|απόθεμα έκτακτης ανάγκης]] είναι χρήματα σε ασφαλές μέρος, που τα παίρνετε εύκολα. Αμερικανικοί φορείς ενημέρωσης επενδυτών προτείνουν συχνά έξοδα τριών έως έξι μηνών.\n\nΠροηγούνται και τα ακριβά χρέη. Αν εξοφλήσετε μια πιστωτική κάρτα με επιτόκιο 18% τον χρόνο, γλιτώνετε αυτό το 18% με βεβαιότητα. Καμία επένδυση δεν μπορεί να υποσχεθεί τόσα.',
            },
        },
        {
            heading: { en: 'Try it: move the date', el: 'Δοκιμάστε: αλλάξτε την ημερομηνία' },
            body: {
                en: 'The number of years until you need the money is your [[time-horizon|time horizon]]. Choose a number below and look at the spread of made-up outcomes, from poor to good.\n\nWith one or two years, a bad stretch may leave no time to recover. With many years, a bad stretch has more time to pass. More time helps, but it never removes the chance of a loss.',
                el: 'Τα χρόνια μέχρι να χρειαστείτε τα χρήματα είναι ο [[time-horizon|χρονικός ορίζοντάς]] σας. Επιλέξτε αριθμό παρακάτω και δείτε το εύρος επινοημένων αποτελεσμάτων, από κακό έως καλό.\n\nΜε ένα ή δύο χρόνια, μια κακή περίοδος μπορεί να μην προλάβει να διορθωθεί. Με πολλά χρόνια, έχει περισσότερο χρόνο να περάσει. Ο χρόνος βοηθά, αλλά ποτέ δεν μηδενίζει το ενδεχόμενο ζημιάς.',
            },
            visual: 'timeHorizon',
        },
        {
            heading: { en: 'Three pots', el: 'Τρεις κουμπαράδες' },
            body: {
                en: 'Many people find it easier to think in pots. Money for emergencies stays in savings. Money for something in the next few years also stays somewhere steady. Only money you will not need for a long time is a candidate for shares.\n\nWhere you draw the lines is up to you. A useful test: if this pot halved next year, would your life have to change?',
                el: 'Πολλοί το βρίσκουν πιο εύκολο να σκέφτονται με κουμπαράδες. Τα χρήματα για έκτακτες ανάγκες μένουν στην αποταμίευση. Όσα θα χρειαστείτε στα επόμενα λίγα χρόνια μένουν επίσης κάπου σταθερά. Μόνο χρήματα που δεν θα χρειαστείτε για πολύ καιρό είναι υποψήφια για μετοχές.\n\nΤα όρια τα βάζετε εσείς. Ένα χρήσιμο τεστ: αν αυτός ο κουμπαράς έμενε μισός του χρόνου, θα έπρεπε να αλλάξει η ζωή σας;',
            },
        },
    ],
    checks: [
        {
            question: { en: 'You need €3,000 for a course that starts in eight months. What is the main problem with putting it in shares?', el: 'Χρειάζεστε 3.000 € για σπουδές που αρχίζουν σε οκτώ μήνες. Ποιο είναι το βασικό πρόβλημα αν τα βάλετε σε μετοχές;' },
            options: [
                {
                    text: { en: 'Shares cannot be sold within a year', el: 'Οι μετοχές δεν πωλούνται πριν περάσει ένας χρόνος' },
                    correct: false,
                    why: {
                        en: 'Listed shares can normally be sold on any trading day. What you cannot choose is the price on that day.',
                        el: 'Οι εισηγμένες μετοχές πωλούνται κανονικά κάθε ημέρα συναλλαγών. Αυτό που δεν επιλέγετε είναι η τιμή εκείνης της ημέρας.',
                    },
                },
                {
                    text: { en: '€3,000 is too little to invest', el: 'Τα 3.000 € είναι λίγα για επένδυση' },
                    correct: false,
                    why: {
                        en: 'Size is not the issue. The date is: you will need all of it soon.',
                        el: 'Το θέμα δεν είναι το ποσό. Είναι η ημερομηνία: θα τα χρειαστείτε όλα σύντομα.',
                    },
                },
                {
                    text: { en: 'Prices may be down when the bill arrives', el: 'Οι τιμές μπορεί να είναι χαμηλά όταν έρθει η ώρα να πληρώσετε' },
                    correct: true,
                    why: {
                        en: 'Right. With eight months there may be no time to wait for a recovery, so you could be forced to sell at a loss.',
                        el: 'Σωστά. Σε οκτώ μήνες μπορεί να μην υπάρχει χρόνος να περιμένετε ανάκαμψη και να αναγκαστείτε να πουλήσετε με ζημιά.',
                    },
                },
            ],
        },
    ],
    takeaway: {
        en: 'Decide what the money is for and when you need it; only money you can leave alone for years suits shares.',
        el: 'Αποφασίστε για τι είναι τα χρήματα και πότε τα χρειάζεστε· στις μετοχές ταιριάζουν μόνο όσα μπορείτε να αφήσετε για χρόνια.',
    },
    sources: [
        { label: 'SEC, Investor.gov: Define your goals', url: 'https://www.investor.gov/introduction-investing/investing-basics/save-and-invest/define-your-goals' },
        { label: 'SEC, Investor.gov: Emergency fund of three to six months', url: 'https://www.investor.gov/additional-resources/spotlight/formerdirectorlorischock-directors-take/its-tax-time-getting-tax-refund-consider-investing-it' },
        { label: 'SEC, Investor.gov: Pay off high-interest debt', url: 'https://www.investor.gov/introduction-investing/investing-basics/save-and-invest/pay-credit-cards-or-other-high-interest' },
        { label: 'FINRA: Start an emergency fund', url: 'https://www.finra.org/investors/personal-finance/start-emergency-fund' },
    ],
};

export default lesson;
