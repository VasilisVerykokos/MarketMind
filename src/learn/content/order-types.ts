import type { Lesson } from '../types.ts';

const lesson: Lesson = {
    id: 'order-types',
    unit: 'buying',
    minutes: 5,
    title: { en: 'Market, limit and stop orders', el: 'Εντολές market, limit και stop' },
    summary: {
        en: 'You will be able to choose an order type and say what it does and does not guarantee.',
        el: 'Θα μπορείτε να διαλέξετε τύπο εντολής και να πείτε τι εγγυάται και τι όχι.',
    },
    steps: [
        {
            heading: { en: '"Get me one now"', el: '«Πάρε μου ένα τώρα»' },
            body: {
                en: 'You send a friend to the market for tomatoes and say "just get them". You will have tomatoes, but you find out the price later. That is a [[market-order|market order]]: buy or sell now, at the best price available.\n\nIt almost always goes through. The price is not guaranteed, and in a fast market it can differ from the one you saw.',
                el: 'Στέλνετε έναν φίλο στη λαϊκή για ντομάτες και του λέτε «απλώς πάρε». Ντομάτες θα έχετε, αλλά την τιμή θα τη μάθετε μετά. Αυτή είναι η [[market-order|ελεύθερη εντολή]] (market): αγορά ή πώληση τώρα, στην καλύτερη διαθέσιμη τιμή.\n\nΣχεδόν πάντα εκτελείται. Η τιμή όμως δεν είναι εγγυημένη και, όταν η αγορά κινείται γρήγορα, μπορεί να διαφέρει από αυτή που είδατε.',
            },
        },
        {
            heading: { en: '"Only at this price or better"', el: '«Μόνο σε αυτή την τιμή ή καλύτερη»' },
            body: {
                en: 'Now you say "get them, but pay no more than €2 a kilo". You control the price, and your friend may come home empty-handed. That is a [[limit-order|limit order]].\n\nWhen you buy, you pay your limit or less. When you sell, you receive your limit or more. If the price never gets there, nothing happens. Even if it does, other people’s orders may be ahead of yours.',
                el: 'Τώρα του λέτε «πάρε, αλλά μη δώσεις πάνω από 2 € το κιλό». Ελέγχετε την τιμή, αλλά ο φίλος σας μπορεί να γυρίσει με άδεια χέρια. Αυτή είναι η [[limit-order|οριακή εντολή]] (limit).\n\nΌταν αγοράζετε, πληρώνετε το όριό σας ή λιγότερο. Όταν πουλάτε, παίρνετε το όριό σας ή περισσότερο. Αν η τιμή δεν φτάσει εκεί, δεν γίνεται τίποτα. Ακόμη κι αν φτάσει, μπορεί να προηγούνται εντολές άλλων.',
            },
        },
        {
            heading: { en: '"Sell if it falls to here"', el: '«Πούλα αν πέσει ως εδώ»' },
            body: {
                en: 'A [[stop-order|stop order]] waits. You own a share at €50 and set a stop at €45. If the price falls to €45, the stop wakes up and becomes a market order to sell.\n\nHere is the part people miss: €45 is the trigger, not the price you get. If bad news arrives overnight and trading starts at €38, you may sell near €38. (The numbers are made up.)',
                el: 'Η [[stop-order|εντολή stop]] περιμένει. Έχετε μια μετοχή στα 50 € και βάζετε stop στα 45 €. Αν η τιμή πέσει στα 45 €, η εντολή ενεργοποιείται και γίνεται ελεύθερη εντολή πώλησης.\n\nΤο σημείο που πολλοί δεν προσέχουν: τα 45 € είναι ο διακόπτης, όχι η τιμή που θα πάρετε. Αν βγουν κακά νέα τη νύχτα και η μετοχή ανοίξει στα 38 €, μπορεί να πουλήσετε κοντά στα 38 €. (Οι αριθμοί είναι επινοημένοι.)',
            },
        },
        {
            heading: { en: 'Try it: which one goes through?', el: 'Δοκιμάστε: ποια εκτελείται;' },
            body: {
                en: 'Pick an order type below, set its price where it needs one, and let the made-up price move. Watch when your order goes through, and at what price.\n\nTry a limit the price never reaches. Then try a stop on a day when the price jumps straight past it. Those two cases show what each order can and cannot do for you.',
                el: 'Διαλέξτε παρακάτω έναν τύπο εντολής, ορίστε τιμή όπου χρειάζεται και αφήστε την επινοημένη τιμή να κινηθεί. Δείτε πότε εκτελείται η εντολή σας και σε ποια τιμή.\n\nΔοκιμάστε ένα όριο που η τιμή δεν φτάνει ποτέ. Μετά δοκιμάστε ένα stop σε μια ημέρα που η τιμή το προσπερνά με άλμα. Αυτές οι δύο περιπτώσεις δείχνουν τι μπορεί και τι δεν μπορεί να κάνει κάθε εντολή.',
            },
            visual: 'orderTypes',
        },
    ],
    checks: [
        {
            question: { en: 'You want a share only if it costs €20 or less, and you can wait. Which order fits?', el: 'Θέλετε μια μετοχή μόνο αν κοστίζει 20 € ή λιγότερο, και μπορείτε να περιμένετε. Ποια εντολή ταιριάζει;' },
            options: [
                {
                    text: { en: 'A limit order to buy at €20', el: 'Οριακή εντολή αγοράς στα 20 €' },
                    correct: true,
                    why: {
                        en: 'Right. You never pay more than €20. The cost of that control is that you may not get the share.',
                        el: 'Σωστά. Δεν θα πληρώσετε ποτέ πάνω από 20 €. Το τίμημα είναι ότι μπορεί να μην πάρετε τη μετοχή.',
                    },
                },
                {
                    text: { en: 'A market order', el: 'Ελεύθερη εντολή' },
                    correct: false,
                    why: {
                        en: 'It buys now at whatever price is on offer, which may be above €20.',
                        el: 'Αγοράζει τώρα, σε όποια τιμή υπάρχει, που μπορεί να είναι πάνω από 20 €.',
                    },
                },
                {
                    text: { en: 'A stop order to sell at €20', el: 'Εντολή stop πώλησης στα 20 €' },
                    correct: false,
                    why: {
                        en: 'That is for selling a share you already own once its price falls. It does not buy anything.',
                        el: 'Αυτή χρησιμεύει για να πουλήσετε μια μετοχή που ήδη έχετε, αν πέσει η τιμή της. Δεν αγοράζει τίποτα.',
                    },
                },
            ],
        },
        {
            question: { en: 'You set a stop at €45. What does it guarantee?', el: 'Βάζετε stop στα 45 €. Τι σας εγγυάται;' },
            options: [
                {
                    text: { en: 'That you sell at €45 exactly', el: 'Ότι θα πουλήσετε ακριβώς στα 45 €' },
                    correct: false,
                    why: {
                        en: 'The stop price is a trigger. After it, you get whatever buyers are offering.',
                        el: 'Η τιμή stop είναι διακόπτης. Από εκεί και πέρα παίρνετε ό,τι δίνουν οι αγοραστές.',
                    },
                },
                {
                    text: { en: 'That you cannot lose more than €5 a share', el: 'Ότι δεν θα χάσετε πάνω από 5 € ανά μετοχή' },
                    correct: false,
                    why: {
                        en: 'If the price jumps past the stop, the loss can be bigger than you planned.',
                        el: 'Αν η τιμή προσπεράσει το stop με άλμα, η ζημιά μπορεί να είναι μεγαλύτερη από όση υπολογίσατε.',
                    },
                },
                {
                    text: { en: 'Only that a market order is sent once the price gets there', el: 'Μόνο ότι θα σταλεί ελεύθερη εντολή όταν η τιμή φτάσει εκεί' },
                    correct: true,
                    why: {
                        en: 'Right. It can limit a loss, but it cannot promise a price.',
                        el: 'Σωστά. Μπορεί να περιορίσει μια ζημιά, αλλά δεν μπορεί να υποσχεθεί τιμή.',
                    },
                },
            ],
        },
    ],
    takeaway: {
        en: 'A market order gives you speed, a limit order gives you control of the price, and a stop is only a trigger.',
        el: 'Η ελεύθερη εντολή σας δίνει ταχύτητα, η οριακή σας δίνει έλεγχο της τιμής, και το stop είναι μόνο ένας διακόπτης.',
    },
    tryIt: { label: { en: 'See how a stop works in the risk planner', el: 'Δείτε πώς λειτουργεί το stop στον σχεδιασμό κινδύνου' }, tab: 'advanced' },
    sources: [
        { label: 'SEC, Investor.gov: Types of orders', url: 'https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders' },
        { label: 'SEC, Investor.gov: Stop orders (updated 2026)', url: 'https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-15' },
        { label: 'FINRA: Order types', url: 'https://www.finra.org/investors/investing/investment-products/stocks/order-types' },
    ],
};

export default lesson;
