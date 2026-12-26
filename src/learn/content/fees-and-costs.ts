import type { Lesson } from '../types.ts';

const lesson: Lesson = {
    id: 'fees-and-costs',
    unit: 'before',
    minutes: 4,
    title: { en: 'What fees really cost', el: 'Τι κοστίζουν πραγματικά οι χρεώσεις' },
    summary: {
        en: 'You will be able to list the costs of an investment and see what a small yearly fee does over time.',
        el: 'Θα μπορείτε να βρείτε τα κόστη μιας επένδυσης και να δείτε τι κάνει μια μικρή ετήσια χρέωση με τα χρόνια.',
    },
    steps: [
        {
            heading: { en: 'A small leak', el: 'Μια μικρή διαρροή' },
            body: {
                en: 'A dripping tap looks harmless. Leave it for twenty years and you have paid for a lot of water. A [[fee|fee]] of 1% a year works like that tap. You hardly notice it in any single month.\n\nYou also lose more than the fee itself. Money that went to fees is no longer there to grow, so the gap gets wider every year.',
                el: 'Μια βρύση που στάζει μοιάζει ακίνδυνη. Αφήστε την είκοσι χρόνια και έχετε πληρώσει πάρα πολύ νερό. Μια [[fee|χρέωση]] 1% τον χρόνο μοιάζει με αυτή τη βρύση. Σχεδόν δεν την προσέχετε κάθε μήνα.\n\nΧάνετε και κάτι παραπάνω από την ίδια τη χρέωση. Τα χρήματα που έφυγαν δεν είναι πια εκεί για να αυξηθούν, οπότε η διαφορά μεγαλώνει κάθε χρόνο.',
            },
        },
        {
            heading: { en: 'Where costs hide', el: 'Πού κρύβονται τα κόστη' },
            body: {
                en: 'Some costs come once: a charge to buy or sell, or a charge to change euros into dollars. Some come every year: a fund’s running costs, or a fee for keeping your account.\n\nOne never appears on a bill. The price to buy is usually a little above the price to sell, and that gap is the [[spread|spread]]. You pay it each time you go in and out.',
                el: 'Κάποια κόστη πληρώνονται μία φορά: προμήθεια αγοράς ή πώλησης, ή χρέωση για να αλλάξετε ευρώ σε δολάρια. Άλλα έρχονται κάθε χρόνο: τα τρέχοντα έξοδα ενός αμοιβαίου κεφαλαίου ή η τήρηση του λογαριασμού σας.\n\nΈνα κόστος δεν το βλέπετε σε κανέναν λογαριασμό. Η τιμή για να αγοράσετε είναι συνήθως λίγο πάνω από την τιμή για να πουλήσετε. Αυτή η διαφορά λέγεται [[spread|spread]] και την πληρώνετε κάθε φορά που μπαίνετε και βγαίνετε.',
            },
        },
        {
            heading: { en: 'Try it: turn the fee up', el: 'Δοκιμάστε: ανεβάστε τη χρέωση' },
            body: {
                en: 'Below, a made-up amount grows at the same speed in both lines. Only the yearly fee differs. Change the fee and the number of years and watch the gap between them.\n\nThe US regulator, the SEC, published a similar example in 2025. $100,000 growing 4% a year for 20 years ends near $208,000 with a 0.25% fee, and near $179,000 with a 1% fee.',
                el: 'Παρακάτω, ένα επινοημένο ποσό αυξάνεται με τον ίδιο ρυθμό και στις δύο γραμμές. Διαφέρει μόνο η ετήσια χρέωση. Αλλάξτε τη χρέωση και τα χρόνια και δείτε την απόσταση ανάμεσά τους.\n\nΗ αμερικανική εποπτική αρχή SEC δημοσίευσε ένα παρόμοιο παράδειγμα το 2025. 100.000 δολάρια που αυξάνονται 4% τον χρόνο για 20 χρόνια φτάνουν περίπου τα 208.000 με χρέωση 0,25% και περίπου τα 179.000 με χρέωση 1%.',
            },
            visual: 'feeDrag',
        },
        {
            heading: { en: 'Questions to ask first', el: 'Τι να ρωτήσετε πρώτα' },
            body: {
                en: 'Before you open an account or buy a fund, ask four things. What do I pay to buy and to sell? What do I pay every year, even if I do nothing? What does it cost to change currency? What do I pay to leave?\n\n"No commission" answers only the first question. The firm still earns its money somewhere, so ask where.',
                el: 'Πριν ανοίξετε λογαριασμό ή αγοράσετε ένα αμοιβαίο κεφάλαιο, ρωτήστε τέσσερα πράγματα. Τι πληρώνω για αγορά και πώληση; Τι πληρώνω κάθε χρόνο, ακόμη κι αν δεν κάνω τίποτα; Πόσο κοστίζει η αλλαγή νομίσματος; Τι πληρώνω για να φύγω;\n\nΤο «χωρίς προμήθεια» απαντά μόνο στην πρώτη ερώτηση. Η εταιρεία κερδίζει από κάπου, οπότε ρωτήστε από πού.',
            },
        },
    ],
    checks: [
        {
            question: { en: 'Two funds hold the same shares. One costs 0.2% a year, the other 1.5%. What can you expect?', el: 'Δύο αμοιβαία κεφάλαια έχουν τις ίδιες μετοχές. Το ένα κοστίζει 0,2% τον χρόνο, το άλλο 1,5%. Τι μπορείτε να περιμένετε;' },
            options: [
                {
                    text: { en: 'The dearer one does better, because you get what you pay for', el: 'Το ακριβότερο πάει καλύτερα, γιατί ό,τι πληρώνεις παίρνεις' },
                    correct: false,
                    why: {
                        en: 'With the same shares inside, the higher fee only takes more away. In funds, a higher price does not buy a better result.',
                        el: 'Με τις ίδιες μετοχές μέσα, η μεγαλύτερη χρέωση απλώς αφαιρεί περισσότερα. Στα αμοιβαία κεφάλαια, η υψηλότερη χρέωση δεν αγοράζει καλύτερο αποτέλεσμα.',
                    },
                },
                {
                    text: { en: 'The difference is too small to matter', el: 'Η διαφορά είναι τόσο μικρή που δεν μετράει' },
                    correct: false,
                    why: {
                        en: 'In one year it looks small. Over ten or twenty years the gap keeps growing.',
                        el: 'Σε έναν χρόνο φαίνεται μικρή. Σε δέκα ή είκοσι χρόνια η απόσταση συνεχώς μεγαλώνει.',
                    },
                },
                {
                    text: { en: 'The cheaper one leaves you with more', el: 'Το φθηνότερο σας αφήνει περισσότερα' },
                    correct: true,
                    why: {
                        en: 'Right. Both earn the same before costs, so the lower fee leaves more for you, in good years and bad.',
                        el: 'Σωστά. Πριν από τα κόστη αποδίδουν το ίδιο, οπότε η μικρότερη χρέωση αφήνει περισσότερα σε εσάς, σε καλές και κακές χρονιές.',
                    },
                },
            ],
        },
    ],
    takeaway: {
        en: 'You cannot control prices, but you can see and compare costs, and small yearly fees add up to large sums.',
        el: 'Τις τιμές δεν τις ελέγχετε, αλλά τα κόστη μπορείτε να τα δείτε και να τα συγκρίνετε, και οι μικρές ετήσιες χρεώσεις γίνονται μεγάλα ποσά.',
    },
    tryIt: { label: { en: 'Open the advanced tools and look for the fee', el: 'Ανοίξτε τα εργαλεία για προχωρημένους και βρείτε τη χρέωση' }, tab: 'advanced' },
    sources: [
        { label: 'SEC, Investor.gov: How fees affect your portfolio (2025)', url: 'https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/updated' },
        { label: 'SEC, Investor.gov: Understanding fees', url: 'https://www.investor.gov/introduction-investing/getting-started/understanding-fees' },
        { label: 'ESMA: Cost of investment products', url: 'https://www.esma.europa.eu/investor-corner/cost-investment-products' },
    ],
};

export default lesson;
