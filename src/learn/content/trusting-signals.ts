import type { Lesson } from '../types.ts';

const lesson: Lesson = {
    id: 'trusting-signals',
    unit: 'charts',
    minutes: 5,
    title: { en: 'How far to trust a signal', el: 'Πόσο να εμπιστευτείτε ένα σήμα' },
    summary: {
        en: 'You will be able to tell a good record from plain luck, using the numbers MarketMind shows.',
        el: 'Θα μπορείτε να ξεχωρίσετε ένα καλό ιστορικό από την απλή τύχη, με τους αριθμούς που δείχνει το MarketMind.',
    },
    steps: [
        {
            heading: { en: 'The friend who is always right', el: 'Ο φίλος που πέφτει πάντα μέσα' },
            body: {
                en: 'A friend says "it will be dry tomorrow" every day and is right 80% of the time. Impressive, until you learn that it is dry on 80% of days there anyway. Your friend added nothing.\n\nSignals need the same test. MarketMind calls the everyday figure [[normal-odds|normal odds]]: how often this stock moved that way over any 5 trading days, signal or not.',
                el: 'Ένας φίλος λέει κάθε ημέρα «αύριο δεν θα βρέξει» και πέφτει μέσα στο 80% των φορών. Εντυπωσιακό, μέχρι να μάθετε ότι εκεί δεν βρέχει το 80% των ημερών έτσι κι αλλιώς. Ο φίλος σας δεν πρόσθεσε τίποτα.\n\nΤα σήματα θέλουν τον ίδιο έλεγχο. Το MarketMind ονομάζει αυτό το ποσοστό [[normal-odds|συνήθη πιθανότητα]]: πόσο συχνά η μετοχή κινήθηκε έτσι σε οποιεσδήποτε 5 ημέρες συναλλαγών, με ή χωρίς σήμα.',
            },
        },
        {
            heading: { en: 'Try it: toss a coin 20 times', el: 'Δοκιμάστε: ρίξτε ένα νόμισμα 20 φορές' },
            body: {
                en: 'Below, a fair coin plays the part of a signal. Toss it 20 times and count the heads. Then do it again, and again.\n\nYou will rarely get exactly 10. Anything from 6 to 14 is ordinary: it happens in about 96 of 100 rounds. So a signal that was right 13 times out of 20 may be no better than your coin.',
                el: 'Παρακάτω, ένα δίκαιο νόμισμα παίζει τον ρόλο του σήματος. Ρίξτε το 20 φορές και μετρήστε τις κορόνες. Μετά ξανά, και ξανά.\n\nΣπάνια θα φέρετε ακριβώς 10. Από 6 έως 14 είναι κάτι συνηθισμένο: συμβαίνει περίπου σε 96 από τους 100 γύρους. Άρα ένα σήμα που ήταν σωστό 13 φορές στις 20 μπορεί να μην είναι καλύτερο από το νόμισμά σας.',
            },
            visual: 'coinToss',
        },
        {
            heading: { en: 'How to read a track record', el: 'Πώς διαβάζεται ένα ιστορικό επιδόσεων' },
            body: {
                en: 'Each indicator in MarketMind shows its [[track-record|track record]] on this stock. Look at three things: how often it was right, the normal odds beside it, and the number of signals behind it.\n\nIf the record is no further from normal odds than luck would take it, MarketMind says "About the same as usual". With fewer than 5 past signals it says there are too few to judge.',
                el: 'Κάθε δείκτης στο MarketMind δείχνει το [[track-record|ιστορικό επιδόσεών]] του σε αυτή τη μετοχή. Δείτε τρία πράγματα: πόσο συχνά ήταν σωστός, τη συνήθη πιθανότητα δίπλα και πόσα σήματα υπάρχουν πίσω από το νούμερο.\n\nΑν το ιστορικό δεν απέχει από τη συνήθη πιθανότητα περισσότερο από όσο θα έφερνε η τύχη, το MarketMind γράφει «Περίπου όσο συνήθως». Με λιγότερα από 5 προηγούμενα σήματα, λέει ότι είναι πολύ λίγα για συμπέρασμα.',
            },
        },
        {
            heading: { en: 'What the evidence says', el: 'Τι λένε τα στοιχεία' },
            body: {
                en: 'In November 2026 we tested all 13 indicators in MarketMind on 10 years of prices for 17 stocks. On average, their signals were right about as often as chance.\n\nA 2007 review by Park and Irwin covered 95 modern studies of such rules. 56 reported gains, but the authors warned that many had flaws, such as choosing the rule after seeing the results. So treat a signal as a description to look into.',
                el: 'Τον Νοέμβριο του 2026 δοκιμάσαμε και τους 13 δείκτες του MarketMind σε 10 χρόνια τιμών για 17 μετοχές. Κατά μέσο όρο, τα σήματά τους ήταν σωστά περίπου όσο συχνά δίνει η τύχη.\n\nΜια ανασκόπηση των Park και Irwin (2007) εξέτασε 95 σύγχρονες μελέτες για τέτοιους κανόνες. Οι 56 ανέφεραν κέρδη, αλλά οι συγγραφείς προειδοποίησαν ότι πολλές είχαν αδυναμίες, όπως η επιλογή του κανόνα αφού φάνηκαν τα αποτελέσματα. Δείτε λοιπόν το σήμα ως περιγραφή που αξίζει να ψάξετε.',
            },
        },
    ],
    checks: [
        {
            question: { en: 'An indicator was right in 58% of its past signals on a stock. What do you check next?', el: 'Ένας δείκτης ήταν σωστός στο 58% των προηγούμενων σημάτων του σε μια μετοχή. Τι ελέγχετε μετά;' },
            options: [
                {
                    text: { en: 'Nothing: 58% is more than half', el: 'Τίποτα: το 58% είναι πάνω από το μισό' },
                    correct: false,
                    why: {
                        en: 'Half is not the right yardstick. If the stock moved that way 57% of the time anyway, the signal added almost nothing.',
                        el: 'Το μισό δεν είναι το σωστό μέτρο. Αν η μετοχή κινούνταν έτσι στο 57% των φορών ούτως ή άλλως, το σήμα δεν πρόσθεσε σχεδόν τίποτα.',
                    },
                },
                {
                    text: { en: 'The normal odds and the number of signals', el: 'Τη συνήθη πιθανότητα και τον αριθμό των σημάτων' },
                    correct: true,
                    why: {
                        en: 'Right. The odds tell you what to compare with, and the count tells you whether luck could explain the gap.',
                        el: 'Σωστά. Η πιθανότητα σας λέει με τι να συγκρίνετε, και ο αριθμός αν τη διαφορά την εξηγεί η τύχη.',
                    },
                },
                {
                    text: { en: 'Whether the indicator is popular', el: 'Αν ο δείκτης είναι δημοφιλής' },
                    correct: false,
                    why: {
                        en: 'Many people using a tool does not make it right on your stock.',
                        el: 'Το ότι πολλοί χρησιμοποιούν ένα εργαλείο δεν το κάνει σωστό στη δική σας μετοχή.',
                    },
                },
            ],
        },
        {
            question: { en: 'A signal has been wrong more often than chance on this stock. Should you do the opposite?', el: 'Ένα σήμα έκανε λάθος πιο συχνά από την τύχη σε αυτή τη μετοχή. Να κάνετε το αντίθετο;' },
            options: [
                {
                    text: { en: 'Yes, a bad signal turned round is a good one', el: 'Ναι, ένα κακό σήμα από την ανάποδη είναι καλό' },
                    correct: false,
                    why: {
                        en: 'It sounds clever, but such gaps are small and seldom last. You would be trusting the same luck in reverse.',
                        el: 'Ακούγεται έξυπνο, αλλά τέτοιες διαφορές είναι μικρές και σπάνια κρατούν. Θα εμπιστευόσασταν την ίδια τύχη ανάποδα.',
                    },
                },
                {
                    text: { en: 'Yes, but only with small amounts', el: 'Ναι, αλλά μόνο με μικρά ποσά' },
                    correct: false,
                    why: {
                        en: 'A smaller amount makes the loss smaller. It does not make the reasoning better.',
                        el: 'Ένα μικρότερο ποσό μικραίνει τη ζημιά. Δεν κάνει τη σκέψη καλύτερη.',
                    },
                },
                {
                    text: { en: 'No, it means this signal tells you little here', el: 'Όχι, σημαίνει ότι αυτό το σήμα λέει λίγα εδώ' },
                    correct: true,
                    why: {
                        en: 'Right. A poor record is a reason to give the signal less weight, and nothing more.',
                        el: 'Σωστά. Ένα κακό ιστορικό είναι λόγος να του δώσετε μικρότερη βαρύτητα, και τίποτα παραπάνω.',
                    },
                },
            ],
        },
    ],
    takeaway: {
        en: 'Ask of any signal: right how often, compared with what, and out of how many?',
        el: 'Για κάθε σήμα ρωτήστε: πόσο συχνά ήταν σωστό, σε σύγκριση με τι, και σε πόσες φορές;',
    },
    tryIt: { label: { en: 'Open the track records on Signals', el: 'Δείτε τα ιστορικά επιδόσεων στα Σήματα' }, tab: 'signals' },
    sources: [
        { label: 'Park and Irwin (2007), The profitability of technical analysis', url: 'https://econpapers.repec.org/RePEc:bla:jecsur:v:21:y:2007:i:4:p:786-826' },
    ],
};

export default lesson;
