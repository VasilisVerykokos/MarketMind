import type { Lesson } from '../types.ts';

const lesson: Lesson = {
    id: 'indexes-and-funds',
    unit: 'market',
    minutes: 4,
    title: { en: 'Indexes, funds and ETFs', el: 'Χρηματιστηριακοί δείκτες, αμοιβαία κεφάλαια και ETF' },
    summary: {
        en: 'You will be able to tell what "the market is up" means and how one purchase can hold many companies.',
        el: 'Θα μπορείτε να καταλάβετε τι σημαίνει «το χρηματιστήριο ανέβηκε» και πώς με μία αγορά έχετε πολλές εταιρείες.',
    },
    steps: [
        {
            heading: { en: 'A thermometer for the market', el: 'Ένα θερμόμετρο για την αγορά' },
            body: {
                en: 'One thermometer cannot describe every room in a city, but an average of many gives you a fair idea. A stock [[index|index]] does this for prices: it follows a chosen group of companies and turns them into one number.\n\nThe S&P 500 follows about 500 large US companies. The Athens General Index follows 60 shares, under its 2025 rules.',
                el: 'Ένα θερμόμετρο δεν περιγράφει κάθε δωμάτιο μιας πόλης, αλλά ο μέσος όρος πολλών δίνει μια καλή εικόνα. Ο [[index|χρηματιστηριακός δείκτης]] κάνει το ίδιο με τις τιμές: παρακολουθεί μια ομάδα εταιρειών και τις συνοψίζει σε έναν αριθμό.\n\nΟ S&P 500 παρακολουθεί περίπου 500 μεγάλες εταιρείες των ΗΠΑ. Ο Γενικός Δείκτης της Αθήνας παρακολουθεί 60 μετοχές, σύμφωνα με τους κανόνες του 2025.',
            },
        },
        {
            heading: { en: 'Try it: build an index', el: 'Δοκιμάστε: φτιάξτε έναν δείκτη' },
            body: {
                en: 'Add made-up companies of different sizes to the index below. Then move the price of one of them and see how much the index follows.\n\nIn many well-known indexes, bigger companies count for more. So the index can rise on a day when most of its companies fall, if the biggest ones do well.',
                el: 'Προσθέστε στον δείκτη παρακάτω επινοημένες εταιρείες διαφορετικού μεγέθους. Μετά αλλάξτε την τιμή μιας από αυτές και δείτε πόσο την ακολουθεί ο δείκτης.\n\nΣε πολλούς γνωστούς δείκτες, οι μεγαλύτερες εταιρείες μετρούν περισσότερο. Έτσι ο δείκτης μπορεί να ανέβει μια ημέρα που οι περισσότερες εταιρείες του πέφτουν, αν οι πιο μεγάλες πάνε καλά.',
            },
            visual: 'indexBuilder',
        },
        {
            heading: { en: 'Buying many at once', el: 'Αγοράζοντας πολλές μαζί' },
            body: {
                en: 'You cannot buy an index, because it is only a number. You can buy a [[fund|fund]]. A fund collects money from many people and buys a long list of investments. Each person owns a part of the whole list.\n\nAn [[index-fund|index fund]] simply copies an index, before its costs. Others are run by managers who choose what to buy, and they usually charge more.',
                el: 'Δεν μπορείτε να αγοράσετε έναν δείκτη, γιατί είναι μόνο ένας αριθμός. Μπορείτε όμως να αγοράσετε ένα [[fund|αμοιβαίο κεφάλαιο]]. Συγκεντρώνει χρήματα από πολλούς και αγοράζει μια μεγάλη λίστα επενδύσεων. Στον καθένα ανήκει ένα μέρος όλης της λίστας.\n\nΤο [[index-fund|αμοιβαίο κεφάλαιο δείκτη]] απλώς αντιγράφει έναν δείκτη, πριν από τα κόστη του. Σε άλλα, διαχειριστές επιλέγουν τι θα αγοράσουν και συνήθως χρεώνουν περισσότερο.',
            },
        },
        {
            heading: { en: 'What makes an ETF different', el: 'Τι το διαφορετικό έχει ένα ETF' },
            body: {
                en: 'An [[etf|ETF]] is a fund you can buy and sell on an exchange during the day, like a single share. Many ETFs copy an index, though some follow one narrow theme, or even one stock.\n\nSo the letters "ETF" do not mean "safe". If the companies inside fall, the ETF falls too. Always look at what it holds and what it costs each year.',
                el: 'Το [[etf|ETF]] είναι ένα κεφάλαιο που αγοράζετε και πουλάτε στο χρηματιστήριο μέσα στην ημέρα, όπως μια μετοχή. Πολλά ETF αντιγράφουν έναν δείκτη, αλλά κάποια ακολουθούν ένα στενό θέμα ή ακόμη και μία μόνο μετοχή.\n\nΆρα τα γράμματα «ETF» δεν σημαίνουν «ασφαλές». Αν πέσουν οι εταιρείες που περιέχει, πέφτει και αυτό. Δείτε πάντα τι περιέχει και πόσο κοστίζει τον χρόνο.',
            },
        },
    ],
    checks: [
        {
            question: { en: 'The news says "the index rose 1% today". What do you know for sure?', el: 'Στις ειδήσεις λένε «ο δείκτης ανέβηκε 1% σήμερα». Τι ξέρετε με βεβαιότητα;' },
            options: [
                {
                    text: { en: 'Every company in it rose', el: 'Ανέβηκαν όλες οι εταιρείες του' },
                    correct: false,
                    why: {
                        en: 'Many may have fallen. The index gives one combined number, often led by the biggest companies.',
                        el: 'Πολλές μπορεί να έπεσαν. Ο δείκτης δίνει έναν συνολικό αριθμό, που συχνά τον καθορίζουν οι μεγαλύτερες εταιρείες.',
                    },
                },
                {
                    text: { en: 'The group as a whole rose, by the index’s way of counting', el: 'Ανέβηκε η ομάδα συνολικά, με τον τρόπο που μετρά ο δείκτης' },
                    correct: true,
                    why: {
                        en: 'Right. It says something about the group and nothing certain about any one company.',
                        el: 'Σωστά. Λέει κάτι για την ομάδα και τίποτα βέβαιο για κάθε εταιρεία ξεχωριστά.',
                    },
                },
                {
                    text: { en: 'It will probably rise tomorrow as well', el: 'Μάλλον θα ανέβει και αύριο' },
                    correct: false,
                    why: {
                        en: 'One day’s rise tells you what happened. It does not tell you what comes next.',
                        el: 'Η άνοδος μιας ημέρας σας λέει τι έγινε. Δεν σας λέει τι ακολουθεί.',
                    },
                },
            ],
        },
        {
            question: { en: 'Which statement about ETFs is true?', el: 'Ποια πρόταση για τα ETF είναι σωστή;' },
            options: [
                {
                    text: { en: 'An ETF can lose value like the shares inside it', el: 'Ένα ETF μπορεί να χάσει αξία, όπως οι μετοχές που περιέχει' },
                    correct: true,
                    why: {
                        en: 'Right. It spreads your money across its list, but the whole list can fall.',
                        el: 'Σωστά. Μοιράζει τα χρήματά σας στη λίστα του, αλλά μπορεί να πέσει όλη η λίστα.',
                    },
                },
                {
                    text: { en: 'Every ETF holds hundreds of companies', el: 'Κάθε ETF περιέχει εκατοντάδες εταιρείες' },
                    correct: false,
                    why: {
                        en: 'Many do, but some hold only a few, and some follow a single stock.',
                        el: 'Πολλά ναι, αλλά κάποια περιέχουν λίγες και κάποια ακολουθούν μία μόνο μετοχή.',
                    },
                },
                {
                    text: { en: 'ETFs have no costs', el: 'Τα ETF δεν έχουν κόστος' },
                    correct: false,
                    why: {
                        en: 'They take a yearly cost out of the fund, so you may not notice it. You can also pay a fee to trade them.',
                        el: 'Το ετήσιο κόστος αφαιρείται μέσα από το κεφάλαιο, οπότε ίσως δεν το προσέξετε. Μπορεί να πληρώσετε και προμήθεια για την αγορά τους.',
                    },
                },
            ],
        },
    ],
    takeaway: {
        en: 'An index measures a group of companies; a fund or ETF lets you own a part of such a group.',
        el: 'Ο χρηματιστηριακός δείκτης μετρά μια ομάδα εταιρειών· με ένα αμοιβαίο κεφάλαιο ή ETF σας ανήκει ένα μέρος μιας τέτοιας ομάδας.',
    },
    tryIt: { label: { en: 'Compare two stocks on one chart', el: 'Συγκρίνετε δύο μετοχές στο ίδιο γράφημα' }, tab: 'advanced' },
    sources: [
        { label: 'SEC, Investor.gov: Exchange-traded funds', url: 'https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-2' },
        { label: 'SEC, Investor.gov: Index fund', url: 'https://www.investor.gov/introduction-investing/investing-basics/glossary/index-fund' },
        { label: 'S&P Dow Jones Indices: S&P 500', url: 'https://www.spglobal.com/spdji/en/indices/equity/sp-500/' },
        { label: 'ATHEX Composite Index rules, July 2025', url: 'https://www.athexgroup.gr/sites/default/files/2025-07/ATHEX_Composite_Index_Ground_Rules_V2_22_Jul25_EN.pdf' },
    ],
};

export default lesson;
