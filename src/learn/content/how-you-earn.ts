import type { Lesson } from '../types.ts';

const lesson: Lesson = {
    id: 'how-you-earn',
    unit: 'buying',
    minutes: 4,
    title: { en: 'Price gains and dividends', el: 'Κέρδη από την τιμή και μερίσματα' },
    summary: {
        en: 'You will be able to add up what a share really gave you, from both its price and its payments.',
        el: 'Θα μπορείτε να υπολογίσετε τι σας έδωσε πραγματικά μια μετοχή, από την τιμή και από τις πληρωμές της.',
    },
    steps: [
        {
            heading: { en: 'The flat you rent out', el: 'Το διαμέρισμα που νοικιάζετε' },
            body: {
                en: 'If you buy a flat and rent it out, you can gain in two ways: the rent each month, and a higher price if you sell one day. You can also have an empty flat or sell at a loss.\n\nShares are similar. The [[dividend|dividend]] is a bit like the rent. The change in price is what you gain or lose when you sell.',
                el: 'Αν αγοράσετε ένα διαμέρισμα και το νοικιάσετε, κερδίζετε με δύο τρόπους: από το ενοίκιο κάθε μήνα και από μια υψηλότερη τιμή αν κάποτε το πουλήσετε. Μπορεί όμως να μείνει άδειο ή να το πουλήσετε με ζημιά.\n\nΚάπως έτσι είναι και οι μετοχές. Το [[dividend|μέρισμα]] μοιάζει λίγο με το ενοίκιο. Η αλλαγή της τιμής είναι ό,τι κερδίζετε ή χάνετε όταν πουλάτε.',
            },
        },
        {
            heading: { en: 'Try it: add up both parts', el: 'Δοκιμάστε: προσθέστε τα δύο μέρη' },
            body: {
                en: 'Below, you bought one made-up share for €100. Change the price you sell at and the dividends you received on the way. The total is your [[return|return]], before costs and tax.\n\nLook for a case where the price fell and you still came out ahead. Then look for one where the dividend was not enough to cover the fall. Both happen.',
                el: 'Παρακάτω, αγοράσατε μια επινοημένη μετοχή για 100 €. Αλλάξτε την τιμή πώλησης και τα μερίσματα που πήρατε στο μεταξύ. Το σύνολο είναι η [[return|απόδοσή]] σας, πριν από κόστη και φόρους.\n\nΒρείτε μια περίπτωση όπου η τιμή έπεσε και όμως βγήκατε κερδισμένοι. Μετά βρείτε μία όπου το μέρισμα δεν έφτασε να καλύψει την πτώση. Συμβαίνουν και τα δύο.',
            },
            visual: 'twoWaysToEarn',
        },
        {
            heading: { en: 'Dividends are a choice', el: 'Το μέρισμα είναι επιλογή της εταιρείας' },
            body: {
                en: 'A company decides whether to pay, how much and when. It can cut or stop the payment in a bad year. Many growing companies pay nothing and put their profit back into the business.\n\nA very high dividend compared with the price can be a warning. Sometimes it looks high only because the price has just dropped, and investors expect the payment to be cut.',
                el: 'Η εταιρεία αποφασίζει αν θα πληρώσει, πόσο και πότε. Σε μια κακή χρονιά μπορεί να το μειώσει ή να το σταματήσει. Πολλές εταιρείες που μεγαλώνουν δεν δίνουν τίποτα και επενδύουν τα κέρδη τους στην επιχείρηση.\n\nΈνα πολύ υψηλό μέρισμα σε σχέση με την τιμή μπορεί να είναι προειδοποίηση. Μερικές φορές φαίνεται υψηλό μόνο επειδή η τιμή μόλις έπεσε και οι επενδυτές περιμένουν ότι θα κοπεί.',
            },
        },
        {
            heading: { en: 'The date that decides', el: 'Η ημερομηνία που κρίνει' },
            body: {
                en: 'To receive a dividend you must buy before its [[ex-dividend-date|ex-dividend date]]. If you buy on that day or later, the payment goes to the person who sold to you.\n\nThis is not a trick for free money. The share price usually drops by about the dividend on that day, because the cash is leaving the company. Dividends and gains can also be taxed. The rules differ by country, so ask an accountant.',
                el: 'Για να πάρετε ένα μέρισμα πρέπει να αγοράσετε πριν από την [[ex-dividend-date|ημερομηνία αποκοπής]]. Αν αγοράσετε εκείνη την ημέρα ή αργότερα, το παίρνει όποιος σας πούλησε.\n\nΔεν είναι τρόπος για εύκολο κέρδος. Εκείνη την ημέρα η τιμή συνήθως πέφτει περίπου όσο το μέρισμα, γιατί τα χρήματα φεύγουν από την εταιρεία. Μερίσματα και κέρδη μπορεί επίσης να φορολογούνται. Οι κανόνες διαφέρουν ανά χώρα, οπότε ρωτήστε έναν λογιστή.',
            },
        },
    ],
    checks: [
        {
            question: { en: 'You bought at €100, received €4 in dividends and sold at €97. What is your result before costs and tax?', el: 'Αγοράσατε στα 100 €, πήρατε 4 € μέρισμα και πουλήσατε στα 97 €. Ποιο είναι το αποτέλεσμα πριν από κόστη και φόρους;' },
            options: [
                {
                    text: { en: 'A loss of €3', el: 'Ζημιά 3 €' },
                    correct: false,
                    why: {
                        en: 'That counts only the price. You also received €4 along the way.',
                        el: 'Αυτό μετρά μόνο την τιμή. Στο μεταξύ πήρατε και 4 €.',
                    },
                },
                {
                    text: { en: 'A gain of €1', el: 'Κέρδος 1 €' },
                    correct: true,
                    why: {
                        en: 'Right. You lost €3 on the price and received €4 in dividends, so you are €1 ahead.',
                        el: 'Σωστά. Χάσατε 3 € από την τιμή και πήρατε 4 € μέρισμα, άρα είστε 1 € μπροστά.',
                    },
                },
                {
                    text: { en: 'A gain of €4', el: 'Κέρδος 4 €' },
                    correct: false,
                    why: {
                        en: 'That leaves out the €3 you lost when you sold for less than you paid.',
                        el: 'Αυτό αφήνει έξω τα 3 € που χάσατε πουλώντας φθηνότερα από όσο αγοράσατε.',
                    },
                },
            ],
        },
    ],
    takeaway: {
        en: 'Your result is the change in price plus any dividends, minus costs, and neither part is promised.',
        el: 'Το αποτέλεσμά σας είναι η αλλαγή της τιμής συν τα μερίσματα, μείον τα κόστη, και τίποτα από αυτά δεν είναι εγγυημένο.',
    },
    tryIt: { label: { en: 'See how a price changed over different periods', el: 'Δείτε πώς άλλαξε μια τιμή σε διαφορετικά διαστήματα' }, tab: 'overview' },
    sources: [
        { label: 'SEC, Investor.gov: Dividend', url: 'https://www.investor.gov/introduction-investing/investing-basics/glossary/dividend' },
        { label: 'SEC, Investor.gov: Ex-dividend dates', url: 'https://www.investor.gov/introduction-investing/investing-basics/glossary/ex-dividend-dates-when-are-you-entitled-stock-and' },
        { label: 'SEC, Investor.gov: Stocks', url: 'https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks' },
    ],
};

export default lesson;
