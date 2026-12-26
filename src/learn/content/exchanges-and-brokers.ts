import type { Lesson } from '../types.ts';

const lesson: Lesson = {
    id: 'exchanges-and-brokers',
    unit: 'market',
    minutes: 4,
    title: { en: 'Exchanges and brokers: how a trade happens', el: 'Χρηματιστήρια και χρηματιστηριακές: πώς γίνεται μια συναλλαγή' },
    summary: {
        en: 'You will be able to follow your order from your phone to the exchange and back.',
        el: 'Θα μπορείτε να παρακολουθήσετε την εντολή σας από το κινητό σας μέχρι το χρηματιστήριο και πίσω.',
    },
    steps: [
        {
            heading: { en: 'A market with rules', el: 'Μια αγορά με κανόνες' },
            body: {
                en: 'A farmers’ market gives buyers and sellers one place, one timetable and one set of rules. A stock [[exchange|exchange]] does this for shares. The New York Stock Exchange is one. Euronext Athens, the former Athens Stock Exchange, is another.\n\nCompanies apply to be listed there. After that, you mostly buy shares from other investors, and the company is not part of the sale.',
                el: 'Μια λαϊκή αγορά δίνει σε αγοραστές και πωλητές έναν τόπο, ένα ωράριο και κοινούς κανόνες. Το [[exchange|χρηματιστήριο]] κάνει το ίδιο για τις μετοχές. Ένα τέτοιο είναι το Χρηματιστήριο της Νέας Υόρκης. Ένα άλλο είναι το Euronext Athens, το πρώην Χρηματιστήριο Αθηνών.\n\nΟι εταιρείες ζητούν να εισαχθούν εκεί. Από εκεί και πέρα αγοράζετε συνήθως μετοχές από άλλους επενδυτές, χωρίς να συμμετέχει η εταιρεία.',
            },
        },
        {
            heading: { en: 'You need someone with access', el: 'Χρειάζεστε κάποιον με πρόσβαση' },
            body: {
                en: 'You cannot walk into an exchange and buy one share. You go through a [[broker|broker]], a licensed firm that passes your instructions to the market and keeps a record of what you own.\n\nThe instruction you give is called an [[order|order]]: which share, how many, buy or sell. A bank or an app can act as your broker. What matters is the licence, and a later lesson shows how to check it.',
                el: 'Δεν μπορείτε να μπείτε σε ένα χρηματιστήριο και να αγοράσετε μία μετοχή. Περνάτε από μια [[broker|χρηματιστηριακή εταιρεία]] (broker): μια αδειοδοτημένη εταιρεία που μεταφέρει τις οδηγίες σας στην αγορά και κρατά αρχείο με όσα έχετε.\n\nΗ οδηγία που δίνετε λέγεται [[order|εντολή]]: ποια μετοχή, πόσα κομμάτια, αγορά ή πώληση. Τον ρόλο αυτό μπορεί να τον έχει μια τράπεζα ή μια εφαρμογή. Σημασία έχει η άδεια, και σε επόμενο μάθημα θα δείτε πώς ελέγχεται.',
            },
        },
        {
            heading: { en: 'Try it: follow one order', el: 'Δοκιμάστε: ακολουθήστε μια εντολή' },
            body: {
                en: 'Below is the path of one order. Tap each stop in turn: you, the broker, the market where buyers and sellers meet, and then your account.\n\nIt is usually quick, but it is not instant. The price can change on the way, so the price you pay may differ a little from the one you saw on the screen.',
                el: 'Παρακάτω είναι η διαδρομή μιας εντολής. Πατήστε κάθε στάση με τη σειρά: εσείς, η χρηματιστηριακή, η αγορά όπου συναντιούνται αγοραστές και πωλητές, και μετά ο λογαριασμός σας.\n\nΣυνήθως γίνεται γρήγορα, αλλά όχι ακαριαία. Η τιμή μπορεί να αλλάξει στη διαδρομή, οπότε αυτή που θα πληρώσετε ίσως διαφέρει λίγο από εκείνη που είδατε στην οθόνη.',
            },
            visual: 'tradePath',
        },
        {
            heading: { en: 'When it is truly yours', el: 'Πότε γίνεται πραγματικά δική σας' },
            body: {
                en: 'After the trade, money and shares still have to change hands. That is [[settlement|settlement]]. In the US it takes one working day, a rule in force since May 2024. In Greece it takes two.\n\nThe EU plans to move to one working day on 11 October 2027. In practice, money from a sale may take a day or two before you can withdraw it.',
                el: 'Μετά τη συναλλαγή, τα χρήματα και οι μετοχές πρέπει ακόμη να αλλάξουν χέρια. Αυτό λέγεται [[settlement|διακανονισμός]]. Στις ΗΠΑ παίρνει μία εργάσιμη ημέρα, κανόνας που ισχύει από τον Μάιο του 2024. Στην Ελλάδα παίρνει δύο.\n\nΗ ΕΕ σχεδιάζει να περάσει στη μία εργάσιμη ημέρα στις 11 Οκτωβρίου 2027. Στην πράξη, τα χρήματα μιας πώλησης μπορεί να χρειαστούν μία ή δύο ημέρες μέχρι να τα σηκώσετε.',
            },
        },
    ],
    checks: [
        {
            question: { en: 'You buy shares of a listed company through your broker. Who usually sold them to you?', el: 'Αγοράζετε μετοχές μιας εισηγμένης εταιρείας μέσω της χρηματιστηριακής σας. Ποιος σας τις πούλησε συνήθως;' },
            options: [
                {
                    text: { en: 'The company itself', el: 'Η ίδια η εταιρεία' },
                    correct: false,
                    why: {
                        en: 'A company sells new shares only now and then, for example when it first lists. Daily trading is between investors.',
                        el: 'Μια εταιρεία πουλάει νέες μετοχές μόνο κάποιες φορές, για παράδειγμα όταν μπαίνει στο χρηματιστήριο. Οι καθημερινές συναλλαγές γίνονται μεταξύ επενδυτών.',
                    },
                },
                {
                    text: { en: 'The regulator', el: 'Η εποπτική αρχή' },
                    correct: false,
                    why: {
                        en: 'A regulator writes and enforces the rules. It does not sell shares.',
                        el: 'Η εποπτική αρχή θέτει τους κανόνες και ελέγχει την τήρησή τους. Δεν πουλάει μετοχές.',
                    },
                },
                {
                    text: { en: 'Another investor or a trading firm', el: 'Ένας άλλος επενδυτής ή μια εταιρεία συναλλαγών' },
                    correct: true,
                    why: {
                        en: 'Right. On most days shares simply pass from one owner to the next, and the exchange matches them.',
                        el: 'Σωστά. Τις περισσότερες ημέρες οι μετοχές απλώς περνούν από τον έναν κάτοχο στον άλλο, και το χρηματιστήριο τους φέρνει σε επαφή.',
                    },
                },
            ],
        },
    ],
    takeaway: {
        en: 'Your order goes to a licensed broker, meets a seller on the market, and settles a day or two later.',
        el: 'Η εντολή σας πηγαίνει σε μια αδειοδοτημένη χρηματιστηριακή, βρίσκει πωλητή στην αγορά και διακανονίζεται σε μία ή δύο ημέρες.',
    },
    sources: [
        { label: 'SEC, Investor.gov: Executing an order', url: 'https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/executing-order' },
        { label: 'SEC, Investor.gov: T+1 settlement', url: 'https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/new-t1-settlement-cycle-what-investors-need-know-investor-bulletin' },
        { label: 'Clearstream: Settlement in Greece', url: 'https://www.clearstream.com/clearstream-en/res-library/market-coverage/settlement-services-greece-euronext-securities-athens-s-a--1279004' },
        { label: 'ESMA: Move to T+1 in the EU', url: 'https://www.esma.europa.eu/esmas-activities/markets-and-infrastructure/shortening-settlement-cycle-t1-eu' },
        { label: 'Euronext Athens', url: 'https://athens.euronext.com/en' },
    ],
};

export default lesson;
