import type { Lesson } from '../types.ts';

const lesson: Lesson = {
    id: 'scams-and-hype',
    unit: 'safety',
    minutes: 4,
    title: { en: 'Scams, tips and hype', el: 'Απάτες, «σίγουρες» συμβουλές και υπερβολές' },
    summary: {
        en: 'You will be able to spot the usual warning signs and know what to do when you see one.',
        el: 'Θα μπορείτε να εντοπίσετε τα συνηθισμένα προειδοποιητικά σημάδια και να ξέρετε τι να κάνετε.',
    },
    steps: [
        {
            heading: { en: 'A stranger with a gift', el: 'Ένας άγνωστος με ένα δώρο' },
            body: {
                en: 'If a stranger stopped you in the street and offered to double your money, you would walk on. Online, the same offer comes with a professional website, a friendly voice and a famous face.\n\nClever and careful people get caught too, because the methods are built to work on anyone. You do not need to be suspicious of everybody. You need a short list of signs and the habit of checking.',
                el: 'Αν ένας άγνωστος στον δρόμο σάς έλεγε ότι θα διπλασιάσει τα χρήματά σας, θα προχωρούσατε. Στο διαδίκτυο, η ίδια προσφορά έρχεται με επαγγελματική ιστοσελίδα, ευγενική φωνή και ένα διάσημο πρόσωπο.\n\nΤην παθαίνουν και έξυπνοι, προσεκτικοί άνθρωποι, γιατί οι μέθοδοι είναι φτιαγμένες να πιάνουν σε όλους. Δεν χρειάζεται να υποψιάζεστε τους πάντες. Χρειάζεστε μια μικρή λίστα με σημάδια και τη συνήθεια να ελέγχετε.',
            },
        },
        {
            heading: { en: 'Try it: find the warning signs', el: 'Δοκιμάστε: βρείτε τα σημάδια' },
            body: {
                en: 'Read the made-up message below and tap everything that should make you stop. Look for a guaranteed gain, pressure to act today, "everyone is doing it", a request for secrecy, and payment to a personal account.\n\nOne sign is enough to stop. You do not have to prove that it is a scam. An honest firm will still be there tomorrow, after you have checked it.',
                el: 'Διαβάστε το επινοημένο μήνυμα παρακάτω και πατήστε ό,τι πρέπει να σας σταματήσει. Ψάξτε για εγγυημένο κέρδος, πίεση να αποφασίσετε σήμερα, «όλοι το κάνουν», παράκληση να μην το πείτε πουθενά και πληρωμή σε προσωπικό λογαριασμό.\n\nΈνα σημάδι αρκεί για να σταματήσετε. Δεν χρειάζεται να αποδείξετε ότι είναι απάτη. Μια έντιμη εταιρεία θα είναι εκεί και αύριο, αφού την ελέγξετε.',
            },
            visual: 'redFlags',
        },
        {
            heading: { en: 'Pumped up, then dumped', el: 'Πρώτα φουσκώνουν, μετά ξεφορτώνονται' },
            body: {
                en: 'In a [[pump-and-dump|pump and dump]], a group buys a small, little-known share and then praises it everywhere. New buyers push the price up. The group sells to them, the praise stops, and the price usually collapses.\n\nSo when a stranger, a chat group or a video tells you to buy one share quickly, ask who already owns it. You may be the buyer they were waiting for.',
                el: 'Στο [[pump-and-dump|pump and dump]], μια ομάδα αγοράζει μια μικρή, άγνωστη μετοχή και μετά την παινεύει παντού. Οι νέοι αγοραστές ανεβάζουν την τιμή. Η ομάδα τούς πουλάει, οι έπαινοι σταματούν και η τιμή συνήθως καταρρέει.\n\nΌταν λοιπόν ένας άγνωστος, μια ομάδα συζήτησης ή ένα βίντεο σας λέει να αγοράσετε γρήγορα μια μετοχή, ρωτήστε ποιος την έχει ήδη. Ίσως είστε ο αγοραστής που περίμεναν.',
            },
        },
        {
            heading: { en: 'The scam after the scam', el: 'Η απάτη μετά την απάτη' },
            body: {
                en: 'Some callers claim to be from a regulator and offer to recover money you lost, for a fee. ESMA, the EU regulator, says it never contacts people to do this. Fraudsters also copy the names of real, licensed firms.\n\nLook up the firm yourself in the official register and use the contact details you find there. If you have already paid, stop all contact, call your bank, and tell the police and the regulator.',
                el: 'Κάποιοι τηλεφωνούν ως δήθεν υπάλληλοι εποπτικής αρχής και προτείνουν να ανακτήσουν χρήματα που χάσατε, με αμοιβή. Η ESMA, η ευρωπαϊκή αρχή, λέει ότι δεν επικοινωνεί ποτέ με πολίτες για κάτι τέτοιο. Οι απατεώνες αντιγράφουν επίσης ονόματα πραγματικών, αδειοδοτημένων εταιρειών.\n\nΒρείτε μόνοι σας την εταιρεία στο επίσημο μητρώο και χρησιμοποιήστε τα στοιχεία που γράφει εκεί. Αν έχετε ήδη πληρώσει, διακόψτε κάθε επαφή, καλέστε την τράπεζά σας και ενημερώστε την αστυνομία και την εποπτική αρχή.',
            },
        },
    ],
    checks: [
        {
            question: { en: 'A well-known actor recommends an investment in a video and says places close tonight. What is the best next step?', el: 'Ένας γνωστός ηθοποιός προτείνει σε βίντεο μια επένδυση και λέει ότι οι θέσεις κλείνουν απόψε. Ποιο είναι το καλύτερο επόμενο βήμα;' },
            options: [
                {
                    text: { en: 'Put in a small amount to test it', el: 'Να βάλετε ένα μικρό ποσό για δοκιμή' },
                    correct: false,
                    why: {
                        en: 'Scams often let a first small payment "grow" on screen, so that you send more.',
                        el: 'Οι απάτες συχνά αφήνουν ένα πρώτο μικρό ποσό να «μεγαλώσει» στην οθόνη, για να στείλετε περισσότερα.',
                    },
                },
                {
                    text: { en: 'Ask in the comments whether it is real', el: 'Να ρωτήσετε στα σχόλια αν είναι αληθινό' },
                    correct: false,
                    why: {
                        en: 'Comments can be fake or paid for. The official register is the place to check.',
                        el: 'Τα σχόλια μπορεί να είναι ψεύτικα ή πληρωμένα. Ο έλεγχος γίνεται στο επίσημο μητρώο.',
                    },
                },
                {
                    text: { en: 'Do nothing tonight, and look the firm up in the official register', el: 'Να μην κάνετε τίποτα απόψε και να ψάξετε την εταιρεία στο επίσημο μητρώο' },
                    correct: true,
                    why: {
                        en: 'Right. The deadline is the pressure. A video can also be faked, or the actor paid.',
                        el: 'Σωστά. Η προθεσμία είναι ο τρόπος πίεσης. Το βίντεο μπορεί επίσης να είναι πλαστό ή ο ηθοποιός πληρωμένος.',
                    },
                },
            ],
        },
    ],
    takeaway: {
        en: 'A guaranteed gain, a rush or a secret means stop; check the firm yourself before a single euro leaves.',
        el: 'Εγγυημένο κέρδος, βιασύνη ή μυστικότητα σημαίνει σταματήστε· ελέγξτε μόνοι σας την εταιρεία πριν φύγει έστω και ένα ευρώ.',
    },
    sources: [
        { label: 'SEC, Investor.gov: What you can do to avoid investment fraud', url: 'https://www.investor.gov/protect-your-investments/fraud/how-avoid-fraud/what-you-can-do-avoid-investment-fraud' },
        { label: 'SEC, Investor.gov: Pump and dump schemes', url: 'https://www.investor.gov/protect-your-investments/fraud/types-fraud/pump-and-dump-schemes' },
        { label: 'FINRA: Watch for red flags', url: 'https://www.finra.org/investors/protect-your-money/watch-red-flags' },
        { label: 'ESMA: Frauds and scams', url: 'https://www.esma.europa.eu/investor-corner/frauds-and-scams' },
    ],
};

export default lesson;
