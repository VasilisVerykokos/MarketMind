import type { Lesson } from '../types.ts';

const lesson: Lesson = {
    id: 'trends-and-averages',
    unit: 'charts',
    minutes: 5,
    title: { en: 'Trends and averages (SMA, MACD)', el: 'Τάσεις και μέσοι όροι (SMA, MACD)' },
    summary: {
        en: 'You will be able to explain what a moving average and MACD show, and why both arrive late.',
        el: 'Θα μπορείτε να εξηγήσετε τι δείχνουν ο κινητός μέσος όρος και ο MACD, και γιατί και οι δύο αργούν.',
    },
    steps: [
        {
            heading: { en: 'Looking past the bumps', el: 'Πίσω από τα σκαμπανεβάσματα' },
            body: {
                en: 'If you weigh yourself every morning, the number jumps around. The average of the last three weeks tells you more about where you are heading.\n\nA [[moving-average|moving average]] does this for a price. MarketMind’s [[sma|SMA 20]] adds the last 20 closing prices and divides by 20, then does it again the next day. The result is a smoother line that shows the [[trend|trend]], the general direction so far.',
                el: 'Αν ζυγίζεστε κάθε πρωί, ο αριθμός πηγαίνει πάνω κάτω. Ο μέσος όρος των τελευταίων τριών εβδομάδων λέει περισσότερα για το πού πηγαίνετε.\n\nΟ [[moving-average|κινητός μέσος όρος]] κάνει το ίδιο για μια τιμή. Ο [[sma|SMA 20]] του MarketMind προσθέτει τα 20 τελευταία κλεισίματα, διαιρεί με το 20 και το επαναλαμβάνει την επόμενη ημέρα. Προκύπτει μια πιο ομαλή γραμμή που δείχνει την [[trend|τάση]], τη γενική κατεύθυνση ως τώρα.',
            },
        },
        {
            heading: { en: 'Try it: smooth the line', el: 'Δοκιμάστε: κάντε τη γραμμή πιο ομαλή' },
            body: {
                en: 'Change how many days go into the average below. With 5 days it follows the made-up price closely and turns often. With 50 days it is calm but slow.\n\nLook at the point where the price turns. The average turns later, every time. That delay is not a fault you can fix. An average is made of old prices, so it can only confirm what has already begun.',
                el: 'Αλλάξτε πόσες ημέρες μπαίνουν στον μέσο όρο παρακάτω. Με 5 ημέρες ακολουθεί από κοντά την επινοημένη τιμή και γυρίζει συχνά. Με 50 ημέρες είναι ήρεμος αλλά αργός.\n\nΔείτε το σημείο όπου γυρίζει η τιμή. Ο μέσος όρος γυρίζει αργότερα, κάθε φορά. Αυτή η καθυστέρηση δεν είναι βλάβη που διορθώνεται. Ο μέσος όρος φτιάχνεται από παλιές τιμές, οπότε μόνο επιβεβαιώνει κάτι που έχει ήδη αρχίσει.',
            },
            visual: 'averageSmoother',
        },
        {
            heading: { en: 'When the price crosses its average', el: 'Όταν η τιμή περνά τον μέσο όρο της' },
            body: {
                en: 'MarketMind notes a [[signal|signal]] when the price moves from below its 20-day average to above it, or the other way. In plain words: the price is now higher, or lower, than its own recent normal.\n\nIn a long, steady move this can describe things well. When a price drifts sideways, it crosses its average again and again, and each crossing means very little.',
                el: 'Το MarketMind καταγράφει ένα [[signal|σήμα]] όταν η τιμή περνά από κάτω προς τα πάνω τον μέσο όρο 20 ημερών, ή το αντίθετο. Με απλά λόγια: η τιμή είναι τώρα υψηλότερη, ή χαμηλότερη, από ό,τι ήταν συνηθισμένο για αυτήν τελευταία.\n\nΣε μια μεγάλη, σταθερή κίνηση αυτό μπορεί να περιγράφει καλά την εικόνα. Όταν η τιμή κινείται πλάγια, περνά τον μέσο όρο της ξανά και ξανά, και κάθε διασταύρωση σημαίνει ελάχιστα.',
            },
        },
        {
            heading: { en: 'MACD: two averages, compared', el: 'MACD: δύο μέσοι όροι σε σύγκριση' },
            body: {
                en: 'Picture a fast walker and a slow walker on the same path. When the fast one pulls ahead, the pace is picking up. [[macd|MACD]] measures that gap, between a 12-day and a 26-day average of the price.\n\nIt then draws a [[signal-line|signal line]], a 9-day average of the gap itself. When MACD crosses above it, the recent pace is stronger than it was. When it crosses below, the pace has weakened.',
                el: 'Φανταστείτε έναν γρήγορο και έναν αργό περπατητή στο ίδιο μονοπάτι. Όταν ο γρήγορος ξεφεύγει μπροστά, ο ρυθμός ανεβαίνει. Ο [[macd|MACD]] μετρά αυτή την απόσταση, ανάμεσα σε έναν μέσο όρο 12 και έναν 26 ημερών.\n\nΜετά σχεδιάζει μια [[signal-line|γραμμή σήματος]], τον μέσο όρο 9 ημερών αυτής της απόστασης. Όταν ο MACD περνά πάνω της, ο πρόσφατος ρυθμός είναι πιο δυνατός από πριν. Όταν περνά κάτω, ο ρυθμός έχει εξασθενήσει.',
            },
        },
    ],
    checks: [
        {
            question: { en: 'Why does a 50-day average turn later than a 5-day average?', el: 'Γιατί ένας μέσος όρος 50 ημερών γυρίζει αργότερα από έναν 5 ημερών;' },
            options: [
                {
                    text: { en: 'It is calculated less often', el: 'Υπολογίζεται πιο σπάνια' },
                    correct: false,
                    why: {
                        en: 'Both are worked out again every trading day. The difference is how much old data each one carries.',
                        el: 'Και οι δύο υπολογίζονται ξανά κάθε ημέρα συναλλαγών. Διαφέρουν στο πόσα παλιά δεδομένα κουβαλούν.',
                    },
                },
                {
                    text: { en: 'It waits until it is sure of the new direction', el: 'Περιμένει να βεβαιωθεί για τη νέα κατεύθυνση' },
                    correct: false,
                    why: {
                        en: 'It is only arithmetic. It cannot wait, judge or be sure of anything.',
                        el: 'Είναι απλή αριθμητική. Δεν μπορεί να περιμένει, να κρίνει ή να είναι βέβαιος για κάτι.',
                    },
                },
                {
                    text: { en: 'Each new price is a smaller part of it', el: 'Κάθε νέα τιμή είναι μικρότερο μέρος του' },
                    correct: true,
                    why: {
                        en: 'Right. One new day is 1 of 50 instead of 1 of 5, so many new prices are needed before the line turns.',
                        el: 'Σωστά. Μια νέα ημέρα είναι 1 στις 50 αντί για 1 στις 5, οπότε χρειάζονται πολλές νέες τιμές για να γυρίσει η γραμμή.',
                    },
                },
            ],
        },
        {
            question: { en: 'MACD has just crossed above its signal line. What can you say?', el: 'Ο MACD μόλις πέρασε πάνω από τη γραμμή σήματος. Τι μπορείτε να πείτε;' },
            options: [
                {
                    text: { en: 'The price will rise in the coming days', el: 'Η τιμή θα ανέβει τις επόμενες ημέρες' },
                    correct: false,
                    why: {
                        en: 'It describes the days behind you. Prices often turn straight after a crossing.',
                        el: 'Περιγράφει τις ημέρες που πέρασαν. Οι τιμές συχνά γυρίζουν αμέσως μετά από μια διασταύρωση.',
                    },
                },
                {
                    text: { en: 'The recent pace of the price has strengthened', el: 'Ο πρόσφατος ρυθμός της τιμής έχει δυναμώσει' },
                    correct: true,
                    why: {
                        en: 'Right. That is a description of the recent past, and that is all it is.',
                        el: 'Σωστά. Είναι περιγραφή του πρόσφατου παρελθόντος, και τίποτα παραπάνω.',
                    },
                },
                {
                    text: { en: 'The company is earning more', el: 'Η εταιρεία κερδίζει περισσότερα' },
                    correct: false,
                    why: {
                        en: 'MACD uses only prices. It knows nothing about sales, profit or debt.',
                        el: 'Ο MACD χρησιμοποιεί μόνο τιμές. Δεν ξέρει τίποτα για πωλήσεις, κέρδη ή χρέη.',
                    },
                },
            ],
        },
    ],
    takeaway: {
        en: 'Averages make the direction so far easier to see, always with a delay, and they never look ahead.',
        el: 'Οι μέσοι όροι κάνουν πιο καθαρή την κατεύθυνση ως τώρα, πάντα με καθυστέρηση, και ποτέ δεν κοιτούν μπροστά.',
    },
    tryIt: { label: { en: 'Show SMA 20 on a stock’s chart', el: 'Δείτε τον SMA 20 στο γράφημα μιας μετοχής' }, tab: 'overview' },
    sources: [
        { label: 'StockCharts ChartSchool: Moving averages', url: 'https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-overlays/moving-averages-simple-and-exponential' },
        { label: 'StockCharts ChartSchool: MACD', url: 'https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-indicators/macd-moving-average-convergence-divergence-oscillator' },
    ],
};

export default lesson;
