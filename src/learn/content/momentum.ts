import type { Lesson } from '../types.ts';

const lesson: Lesson = {
    id: 'momentum',
    unit: 'charts',
    minutes: 5,
    title: { en: 'Speed of a move (RSI, Stochastic)', el: 'Η ταχύτητα μιας κίνησης (RSI, Stochastic)' },
    summary: {
        en: 'You will be able to read RSI and Stochastic, and know what "overbought" does not mean.',
        el: 'Θα μπορείτε να διαβάσετε τον RSI και τον Stochastic, και να ξέρετε τι δεν σημαίνει το «υπεραγορασμένη».',
    },
    steps: [
        {
            heading: { en: 'A speedometer, not a map', el: 'Ταχύμετρο, όχι χάρτης' },
            body: {
                en: 'A car’s speedometer tells you how fast you are going. It does not tell you when the road will bend. Some indicators do the same for prices.\n\nThey measure [[momentum|momentum]]: how strong the recent move has been, up or down. The two you meet first in MarketMind are RSI and Stochastic. Both give a number from 0 to 100, which makes them easy to read and easy to misunderstand.',
                el: 'Το ταχύμετρο ενός αυτοκινήτου σας λέει πόσο γρήγορα πάτε. Δεν σας λέει πότε θα στρίψει ο δρόμος. Κάποιοι δείκτες κάνουν το ίδιο για τις τιμές.\n\nΜετρούν το [[momentum|momentum]]: πόσο δυνατή ήταν η πρόσφατη κίνηση, προς τα πάνω ή προς τα κάτω. Οι δύο πρώτοι που θα δείτε στο MarketMind είναι ο RSI και ο Stochastic. Και οι δύο δίνουν έναν αριθμό από 0 έως 100, που εύκολα διαβάζεται και εύκολα παρεξηγείται.',
            },
        },
        {
            heading: { en: 'RSI: ups against downs', el: 'RSI: άνοδοι απέναντι σε πτώσεις' },
            body: {
                en: '[[rsi|RSI]] compares the size of the rises with the size of the falls over the last 14 trading days. Near 50, the two are balanced. Near 100, almost all the movement was upward. Near 0, almost all of it was downward.\n\nAbove 70 is commonly called [[overbought|overbought]], and below 30 [[oversold|oversold]]. The words sound like advice. They only mean that the recent move has been unusually one-sided.',
                el: 'Ο [[rsi|RSI]] συγκρίνει το μέγεθος των ανόδων με το μέγεθος των πτώσεων στις τελευταίες 14 ημέρες συναλλαγών. Κοντά στο 50 ισορροπούν. Κοντά στο 100, σχεδόν όλη η κίνηση ήταν ανοδική. Κοντά στο 0, σχεδόν όλη ήταν πτωτική.\n\nΠάνω από το 70 μιλάμε συνήθως για [[overbought|υπεραγορασμένη ζώνη]] και κάτω από το 30 για [[oversold|υπερπωλημένη ζώνη]]. Οι λέξεις μοιάζουν με συμβουλή. Σημαίνουν μόνο ότι η πρόσφατη κίνηση ήταν ασυνήθιστα μονόπλευρη.',
            },
        },
        {
            heading: { en: 'Try it: move the needle', el: 'Δοκιμάστε: κουνήστε τη βελόνα' },
            body: {
                en: 'Below are the last 14 days of a made-up share. Switch days between up and down and watch the RSI needle move.\n\nTry to push it above 70, then add one more rising day. It can stay up there. In a strong climb, a price may remain "overbought" for weeks and keep rising. That is why the zone on its own is not a reason to sell.',
                el: 'Παρακάτω είναι οι τελευταίες 14 ημέρες μιας επινοημένης μετοχής. Αλλάξτε ημέρες από ανοδικές σε πτωτικές και δείτε τη βελόνα του RSI να κινείται.\n\nΑνεβάστε την πάνω από το 70 και μετά προσθέστε άλλη μια ανοδική ημέρα. Μπορεί να μείνει εκεί. Σε μια δυνατή άνοδο, η τιμή μπορεί να είναι στην υπεραγορασμένη ζώνη για εβδομάδες και να συνεχίζει. Γι’ αυτό η ζώνη από μόνη της δεν είναι λόγος να πουλήσετε.',
            },
            visual: 'momentumGauge',
        },
        {
            heading: { en: 'Stochastic: where in the range?', el: 'Stochastic: πού μέσα στο εύρος;' },
            body: {
                en: 'Imagine a lift. [[stochastic|Stochastic]] tells you how high up the price is, between the lowest and highest prices of the last 14 trading days. At 100 it is at the top; at 0, at the bottom.\n\nAbove 80 counts as overbought and below 20 as oversold. MarketMind marks a signal when either indicator leaves its zone, not when it enters. Leaving means the one-sided stretch has eased.',
                el: 'Φανταστείτε ένα ασανσέρ. Ο [[stochastic|Stochastic]] σας λέει σε ποιο ύψος βρίσκεται η τιμή, ανάμεσα στη χαμηλότερη και την υψηλότερη τιμή των τελευταίων 14 ημερών συναλλαγών. Στο 100 είναι στην κορυφή, στο 0 στο ισόγειο.\n\nΠάνω από το 80 είναι η υπεραγορασμένη ζώνη και κάτω από το 20 η υπερπωλημένη. Το MarketMind σημειώνει σήμα όταν ένας από τους δύο δείκτες βγαίνει από τη ζώνη του, όχι όταν μπαίνει. Η έξοδος σημαίνει ότι η μονόπλευρη κίνηση υποχώρησε.',
            },
        },
    ],
    checks: [
        {
            question: { en: 'RSI is at 76. What does that tell you?', el: 'Ο RSI είναι στο 76. Τι σας λέει αυτό;' },
            options: [
                {
                    text: { en: 'Recent rises have been much larger than recent falls', el: 'Οι πρόσφατες άνοδοι ήταν πολύ μεγαλύτερες από τις πρόσφατες πτώσεις' },
                    correct: true,
                    why: {
                        en: 'Right. It describes the last 14 trading days. The price may go on rising, stall or fall.',
                        el: 'Σωστά. Περιγράφει τις τελευταίες 14 ημέρες συναλλαγών. Η τιμή μπορεί να συνεχίσει, να σταματήσει ή να πέσει.',
                    },
                },
                {
                    text: { en: 'The stock is too expensive', el: 'Η μετοχή είναι πολύ ακριβή' },
                    correct: false,
                    why: {
                        en: 'RSI knows nothing about what the company is worth. It looks only at recent price changes.',
                        el: 'Ο RSI δεν ξέρει τίποτα για την αξία της εταιρείας. Κοιτά μόνο τις πρόσφατες αλλαγές της τιμής.',
                    },
                },
                {
                    text: { en: 'There is a 76% chance the price falls', el: 'Υπάρχει 76% πιθανότητα να πέσει η τιμή' },
                    correct: false,
                    why: {
                        en: 'The number is a position on a scale from 0 to 100. It is not a probability of anything.',
                        el: 'Ο αριθμός είναι θέση σε μια κλίμακα από 0 έως 100. Δεν είναι πιθανότητα για τίποτα.',
                    },
                },
            ],
        },
    ],
    takeaway: {
        en: 'RSI and Stochastic measure how one-sided a recent move was; "overbought" describes it and does not call the end.',
        el: 'Ο RSI και ο Stochastic μετρούν πόσο μονόπλευρη ήταν μια πρόσφατη κίνηση· το «υπεραγορασμένη» την περιγράφει, δεν προαναγγέλλει το τέλος της.',
    },
    tryIt: { label: { en: 'Read the RSI and Stochastic of a stock', el: 'Διαβάστε τον RSI και τον Stochastic μιας μετοχής' }, tab: 'overview' },
    sources: [
        { label: 'StockCharts ChartSchool: Relative Strength Index', url: 'https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-indicators/relative-strength-index-rsi' },
        { label: 'StockCharts ChartSchool: Stochastic oscillator', url: 'https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-indicators/stochastic-oscillator-fast-slow-and-full' },
    ],
};

export default lesson;
