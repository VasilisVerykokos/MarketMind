import type { Lesson } from '../types.ts';

const lesson: Lesson = {
    id: 'is-it-expensive',
    unit: 'buying',
    minutes: 5,
    title: { en: 'Is a stock expensive? Company value and P/E', el: 'Είναι ακριβή μια μετοχή; Αξία εταιρείας και P/E' },
    summary: {
        en: 'You will be able to work out what a whole company costs and compare that price with what it earns.',
        el: 'Θα μπορείτε να υπολογίσετε πόσο κοστίζει μια ολόκληρη εταιρεία και να συγκρίνετε την τιμή με τα κέρδη της.',
    },
    steps: [
        {
            heading: { en: 'What would the whole shop cost?', el: 'Πόσο θα κόστιζε όλο το μαγαζί;' },
            body: {
                en: 'You would never judge a shop by the price of one brick. You would ask what the whole shop costs. For a company, multiply the share price by the number of shares.\n\nThat total is its [[market-cap|market value]], often called market cap. At €20 a share and 10 million shares, this made-up company is priced at €200 million.',
                el: 'Δεν θα κρίνατε ποτέ ένα μαγαζί από την τιμή ενός τούβλου. Θα ρωτούσατε πόσο κοστίζει όλο. Σε μια εταιρεία, πολλαπλασιάστε την τιμή της μετοχής με τον αριθμό των μετοχών.\n\nΤο σύνολο είναι η [[market-cap|κεφαλαιοποίηση]], δηλαδή η αξία της εταιρείας στο χρηματιστήριο. Με 20 € ανά μετοχή και 10 εκατομμύρια μετοχές, αυτή η επινοημένη εταιρεία αποτιμάται στα 200 εκατομμύρια €.',
            },
        },
        {
            heading: { en: 'Price next to profit', el: 'Η τιμή δίπλα στο κέρδος' },
            body: {
                en: 'Now suppose the shop costs €200,000 and earns €10,000 a year. You are paying 20 times its yearly profit.\n\nThe [[pe-ratio|P/E ratio]] is this same sum for a share. Take the share price and divide it by the [[earnings-per-share|earnings per share]], the profit that belongs to one share over a year. A price of €20 and earnings of €1 give a P/E of 20.',
                el: 'Ας πούμε τώρα ότι το μαγαζί κοστίζει 200.000 € και κερδίζει 10.000 € τον χρόνο. Πληρώνετε 20 φορές το ετήσιο κέρδος του.\n\nΟ [[pe-ratio|δείκτης P/E]] είναι ο ίδιος λογαριασμός για μια μετοχή. Διαιρέστε την τιμή της με τα [[earnings-per-share|κέρδη ανά μετοχή]], δηλαδή το κέρδος ενός έτους που αντιστοιχεί σε μία μετοχή. Τιμή 20 € και κέρδη 1 € δίνουν P/E 20.',
            },
        },
        {
            heading: { en: 'Try it: change price and profit', el: 'Δοκιμάστε: αλλάξτε τιμή και κέρδος' },
            body: {
                en: 'Move the share price and the yearly profit of the made-up company below. Watch its market value and its P/E.\n\nNotice that the P/E can fall in two ways: the price drops, or the profit grows. It can also jump because profit collapsed. So the same number can tell very different stories. If a company makes a loss, the P/E has no useful meaning and is usually left blank.',
                el: 'Αλλάξτε την τιμή της μετοχής και το ετήσιο κέρδος της επινοημένης εταιρείας παρακάτω. Δείτε την κεφαλαιοποίηση και το P/E της.\n\nΠροσέξτε ότι το P/E πέφτει με δύο τρόπους: πέφτει η τιμή ή μεγαλώνει το κέρδος. Μπορεί και να εκτιναχθεί επειδή κατέρρευσε το κέρδος. Ο ίδιος αριθμός λέει λοιπόν πολύ διαφορετικές ιστορίες. Αν η εταιρεία έχει ζημιές, το P/E δεν λέει κάτι χρήσιμο και συνήθως μένει κενό.',
            },
            visual: 'priceTag',
        },
        {
            heading: { en: 'Compare like with like', el: 'Συγκρίνετε όμοια με όμοια' },
            body: {
                en: 'A P/E of 30 is neither good nor bad on its own. Investors often accept a high one when they expect profits to grow fast. A low one may mean a bargain, or a company in trouble.\n\nIt helps most when you compare companies in the same industry, or one company with its own past. MarketMind does not show P/E for live stocks, so look for it in your broker’s app or the company’s reports.',
                el: 'Ένα P/E 30 δεν είναι από μόνο του ούτε καλό ούτε κακό. Οι επενδυτές δέχονται συχνά υψηλό P/E όταν περιμένουν γρήγορη άνοδο των κερδών. Ένα χαμηλό μπορεί να σημαίνει ευκαιρία ή μια εταιρεία με προβλήματα.\n\nΒοηθά περισσότερο όταν συγκρίνετε εταιρείες του ίδιου κλάδου, ή μια εταιρεία με το παρελθόν της. Το MarketMind δεν δείχνει P/E για πραγματικές μετοχές, οπότε αναζητήστε το στην εφαρμογή της χρηματιστηριακής σας ή στις εκθέσεις της εταιρείας.',
            },
        },
    ],
    checks: [
        {
            question: { en: 'Company A trades at €10 a share with 100 million shares. Company B trades at €200 with 1 million shares. Which has the higher market value?', el: 'Η εταιρεία Α έχει τιμή 10 € και 100 εκατομμύρια μετοχές. Η εταιρεία Β έχει τιμή 200 € και 1 εκατομμύριο μετοχές. Ποια έχει μεγαλύτερη κεφαλαιοποίηση;' },
            options: [
                {
                    text: { en: 'Company B, because one share costs more', el: 'Η Β, γιατί η μία μετοχή κοστίζει περισσότερο' },
                    correct: false,
                    why: {
                        en: 'One share is only one piece. All of B together comes to €200 million.',
                        el: 'Η μία μετοχή είναι μόνο ένα κομμάτι. Όλη η Β μαζί κάνει 200 εκατομμύρια €.',
                    },
                },
                {
                    text: { en: 'You cannot tell without the profit', el: 'Δεν φαίνεται, αν δεν ξέρουμε το κέρδος' },
                    correct: false,
                    why: {
                        en: 'You need profit for the P/E. Market value needs only the price and the number of shares.',
                        el: 'Το κέρδος χρειάζεται για το P/E. Η κεφαλαιοποίηση χρειάζεται μόνο την τιμή και τον αριθμό των μετοχών.',
                    },
                },
                {
                    text: { en: 'Company A, at €1 billion', el: 'Η Α, με 1 δισεκατομμύριο €' },
                    correct: true,
                    why: {
                        en: 'Right. €10 times 100 million shares is €1 billion, five times the value of B.',
                        el: 'Σωστά. 10 € επί 100 εκατομμύρια μετοχές κάνουν 1 δισεκατομμύριο €, πενταπλάσια αξία από τη Β.',
                    },
                },
            ],
        },
        {
            question: { en: "A company's P/E drops from 25 to 12. What do you know?", el: 'Το P/E μιας εταιρείας πέφτει από 25 σε 12. Τι ξέρετε;' },
            options: [
                {
                    text: { en: 'The price fell compared with the profit; you still have to find out why', el: 'Η τιμή έπεσε σε σχέση με το κέρδος· μένει να βρείτε γιατί' },
                    correct: true,
                    why: {
                        en: 'Right. Profit may have grown, or the price may have dropped because investors are worried.',
                        el: 'Σωστά. Μπορεί να μεγάλωσε το κέρδος ή να έπεσε η τιμή επειδή ανησυχούν οι επενδυτές.',
                    },
                },
                {
                    text: { en: 'It is now a bargain', el: 'Τώρα είναι ευκαιρία' },
                    correct: false,
                    why: {
                        en: 'Perhaps, perhaps not. A low P/E often means investors expect profits to shrink.',
                        el: 'Ίσως ναι, ίσως όχι. Ένα χαμηλό P/E συχνά σημαίνει ότι οι επενδυτές περιμένουν μικρότερα κέρδη.',
                    },
                },
                {
                    text: { en: 'The company is losing money', el: 'Η εταιρεία έχει ζημιές' },
                    correct: false,
                    why: {
                        en: 'A company with losses has no useful P/E at all. A P/E of 12 means it made a profit.',
                        el: 'Μια εταιρεία με ζημιές δεν έχει καν χρήσιμο P/E. Με P/E 12, είχε κέρδος.',
                    },
                },
            ],
        },
    ],
    takeaway: {
        en: 'Judge a price against the whole company and its profit, and compare only companies that are alike.',
        el: 'Κρίνετε την τιμή σε σχέση με ολόκληρη την εταιρεία και το κέρδος της, και συγκρίνετε μόνο εταιρείες που μοιάζουν.',
    },
    sources: [
        { label: 'SEC, Investor.gov: Market capitalization', url: 'https://www.investor.gov/introduction-investing/investing-basics/glossary/market-capitalization' },
        { label: 'SEC, Investor.gov: P/E ratio', url: 'https://www.investor.gov/introduction-investing/investing-basics/glossary/price-earnings-pe-ratio' },
        { label: 'FINRA: Evaluating stocks', url: 'https://www.finra.org/investors/investing/investment-products/stocks/evaluating-stocks' },
    ],
};

export default lesson;
