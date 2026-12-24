import type { Lesson } from '../types.ts';

const lesson: Lesson = {
    id: 'checking-a-stock',
    unit: 'together',
    minutes: 5,
    title: { en: 'Checking a stock, start to finish', el: 'Ελέγχοντας μια μετοχή, από την αρχή ως το τέλος' },
    summary: {
        en: 'You will be able to look at any stock in a fixed order, so that nothing important is skipped.',
        el: 'Θα μπορείτε να εξετάσετε κάθε μετοχή με σταθερή σειρά, ώστε να μην ξεφύγει κάτι σημαντικό.',
    },
    steps: [
        {
            heading: { en: 'Why pilots use lists', el: 'Γιατί οι πιλότοι έχουν λίστες' },
            body: {
                en: 'Pilots with thousands of flights still read a checklist before take-off. They know how to fly. The list is there for the day when they are tired, rushed or too sure of themselves.\n\nA list does the same for you. It puts the dull questions before the exciting ones. It will not tell you whether a price will rise, but it will show you what you have not looked at yet.',
                el: 'Πιλότοι με χιλιάδες πτήσεις διαβάζουν ακόμη μια λίστα ελέγχου πριν από την απογείωση. Ξέρουν να πετούν. Η λίστα υπάρχει για την ημέρα που θα είναι κουρασμένοι, βιαστικοί ή πολύ σίγουροι.\n\nΤο ίδιο κάνει μια λίστα και για εσάς. Βάζει τις βαρετές ερωτήσεις πριν από τις συναρπαστικές. Δεν θα σας πει αν θα ανέβει μια τιμή, αλλά θα σας δείξει τι δεν έχετε κοιτάξει ακόμη.',
            },
        },
        {
            heading: { en: 'First the company', el: 'Πρώτα η εταιρεία' },
            body: {
                en: 'Start away from the chart. Can you say in one sentence how this company makes money? Did it make a [[profit|profit]] last year, and does it have a lot of debt? What could go wrong with the business?\n\nThe answers are in its yearly report, usually on its website under "Investors". Then look at its [[market-cap|market value]] and its [[pe-ratio|P/E]] beside similar companies. If you cannot explain the business, that is an answer too.',
                el: 'Ξεκινήστε μακριά από το γράφημα. Μπορείτε να πείτε με μία πρόταση πώς βγάζει χρήματα αυτή η εταιρεία; Είχε [[profit|κέρδος]] πέρσι; Έχει μεγάλα χρέη; Τι μπορεί να πάει στραβά στην επιχείρηση;\n\nΟι απαντήσεις είναι στην ετήσια έκθεσή της, συνήθως στην ιστοσελίδα της, στην ενότητα «Επενδυτές». Μετά δείτε την [[market-cap|κεφαλαιοποίηση]] και το [[pe-ratio|P/E]] της δίπλα σε παρόμοιες εταιρείες. Αν δεν μπορείτε να εξηγήσετε την επιχείρηση, και αυτό είναι μια απάντηση.',
            },
        },
        {
            heading: { en: 'Then the price', el: 'Μετά η τιμή' },
            body: {
                en: 'Now open the chart. Look at one year before you look at one month. How deep was the worst fall? How large are the usual swings? Could you have sat through them with your own money?\n\nThen read the indicators as a description of recent days, each with its [[track-record|track record]] and [[normal-odds|normal odds]]. If the record is no better than usual, give that indicator little weight.',
                el: 'Τώρα ανοίξτε το γράφημα. Δείτε πρώτα έναν χρόνο και μετά έναν μήνα. Πόσο βαθιά ήταν η χειρότερη πτώση; Πόσο μεγάλα είναι τα συνηθισμένα σκαμπανεβάσματα; Θα τα αντέχατε με δικά σας χρήματα;\n\nΜετά διαβάστε τους δείκτες ως περιγραφή των τελευταίων ημερών, τον καθένα με το [[track-record|ιστορικό επιδόσεών]] του και τη [[normal-odds|συνήθη πιθανότητα]]. Αν το ιστορικό δεν είναι καλύτερο από το συνηθισμένο, δώστε σε αυτόν τον δείκτη μικρή βαρύτητα.',
            },
        },
        {
            heading: { en: 'Try it: go through the list', el: 'Δοκιμάστε: περάστε τη λίστα' },
            body: {
                en: 'Below is a made-up company with everything you have learned: its business, its numbers, its chart and its costs. Work through the list and mark each point as clear, worrying or unknown.\n\nThere is no score at the end, because there is no right total. Look at your "unknown" marks. Those are the questions to answer before any money moves.',
                el: 'Παρακάτω είναι μια επινοημένη εταιρεία με όλα όσα μάθατε: την επιχείρηση, τους αριθμούς, το γράφημα και τα κόστη της. Προχωρήστε στη λίστα και σημειώστε κάθε σημείο ως ξεκάθαρο, ανησυχητικό ή άγνωστο.\n\nΣτο τέλος δεν υπάρχει βαθμολογία, γιατί δεν υπάρχει σωστό σύνολο. Δείτε όσα σημειώσατε ως άγνωστα. Αυτές οι ερωτήσεις θέλουν απάντηση πριν κινηθούν χρήματα.',
            },
            visual: 'stockChecklist',
        },
        {
            heading: { en: 'Last, yourself', el: 'Τελευταίοι, εσείς' },
            body: {
                en: 'Finish with questions about you. How much of your savings would this be? When will you need the money? What does it cost to buy, hold and sell? What would make you sell?\n\nDeciding how much to put in one share is called [[position-size|position size]], and it often matters more than which share you pick. Doing nothing is also a decision, and a perfectly good one.',
                el: 'Κλείστε με ερωτήσεις για εσάς. Πόσο μέρος από τις οικονομίες σας θα ήταν; Πότε θα χρειαστείτε τα χρήματα; Πόσο κοστίζει να αγοράσετε, να κρατήσετε και να πουλήσετε; Τι θα σας έκανε να πουλήσετε;\n\nΤο πόσα βάζετε σε μία μετοχή λέγεται [[position-size|μέγεθος θέσης]] και συχνά μετράει περισσότερο από το ποια μετοχή διαλέγετε. Το να μην κάνετε τίποτα είναι επίσης απόφαση, και μάλιστα πολύ καλή.',
            },
        },
    ],
    checks: [
        {
            question: { en: 'You like a company, five of six indicators point up, but you cannot explain how it makes money. What does the list tell you?', el: 'Σας αρέσει μια εταιρεία και πέντε από τους έξι δείκτες δείχνουν άνοδο, αλλά δεν μπορείτε να εξηγήσετε πώς βγάζει χρήματα. Τι σας λέει η λίστα;' },
            options: [
                {
                    text: { en: 'The indicators are enough to go ahead', el: 'Οι δείκτες αρκούν για να προχωρήσετε' },
                    correct: false,
                    why: {
                        en: 'They describe recent prices and volume. They cannot stand in for knowing what you own.',
                        el: 'Περιγράφουν πρόσφατες τιμές και όγκο. Δεν αντικαθιστούν το να ξέρετε τι σας ανήκει.',
                    },
                },
                {
                    text: { en: 'There is an open question to answer first', el: 'Υπάρχει μια ανοιχτή ερώτηση που πρέπει να απαντηθεί πρώτα' },
                    correct: true,
                    why: {
                        en: 'Right. Find out how the business works, or leave it. No indicator can fill that gap.',
                        el: 'Σωστά. Μάθετε πώς λειτουργεί η επιχείρηση ή αφήστε την. Κανένας δείκτης δεν καλύπτει αυτό το κενό.',
                    },
                },
                {
                    text: { en: 'The company must be bad', el: 'Η εταιρεία πρέπει να είναι κακή' },
                    correct: false,
                    why: {
                        en: 'You do not know that. The gap is in what you know so far, and you may be able to close it.',
                        el: 'Αυτό δεν το ξέρετε. Το κενό είναι σε όσα γνωρίζετε ως τώρα, και ίσως μπορείτε να το καλύψετε.',
                    },
                },
            ],
        },
        {
            question: { en: 'After the whole list you still feel unsure. What is a reasonable choice?', el: 'Μετά από όλη τη λίστα, νιώθετε ακόμη αβέβαιοι. Ποια επιλογή είναι λογική;' },
            options: [
                {
                    text: { en: 'Wait, and buy nothing for now', el: 'Να περιμένετε και να μην αγοράσετε τίποτα προς το παρόν' },
                    correct: true,
                    why: {
                        en: 'Right. The market will be open tomorrow. Not buying costs you nothing you already have.',
                        el: 'Σωστά. Το χρηματιστήριο θα ανοίξει και αύριο. Αν δεν αγοράσετε, δεν χάνετε κάτι που ήδη έχετε.',
                    },
                },
                {
                    text: { en: 'Buy quickly, before the price moves', el: 'Να αγοράσετε γρήγορα, πριν κινηθεί η τιμή' },
                    correct: false,
                    why: {
                        en: 'Hurry does not remove doubt. It only means you act before the doubt is settled.',
                        el: 'Η βιασύνη δεν διώχνει την αμφιβολία. Σημαίνει μόνο ότι ενεργείτε πριν τη λύσετε.',
                    },
                },
                {
                    text: { en: 'Keep adding indicators until one agrees with you', el: 'Να προσθέτετε δείκτες μέχρι κάποιος να συμφωνήσει μαζί σας' },
                    correct: false,
                    why: {
                        en: 'With enough indicators, one will always agree. That is searching for permission, not for information.',
                        el: 'Με αρκετούς δείκτες, κάποιος πάντα θα συμφωνήσει. Έτσι ψάχνετε άδεια, όχι πληροφορίες.',
                    },
                },
            ],
        },
    ],
    takeaway: {
        en: 'Company first, price second, yourself last, and anything you cannot answer is a reason to wait.',
        el: 'Πρώτα η εταιρεία, μετά η τιμή, στο τέλος εσείς, και ό,τι δεν μπορείτε να απαντήσετε είναι λόγος να περιμένετε.',
    },
    tryIt: { label: { en: 'Go through the list with a stock you know', el: 'Περάστε τη λίστα με μια μετοχή που γνωρίζετε' }, tab: 'overview' },
    sources: [
        { label: 'SEC, Investor.gov: What you can do to avoid investment fraud (research first)', url: 'https://www.investor.gov/protect-your-investments/fraud/how-avoid-fraud/what-you-can-do-avoid-investment-fraud' },
        { label: 'FINRA: Evaluating stocks', url: 'https://www.finra.org/investors/investing/investment-products/stocks/evaluating-stocks' },
        { label: 'ESMA: Get ready to invest', url: 'https://www.esma.europa.eu/investor-corner/get-ready-invest' },
    ],
};

export default lesson;
