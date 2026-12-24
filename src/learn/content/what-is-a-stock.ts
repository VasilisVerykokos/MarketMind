import type { Lesson } from '../types.ts';

const lesson: Lesson = {
    id: 'what-is-a-stock',
    unit: 'market',
    minutes: 3,
    title: { en: 'What is a stock?', el: 'Τι είναι η μετοχή;' },
    summary: {
        en: 'You will be able to say what you own when you buy a stock, and what nobody promises you.',
        el: 'Θα μπορείτε να πείτε τι σας ανήκει όταν αγοράζετε μια μετοχή και τι δεν σας υπόσχεται κανείς.',
    },
    steps: [
        {
            heading: { en: 'A slice of a business', el: 'Ένα κομμάτι μιας επιχείρησης' },
            body: {
                en: 'Picture a bakery worth €100,000. This is a made-up example. The owner divides it into 1,000 equal slices and sells some of them. If you buy 10 slices, you own 1% of the bakery: its ovens, its name and a part of what it earns.\n\nA [[stock|stock]] is the same idea for a company, usually a far bigger one. Each single slice is called a share.',
                el: 'Φανταστείτε έναν φούρνο που αξίζει 100.000 €. Το παράδειγμα είναι επινοημένο. Ο ιδιοκτήτης τον χωρίζει σε 1.000 ίσα κομμάτια και πουλάει μερικά. Αν αγοράσετε 10 κομμάτια, σας ανήκει το 1% του φούρνου: των μηχανημάτων, του ονόματος και των κερδών του.\n\nΗ [[stock|μετοχή]] είναι ένα τέτοιο κομμάτι, μόνο που η εταιρεία είναι συνήθως πολύ μεγαλύτερη.',
            },
        },
        {
            heading: { en: 'Try it: how big is your slice?', el: 'Δοκιμάστε: πόσο μεγάλο είναι το κομμάτι σας;' },
            body: {
                en: 'Below is a made-up company cut into equal shares. Choose how many you own and watch two things change: your part of the company, and your part of its yearly [[profit|profit]].\n\nNotice how small the slice stays, even with many shares. In a large real company, most people own a tiny fraction. The idea is the same at any size: more shares, bigger part.',
                el: 'Παρακάτω είναι μια επινοημένη εταιρεία χωρισμένη σε ίσες μετοχές. Επιλέξτε πόσες έχετε και δείτε τι αλλάζει: το μερίδιό σας στην εταιρεία και το μερίδιό σας στο ετήσιο [[profit|κέρδος]] της.\n\nΠροσέξτε πόσο μικρό μένει το κομμάτι, ακόμη και με πολλές μετοχές. Σε μια μεγάλη πραγματική εταιρεία, οι περισσότεροι έχουν ένα ελάχιστο ποσοστό. Η ιδέα δεν αλλάζει: περισσότερες μετοχές, μεγαλύτερο μερίδιο.',
            },
            visual: 'slices',
        },
        {
            heading: { en: 'What comes with it', el: 'Τι παίρνετε μαζί' },
            body: {
                en: 'As a [[shareholder|shareholder]] you may gain in two ways. The share price may rise, so you can sell for more than you paid. The company may also pay part of its profit to its owners, which is called a [[dividend|dividend]].\n\nCommon shares, the usual kind, normally give you a vote at company meetings too. With a few shares your vote is small, but it is yours.',
                el: 'Ως [[shareholder|μέτοχος]] μπορεί να κερδίσετε με δύο τρόπους. Η τιμή της μετοχής μπορεί να ανέβει, οπότε την πουλάτε ακριβότερα από όσο την αγοράσατε. Η εταιρεία μπορεί επίσης να μοιράσει μέρος των κερδών της στους ιδιοκτήτες της. Αυτό λέγεται [[dividend|μέρισμα]].\n\nΟι κοινές μετοχές, οι πιο συνηθισμένες, δίνουν κανονικά και ψήφο στις συνελεύσεις. Με λίγες μετοχές η ψήφος σας είναι μικρή, αλλά είναι δική σας.',
            },
        },
        {
            heading: { en: 'What nobody promises', el: 'Τι δεν σας υπόσχεται κανείς' },
            body: {
                en: 'A share is not a savings account. The price can fall and stay low for years, and a company can skip its dividend.\n\nIf a company fails, it pays its lenders first. Common shareholders come last and may get nothing. If you bought with your own money, the most you can lose is what you paid. That can still be all of it, so only use money you can manage without.',
                el: 'Η μετοχή δεν είναι λογαριασμός ταμιευτηρίου. Η τιμή μπορεί να πέσει και να μείνει χαμηλά για χρόνια, και η εταιρεία μπορεί να μη δώσει μέρισμα.\n\nΑν μια εταιρεία χρεοκοπήσει, πληρώνονται πρώτα όσοι τη δάνεισαν. Οι κοινοί μέτοχοι έρχονται τελευταίοι και μπορεί να μην πάρουν τίποτα. Αν αγοράσατε με δικά σας χρήματα, το περισσότερο που μπορείτε να χάσετε είναι όσα δώσατε. Αυτό όμως μπορεί να είναι όλα, γι’ αυτό βάλτε μόνο χρήματα που δεν θα σας λείψουν.',
            },
        },
    ],
    checks: [
        {
            question: { en: 'You buy 5 shares of a company. What do you own?', el: 'Αγοράζετε 5 μετοχές μιας εταιρείας. Τι σας ανήκει;' },
            options: [
                {
                    text: { en: 'A loan to the company that it must pay back', el: 'Ένα δάνειο προς την εταιρεία, που πρέπει να σας το επιστρέψει' },
                    correct: false,
                    why: {
                        en: 'That describes a bond. A company never has to buy your shares back. To get money out, you sell them to someone else.',
                        el: 'Αυτό περιγράφει ένα ομόλογο. Η εταιρεία δεν έχει υποχρέωση να πάρει πίσω τις μετοχές σας. Για να πάρετε χρήματα, τις πουλάτε σε κάποιον άλλο.',
                    },
                },
                {
                    text: { en: 'A small part of the company itself', el: 'Ένα μικρό μέρος της ίδιας της εταιρείας' },
                    correct: true,
                    why: {
                        en: 'Right. Five shares make you a part-owner, with a small claim on its profits and usually a vote.',
                        el: 'Σωστά. Με πέντε μετοχές είστε συνιδιοκτήτης, με μικρό μερίδιο στα κέρδη και συνήθως με ψήφο.',
                    },
                },
                {
                    text: { en: 'A promise that your money will grow', el: 'Μια υπόσχεση ότι τα χρήματά σας θα αυξηθούν' },
                    correct: false,
                    why: {
                        en: 'No share carries that promise. Its price can rise or fall, and you can lose what you paid.',
                        el: 'Καμία μετοχή δεν δίνει τέτοια υπόσχεση. Η τιμή μπορεί να ανέβει ή να πέσει, και μπορεί να χάσετε όσα δώσατε.',
                    },
                },
            ],
        },
    ],
    takeaway: {
        en: 'A stock is a small part of a real company: you share in how it does, good or bad, with no promises.',
        el: 'Η μετοχή είναι ένα μικρό μέρος μιας πραγματικής εταιρείας: μοιράζεστε την πορεία της, καλή ή κακή, χωρίς υποσχέσεις.',
    },
    tryIt: { label: { en: 'Open a stock and see its price', el: 'Ανοίξτε μια μετοχή και δείτε την τιμή της' }, tab: 'overview' },
    sources: [
        { label: 'SEC, Investor.gov: Stocks', url: 'https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks' },
        { label: 'FINRA: Stocks', url: 'https://www.finra.org/investors/investing/investment-products/stocks' },
    ],
};

export default lesson;
