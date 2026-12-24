import type { Lesson } from '../types.ts';

const lesson: Lesson = {
    id: 'reading-a-quote',
    unit: 'buying',
    minutes: 4,
    title: { en: "Reading a stock's price card", el: 'Πώς διαβάζεται η καρτέλα τιμής μιας μετοχής' },
    summary: {
        en: 'You will be able to read every number on a price card and know which ones matter when you buy.',
        el: 'Θα μπορείτε να διαβάσετε κάθε αριθμό σε μια καρτέλα τιμής και να ξέρετε ποιοι μετρούν όταν αγοράζετε.',
    },
    steps: [
        {
            heading: { en: 'A label, like on a shelf', el: 'Μια ετικέτα, όπως στο ράφι' },
            body: {
                en: 'A supermarket label tells you the product, the price and the price per kilo. A price card does the same for a share.\n\nAt the top is the company name with its [[ticker|ticker]], a short code such as AAPL for Apple. Check it carefully, because different companies can have similar names. Next to it is the latest price and the currency.',
                el: 'Η ετικέτα στο σούπερ μάρκετ γράφει το προϊόν, την τιμή και την τιμή ανά κιλό. Η καρτέλα τιμής κάνει το ίδιο για μια μετοχή.\n\nΠάνω πάνω είναι το όνομα της εταιρείας και το [[ticker|σύμβολό]] της, ένας σύντομος κωδικός όπως AAPL για την Apple. Ελέγξτε το προσεκτικά, γιατί διαφορετικές εταιρείες μπορεί να έχουν παρόμοια ονόματα. Δίπλα είναι η πιο πρόσφατη τιμή και το νόμισμα.',
            },
        },
        {
            heading: { en: 'Try it: tap each number', el: 'Δοκιμάστε: πατήστε κάθε αριθμό' },
            body: {
                en: 'Below is the card of a made-up share. Tap each number to see what it means. The change compares the price with the previous [[close|close]], the last price of the day before.\n\nThe [[open|open]] is the first price of the day. High and low are the furthest points it reached. [[volume|Volume]] is how many shares changed hands.',
                el: 'Παρακάτω είναι η καρτέλα μιας επινοημένης μετοχής. Πατήστε κάθε αριθμό για να δείτε τι σημαίνει. Η μεταβολή συγκρίνει την τιμή με το προηγούμενο [[close|κλείσιμο]], την τελευταία τιμή της προηγούμενης ημέρας.\n\nΤο [[open|άνοιγμα]] είναι η πρώτη τιμή της ημέρας. Υψηλό και χαμηλό είναι τα πιο ακραία σημεία που έφτασε. [[volume|Όγκος]] είναι πόσες μετοχές άλλαξαν χέρια.',
            },
            visual: 'quoteAnatomy',
        },
        {
            heading: { en: 'Two prices, not one', el: 'Δύο τιμές, όχι μία' },
            body: {
                en: 'At a currency desk you see two rates, one to buy and one to sell. Shares have this too, and your broker’s app shows them. The [[bid|bid]] is the most a buyer offers now. The [[ask|ask]] is the least a seller accepts.\n\nIf you buy at once, you pay the ask. If you sell at once, you get the bid. In busy shares the gap is often tiny; in quiet ones it can be wide.',
                el: 'Στο ανταλλακτήριο βλέπετε δύο ισοτιμίες, μία για αγορά και μία για πώληση. Το ίδιο συμβαίνει και στις μετοχές, και το δείχνει η εφαρμογή της χρηματιστηριακής σας. Η [[bid|τιμή ζήτησης]] (bid) είναι τα περισσότερα που δίνει τώρα ένας αγοραστής. Η [[ask|τιμή προσφοράς]] (ask) είναι τα λιγότερα που δέχεται ένας πωλητής.\n\nΑν αγοράσετε αμέσως, πληρώνετε την τιμή προσφοράς. Αν πουλήσετε αμέσως, παίρνετε την τιμή ζήτησης. Η διαφορά είναι συχνά ελάχιστη στις πολυσύχναστες μετοχές και μεγαλύτερη στις υπόλοιπες.',
            },
        },
        {
            heading: { en: 'A low price is not a cheap company', el: 'Χαμηλή τιμή δεν σημαίνει φθηνή εταιρεία' },
            body: {
                en: 'A pizza cut into 4 slices or 12 slices is the same pizza. A share at €5 may belong to a huge company cut into billions of pieces. A share at €500 may belong to a smaller one cut into few.\n\nSo the price alone says nothing about size or value. The company’s total value comes in a later lesson.',
                el: 'Μια πίτσα κομμένη σε 4 ή σε 12 κομμάτια είναι η ίδια πίτσα. Μια μετοχή στα 5 € μπορεί να ανήκει σε μια τεράστια εταιρεία χωρισμένη σε δισεκατομμύρια κομμάτια. Μια μετοχή στα 500 € μπορεί να ανήκει σε μια μικρότερη, με λίγα κομμάτια.\n\nΆρα η τιμή μόνη της δεν λέει τίποτα για το μέγεθος ή την αξία. Τη συνολική αξία της εταιρείας θα τη δείτε σε επόμενο μάθημα.',
            },
        },
    ],
    checks: [
        {
            question: { en: 'A made-up share shows a bid of €9.90 and an ask of €10.10. You buy at once and sell again at once. What happens?', el: 'Μια επινοημένη μετοχή έχει τιμή ζήτησης 9,90 € και τιμή προσφοράς 10,10 €. Αγοράζετε και πουλάτε αμέσως. Τι γίνεται;' },
            options: [
                {
                    text: { en: 'You break even', el: 'Έρχεστε ίσα' },
                    correct: false,
                    why: {
                        en: 'You would only if there were one price. Here you buy at the higher one and sell at the lower one.',
                        el: 'Αυτό θα γινόταν μόνο αν υπήρχε μία τιμή. Εδώ αγοράζετε στην υψηλότερη και πουλάτε στη χαμηλότερη.',
                    },
                },
                {
                    text: { en: 'You lose €0.20 a share, plus any fees', el: 'Χάνετε 0,20 € ανά μετοχή, συν τυχόν προμήθειες' },
                    correct: true,
                    why: {
                        en: 'Right. You pay €10.10 and receive €9.90. The gap is a real cost, even if the price never moved.',
                        el: 'Σωστά. Πληρώνετε 10,10 € και παίρνετε 9,90 €. Η διαφορά είναι πραγματικό κόστος, ακόμη κι αν η τιμή δεν κινήθηκε.',
                    },
                },
                {
                    text: { en: 'You gain €0.20 a share', el: 'Κερδίζετε 0,20 € ανά μετοχή' },
                    correct: false,
                    why: {
                        en: 'It is the other way round. The gap works against anyone who buys and sells in a hurry.',
                        el: 'Συμβαίνει το αντίθετο. Η διαφορά είναι εις βάρος όποιου αγοράζει και πουλάει βιαστικά.',
                    },
                },
            ],
        },
    ],
    takeaway: {
        en: 'Check the code, the currency and both prices; the size of a share price says nothing about value.',
        el: 'Ελέγξτε το σύμβολο, το νόμισμα και τις δύο τιμές· το ύψος της τιμής μιας μετοχής δεν λέει τίποτα για την αξία της.',
    },
    tryIt: { label: { en: 'Read the price card of a stock', el: 'Διαβάστε την καρτέλα τιμής μιας μετοχής' }, tab: 'overview' },
    sources: [
        { label: 'SEC, Investor.gov: Bid price and ask price', url: 'https://www.investor.gov/introduction-investing/investing-basics/glossary/ask-price' },
        { label: 'SEC, Investor.gov: Executing an order', url: 'https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/executing-order' },
    ],
};

export default lesson;
