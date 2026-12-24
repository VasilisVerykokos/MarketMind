import type { Lesson } from '../types.ts';

const lesson: Lesson = {
    id: 'investing-from-greece',
    unit: 'together',
    minutes: 5,
    title: { en: 'Investing from Greece and the EU', el: 'Επενδύοντας από την Ελλάδα και την ΕΕ' },
    summary: {
        en: 'You will be able to check a broker, know what protection covers, and see how currency affects you.',
        el: 'Θα μπορείτε να ελέγξετε μια χρηματιστηριακή, να ξέρετε τι καλύπτει η προστασία και πώς σας επηρεάζει το νόμισμα.',
    },
    steps: [
        {
            heading: { en: 'Would you hand over your keys?', el: 'Θα δίνατε τα κλειδιά σας;' },
            body: {
                en: 'You would not give your house keys to a cleaner whose name you had not checked. A broker holds your savings, so check it first. In the EU a firm needs a licence to offer investment services.\n\nIn Greece the regulator is the Hellenic Capital Market Commission, at hcmc.gr. It keeps a list of licensed firms and publishes warnings. A licence does not mean your investments will do well. It means the firm must follow rules.',
                el: 'Δεν θα δίνατε τα κλειδιά του σπιτιού σας σε κάποιον που δεν έχετε ελέγξει. Μια χρηματιστηριακή κρατά τις οικονομίες σας, οπότε ελέγξτε την πρώτα. Στην ΕΕ μια εταιρεία χρειάζεται άδεια για να προσφέρει επενδυτικές υπηρεσίες.\n\nΣτην Ελλάδα η εποπτική αρχή είναι η Επιτροπή Κεφαλαιαγοράς, στο hcmc.gr. Τηρεί κατάλογο αδειοδοτημένων εταιρειών και δημοσιεύει προειδοποιήσεις. Η άδεια δεν σημαίνει ότι οι επενδύσεις σας θα πάνε καλά. Σημαίνει ότι η εταιρεία πρέπει να τηρεί κανόνες.',
            },
        },
        {
            heading: { en: 'Try it: check a broker', el: 'Δοκιμάστε: ελέγξτε μια χρηματιστηριακή' },
            body: {
                en: 'Below is a made-up broker that has written to you. Go through the checks in order: find the exact legal name, look it up in the regulator’s list, and compare the web address and phone number with the ones shown there.\n\nThe last step catches copies. Fraudsters use the name and licence number of a real firm with their own website. If one detail does not match, stop.',
                el: 'Παρακάτω είναι μια επινοημένη χρηματιστηριακή που σας έγραψε. Κάντε τους ελέγχους με τη σειρά: βρείτε την ακριβή επωνυμία, αναζητήστε την στον κατάλογο της εποπτικής αρχής και συγκρίνετε ιστοσελίδα και τηλέφωνο με όσα γράφει εκεί.\n\nΤο τελευταίο βήμα πιάνει τα αντίγραφα. Οι απατεώνες χρησιμοποιούν το όνομα και τον αριθμό άδειας μιας πραγματικής εταιρείας με δική τους ιστοσελίδα. Αν ένα στοιχείο δεν ταιριάζει, σταματήστε.',
            },
            visual: 'brokerCheck',
        },
        {
            heading: { en: 'If the firm fails', el: 'Αν χρεοκοπήσει η εταιρεία' },
            body: {
                en: 'A [[compensation-scheme|compensation scheme]] can pay you if a licensed firm fails and cannot return what it holds for you. For Greek investment firms in the scheme called Synegyitiko, the limit is €30,000 per investor and firm (checked December 2026). EU countries must cover at least €20,000.\n\nA broker from another EU country normally belongs to its home country’s scheme, so ask which one covers you. No scheme pays when a share price falls.',
                el: 'Ένα [[compensation-scheme|σύστημα αποζημίωσης]] μπορεί να σας πληρώσει αν μια αδειοδοτημένη εταιρεία χρεοκοπήσει και δεν μπορεί να επιστρέψει όσα κρατά για εσάς. Για τις ελληνικές εταιρείες που συμμετέχουν στο Συνεγγυητικό, το όριο είναι 30.000 € ανά επενδυτή και εταιρεία (έλεγχος Δεκέμβριος 2026). Οι χώρες της ΕΕ πρέπει να καλύπτουν τουλάχιστον 20.000 €.\n\nΜια χρηματιστηριακή από άλλη χώρα της ΕΕ ανήκει κανονικά στο σύστημα της δικής της χώρας, οπότε ρωτήστε ποιο σας καλύπτει. Κανένα σύστημα δεν πληρώνει όταν πέφτει η τιμή μιας μετοχής.',
            },
        },
        {
            heading: { en: 'The euro and the dollar', el: 'Το ευρώ και το δολάριο' },
            body: {
                en: 'If you buy a US share from Greece, two things move: the share, and the dollar against the euro. In a made-up case, the share rises 5% while the dollar loses 5%. In euros you end up slightly below where you started.\n\nThis is [[currency-risk|currency risk]], and it can help or hurt. Changing money also has a cost. Find it on the price list before you buy in another currency.',
                el: 'Αν αγοράσετε μια αμερικανική μετοχή από την Ελλάδα, κινούνται δύο πράγματα: η μετοχή και το δολάριο απέναντι στο ευρώ. Σε ένα επινοημένο παράδειγμα, η μετοχή ανεβαίνει 5% και το δολάριο χάνει 5%. Σε ευρώ, καταλήγετε λίγο πιο κάτω από εκεί που ξεκινήσατε.\n\nΑυτός είναι ο [[currency-risk|συναλλαγματικός κίνδυνος]] και μπορεί να σας βοηθήσει ή να σας βλάψει. Και η αλλαγή νομίσματος κοστίζει. Βρείτε τη χρέωση στον τιμοκατάλογο πριν αγοράσετε σε άλλο νόμισμα.',
            },
        },
        {
            heading: { en: 'Papers worth reading', el: 'Χαρτιά που αξίζει να διαβάσετε' },
            body: {
                en: 'Before you buy a [[fund|fund]] in the EU, you should be given a [[key-information-document|key information document]]. It has at most three pages and shows the risk, the costs and what you could lose. Read the costs first.\n\nTax on gains and dividends depends on where you live, where the company is and your own situation. The rules differ and they change, so ask an accountant before you invest, not after.',
                el: 'Πριν αγοράσετε ένα [[fund|αμοιβαίο κεφάλαιο]] στην ΕΕ, πρέπει να σας δώσουν το [[key-information-document|έγγραφο βασικών πληροφοριών]]. Έχει το πολύ τρεις σελίδες και δείχνει τον κίνδυνο, τα κόστη και τι μπορεί να χάσετε. Διαβάστε πρώτα τα κόστη.\n\nΗ φορολογία σε κέρδη και μερίσματα εξαρτάται από το πού ζείτε, πού εδρεύει η εταιρεία και τη δική σας περίπτωση. Οι κανόνες διαφέρουν και αλλάζουν, οπότε ρωτήστε έναν λογιστή πριν επενδύσετε, όχι μετά.',
            },
        },
    ],
    checks: [
        {
            question: { en: 'Your licensed broker is healthy, but your shares lost 40%. What does the compensation scheme pay?', el: 'Η αδειοδοτημένη χρηματιστηριακή σας λειτουργεί κανονικά, αλλά οι μετοχές σας έχασαν 40%. Τι πληρώνει το σύστημα αποζημίωσης;' },
            options: [
                {
                    text: { en: 'The 40%, up to the limit', el: 'Το 40%, μέχρι το όριο' },
                    correct: false,
                    why: {
                        en: 'It does not insure prices. The limit applies only when a firm cannot give back what it holds for you.',
                        el: 'Δεν ασφαλίζει τις τιμές. Το όριο ισχύει μόνο όταν μια εταιρεία δεν μπορεί να επιστρέψει όσα κρατά για εσάς.',
                    },
                },
                {
                    text: { en: 'Half of the loss', el: 'Τη μισή ζημιά' },
                    correct: false,
                    why: {
                        en: 'No part of a market loss is covered. That risk is always yours.',
                        el: 'Κανένα μέρος μιας ζημιάς από την αγορά δεν καλύπτεται. Αυτός ο κίνδυνος είναι πάντα δικός σας.',
                    },
                },
                {
                    text: { en: 'Nothing', el: 'Τίποτα' },
                    correct: true,
                    why: {
                        en: 'Right. The scheme is for a firm that fails and cannot return your money or shares. Price falls are your own risk.',
                        el: 'Σωστά. Το σύστημα αφορά εταιρεία που χρεοκοπεί και δεν μπορεί να επιστρέψει χρήματα ή μετοχές. Η πτώση της τιμής είναι δικός σας κίνδυνος.',
                    },
                },
            ],
        },
        {
            question: { en: 'A caller gives you a licence number that really exists in the register. What do you do?', el: 'Κάποιος σας τηλεφωνεί και σας δίνει αριθμό άδειας που υπάρχει πράγματι στο μητρώο. Τι κάνετε;' },
            options: [
                {
                    text: { en: 'Trust the caller, since the number is real', el: 'Τον εμπιστεύεστε, αφού ο αριθμός είναι πραγματικός' },
                    correct: false,
                    why: {
                        en: 'Licence numbers are public, so anyone can read one out. The number proves nothing about the caller.',
                        el: 'Οι αριθμοί άδειας είναι δημόσιοι, οπότε μπορεί να τους διαβάσει ο καθένας. Ο αριθμός δεν αποδεικνύει τίποτα για αυτόν που καλεί.',
                    },
                },
                {
                    text: { en: 'Hang up and contact the firm with the details in the register', el: 'Κλείνετε και επικοινωνείτε με την εταιρεία από τα στοιχεία του μητρώου' },
                    correct: true,
                    why: {
                        en: 'Right. This way you reach the real firm and can ask whether the call came from them.',
                        el: 'Σωστά. Έτσι βρίσκετε την πραγματική εταιρεία και μπορείτε να ρωτήσετε αν το τηλεφώνημα ήταν δικό της.',
                    },
                },
                {
                    text: { en: 'Ask the caller to email the licence', el: 'Του ζητάτε να σας στείλει την άδεια με email' },
                    correct: false,
                    why: {
                        en: 'A document is easy to fake. Go to the register yourself instead of relying on what you are sent.',
                        el: 'Ένα έγγραφο πλαστογραφείται εύκολα. Πηγαίνετε εσείς στο μητρώο και μη βασίζεστε σε ό,τι σας στέλνουν.',
                    },
                },
            ],
        },
    ],
    takeaway: {
        en: 'Check the licence yourself, know which scheme covers the firm, count the currency cost, and ask an accountant about tax.',
        el: 'Ελέγξτε μόνοι σας την άδεια, μάθετε ποιο σύστημα καλύπτει την εταιρεία, υπολογίστε το κόστος νομίσματος και ρωτήστε λογιστή για τους φόρους.',
    },
    sources: [
        { label: 'ESMA: Is the firm regulated? (links to every national regulator)', url: 'https://www.esma.europa.eu/investor-corner/is-the-firm-regulated' },
        { label: 'Synegyitiko: Compensation (in Greek)', url: 'https://www.syneggiitiko.gr/apozimioseis/' },
        { label: 'European Commission: Investor compensation schemes', url: 'https://finance.ec.europa.eu/financial-markets/financial-markets-policy/securities-markets/investor-compensation-schemes_en' },
        { label: 'European Commission: Key information documents', url: 'https://finance.ec.europa.eu/consumer-finance-and-payments/retail-financial-services/key-information-documents-packaged-retail-and-insurance-based-investment-products-priips_en' },
    ],
};

export default lesson;
