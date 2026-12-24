import type { Lesson } from '../types.ts';

const lesson: Lesson = {
    id: 'candles-and-volume',
    unit: 'charts',
    minutes: 4,
    title: { en: 'Candles and volume', el: 'Κεριά και όγκος' },
    summary: {
        en: 'You will be able to read a whole trading day from one small shape and the bar below it.',
        el: 'Θα μπορείτε να διαβάσετε μια ολόκληρη ημέρα συναλλαγών από ένα μικρό σχήμα και τη στήλη κάτω από αυτό.',
    },
    steps: [
        {
            heading: { en: 'Four numbers for one day', el: 'Τέσσερις αριθμοί για μία ημέρα' },
            body: {
                en: 'To describe yesterday’s weather you might give the morning temperature, the evening temperature, the warmest and the coldest. Four numbers, one day.\n\nA [[candle|candle]] does this for a price. It holds the [[open|open]], the [[close|close]], and the day’s [[high-low|high and low]]. A line chart shows only the close, so a candle tells you more about how the day went.',
                el: 'Για να περιγράψετε τον χθεσινό καιρό, θα λέγατε ίσως τη θερμοκρασία το πρωί, το βράδυ, την υψηλότερη και τη χαμηλότερη. Τέσσερις αριθμοί, μία ημέρα.\n\nΤο [[candle|κερί]] κάνει το ίδιο για μια τιμή. Περιέχει το [[open|άνοιγμα]], το [[close|κλείσιμο]] και το [[high-low|υψηλό και χαμηλό]] της ημέρας. Το γραμμικό γράφημα δείχνει μόνο το κλείσιμο, οπότε το κερί σας λέει περισσότερα για την ημέρα.',
            },
        },
        {
            heading: { en: 'Try it: build a candle', el: 'Δοκιμάστε: φτιάξτε ένα κερί' },
            body: {
                en: 'Move the four prices below and watch the candle change. The thick part, the body, runs from open to close. The thin lines, the wicks, reach to the high and the low.\n\nIf the close is above the open, the day went up. If it is below, the day went down, and the candle is drawn differently. Try a long wick with a small body: a big swing that ended almost where it began.',
                el: 'Αλλάξτε τις τέσσερις τιμές παρακάτω και δείτε το κερί να αλλάζει. Το χοντρό μέρος, το σώμα, πηγαίνει από το άνοιγμα έως το κλείσιμο. Οι λεπτές γραμμές, τα φιτίλια, φτάνουν ως το υψηλό και το χαμηλό.\n\nΑν το κλείσιμο είναι πάνω από το άνοιγμα, η ημέρα ήταν ανοδική. Αν είναι κάτω, ήταν πτωτική και το κερί σχεδιάζεται αλλιώς. Δοκιμάστε μακρύ φιτίλι με μικρό σώμα: μεγάλη κίνηση που κατέληξε σχεδόν εκεί που άρχισε.',
            },
            visual: 'candleBuilder',
        },
        {
            heading: { en: 'How many people were there?', el: 'Πόσος κόσμος ήταν εκεί;' },
            body: {
                en: 'A restaurant review from one visitor tells you less than a hundred reviews. [[volume|Volume]] plays a similar part. It is the number of shares that changed hands that day, usually drawn as bars under the chart.\n\nA price move on high volume had many shares behind it. The same move on very low volume may come from a few trades. Compare a day with that share’s own average, not with another company.',
                el: 'Μια κριτική εστιατορίου από έναν πελάτη λέει λιγότερα από εκατό κριτικές. Κάπως έτσι λειτουργεί ο [[volume|όγκος]]. Είναι ο αριθμός των μετοχών που άλλαξαν χέρια εκείνη την ημέρα, και συνήθως φαίνεται σαν στήλες κάτω από το γράφημα.\n\nΜια κίνηση με μεγάλο όγκο είχε πολλές μετοχές πίσω της. Η ίδια κίνηση με πολύ μικρό όγκο μπορεί να προέρχεται από λίγες συναλλαγές. Συγκρίνετε μια ημέρα με τον μέσο όρο της ίδιας μετοχής, όχι με άλλη εταιρεία.',
            },
        },
        {
            heading: { en: 'Names are not forecasts', el: 'Τα ονόματα δεν είναι προβλέψεις' },
            body: {
                en: 'You will meet candle shapes with colourful names, such as "hammer" or "doji", and claims about what comes next. A name describes a shape. It does not give it power.\n\nUse candles for what they do well: showing in a second whether a day was calm or wild, and where it ended. For every sale there was also a purchase, so high volume alone does not mean "everyone is buying".',
                el: 'Θα συναντήσετε σχήματα κεριών με εντυπωσιακά ονόματα, όπως «σφυρί» ή «doji», και ισχυρισμούς για το τι ακολουθεί. Το όνομα περιγράφει ένα σχήμα. Δεν του δίνει δύναμη.\n\nΧρησιμοποιήστε τα κεριά για αυτό που κάνουν καλά: δείχνουν αμέσως αν μια ημέρα ήταν ήρεμη ή ταραγμένη και πού κατέληξε. Για κάθε πώληση υπήρξε και μια αγορά, οπότε ο μεγάλος όγκος μόνος του δεν σημαίνει «όλοι αγοράζουν».',
            },
        },
    ],
    checks: [
        {
            question: { en: 'A candle has a very small body and long wicks above and below. What happened that day?', el: 'Ένα κερί έχει πολύ μικρό σώμα και μακριά φιτίλια πάνω και κάτω. Τι έγινε εκείνη την ημέρα;' },
            options: [
                {
                    text: { en: 'The price moved a lot but closed near where it opened', el: 'Η τιμή κινήθηκε πολύ, αλλά έκλεισε κοντά στο άνοιγμα' },
                    correct: true,
                    why: {
                        en: 'Right. The wicks show the wide swing. The small body shows that open and close were almost the same.',
                        el: 'Σωστά. Τα φιτίλια δείχνουν τη μεγάλη κίνηση. Το μικρό σώμα δείχνει ότι άνοιγμα και κλείσιμο ήταν σχεδόν ίδια.',
                    },
                },
                {
                    text: { en: 'Almost nobody traded', el: 'Σχεδόν κανείς δεν έκανε συναλλαγές' },
                    correct: false,
                    why: {
                        en: 'A candle says nothing about how many shares traded. For that you look at volume.',
                        el: 'Το κερί δεν λέει τίποτα για το πόσες μετοχές άλλαξαν χέρια. Για αυτό κοιτάτε τον όγκο.',
                    },
                },
                {
                    text: { en: 'The price will rise tomorrow', el: 'Η τιμή θα ανέβει αύριο' },
                    correct: false,
                    why: {
                        en: 'A candle records one finished day. It holds no information about the next one.',
                        el: 'Το κερί καταγράφει μια ημέρα που τελείωσε. Δεν περιέχει πληροφορία για την επόμενη.',
                    },
                },
            ],
        },
    ],
    takeaway: {
        en: 'A candle sums up one day in four prices, and volume shows how many shares were behind it.',
        el: 'Το κερί συνοψίζει μία ημέρα σε τέσσερις τιμές, και ο όγκος δείχνει πόσες μετοχές ήταν πίσω της.',
    },
    tryIt: { label: { en: 'Turn on the candlestick chart', el: 'Ανοίξτε το γράφημα κεριών' }, tab: 'advanced' },
    sources: [
        { label: 'StockCharts ChartSchool: Introduction to candlesticks', url: 'https://chartschool.stockcharts.com/table-of-contents/chart-analysis/candlestick-charts/introduction-to-candlesticks' },
    ],
};

export default lesson;
