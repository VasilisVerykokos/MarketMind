import type { Lesson } from '../types.ts';

const lesson: Lesson = {
    id: 'common-mistakes',
    unit: 'safety',
    minutes: 5,
    title: { en: 'Mistakes most beginners make', el: 'Λάθη που κάνουν οι περισσότεροι αρχάριοι' },
    summary: {
        en: 'You will be able to recognise four costly habits in yourself before they cost you money.',
        el: 'Θα μπορείτε να αναγνωρίσετε τέσσερις ακριβές συνήθειες στον εαυτό σας πριν σας κοστίσουν.',
    },
    steps: [
        {
            heading: { en: 'Changing lanes in traffic', el: 'Αλλάζοντας λωρίδα στην κίνηση' },
            body: {
                en: 'In a traffic jam, the next lane always looks faster. Drivers who keep switching mostly end up tired. Frequent trading feels similar: busy, and rarely helpful.\n\nBarber and Odean (2000) studied 66,465 US households from 1991 to 1996. Those who traded most earned 11.4% a year, while the market returned 17.9%. Costs were a large part of the gap.',
                el: 'Στο μποτιλιάρισμα, η διπλανή λωρίδα φαίνεται πάντα πιο γρήγορη. Όσοι αλλάζουν συνεχώς, συνήθως απλώς κουράζονται. Κάπως έτσι είναι και οι συχνές συναλλαγές: πολλή κίνηση, σπάνια όφελος.\n\nΟι Barber και Odean (2000) μελέτησαν 66.465 νοικοκυριά στις ΗΠΑ από το 1991 έως το 1996. Όσα έκαναν τις περισσότερες συναλλαγές κέρδισαν 11,4% τον χρόνο, ενώ η αγορά απέδωσε 17,9%. Τα κόστη εξηγούν μεγάλο μέρος της διαφοράς.',
            },
        },
        {
            heading: { en: 'Try it: the price of being busy', el: 'Δοκιμάστε: πόσο κοστίζει η πολλή κίνηση' },
            body: {
                en: 'Below, two people start with the same made-up amount and hold the same share. One leaves it alone. The other buys and sells several times a year.\n\nChange the number of trades and the cost of each one. Watch how much goes to costs, even though both saw exactly the same prices. The busy one has to do better just to end up level.',
                el: 'Παρακάτω, δύο άνθρωποι ξεκινούν με το ίδιο επινοημένο ποσό και την ίδια μετοχή. Ο ένας την αφήνει ήσυχη. Ο άλλος αγοράζει και πουλάει πολλές φορές τον χρόνο.\n\nΑλλάξτε τον αριθμό των συναλλαγών και το κόστος της καθεμιάς. Δείτε πόσα πηγαίνουν σε κόστη, αν και οι δύο είδαν ακριβώς τις ίδιες τιμές. Ο δεύτερος πρέπει να τα πάει καλύτερα μόνο και μόνο για να έρθει ίσα.',
            },
            visual: 'mistakeCost',
        },
        {
            heading: { en: 'Selling the good, keeping the bad', el: 'Πουλάτε τα καλά, κρατάτε τα κακά' },
            body: {
                en: 'Selling at a loss hurts, so people wait to "get back to even". A small gain feels good, so they take it quickly. Odean (1998) found this pattern in 10,000 accounts at a US broker.\n\nThe share does not know what you paid. A better question is: "if I did not own this today, would I buy it at this price?" If the answer is no, the old price is not a reason to stay.',
                el: 'Η πώληση με ζημιά πονάει, οπότε πολλοί περιμένουν «να έρθουν στα λεφτά τους». Ένα μικρό κέρδος ευχαριστεί, οπότε το παίρνουν γρήγορα. Ο Odean (1998) βρήκε αυτή τη συμπεριφορά σε 10.000 λογαριασμούς μιας χρηματιστηριακής στις ΗΠΑ.\n\nΗ μετοχή δεν ξέρει πόσο την αγοράσατε. Μια καλύτερη ερώτηση είναι: «αν δεν την είχα σήμερα, θα την αγόραζα σε αυτή την τιμή;». Αν όχι, η παλιά τιμή δεν είναι λόγος να μείνετε.',
            },
        },
        {
            heading: { en: 'Following the crowd', el: 'Ακολουθώντας το πλήθος' },
            body: {
                en: 'When everyone talks about a share, its price has usually already moved. The fear of missing out pushes people to buy late, and the fear of losing pushes them to sell after a fall.\n\nA simple habit helps. Before you buy, write down why, how much, and what would change your mind. Then wait one night. A sound reason will still be there in the morning.',
                el: 'Όταν όλοι μιλούν για μια μετοχή, η τιμή της συνήθως έχει ήδη κινηθεί. Ο φόβος ότι χάνουν μια ευκαιρία σπρώχνει πολλούς να αγοράσουν αργά. Ο φόβος της ζημιάς τούς σπρώχνει να πουλήσουν μετά την πτώση.\n\nΜια απλή συνήθεια βοηθά. Πριν αγοράσετε, γράψτε γιατί, πόσο και τι θα σας έκανε να αλλάξετε γνώμη. Μετά περιμένετε ένα βράδυ. Ένας καλός λόγος θα είναι εκεί και το πρωί.',
            },
        },
        {
            heading: { en: 'Borrowing to bet bigger', el: 'Δανεικά για μεγαλύτερο στοίχημα' },
            body: {
                en: '[[leverage|Leverage]] means controlling more than you paid for, usually with borrowed money. With €1,000 controlling €5,000, a fall of 10% costs you €500, half of your money.\n\nMany apps offer it through [[cfd|CFDs]]. In 2018 the EU regulator ESMA reported that 74% to 89% of small investors’ CFD accounts typically lose money. If a product page mentions leverage or CFDs, stop and read the risk warning first.',
                el: '[[leverage|Μόχλευση]] σημαίνει ότι ελέγχετε ποσό μεγαλύτερο από όσο πληρώσατε, συνήθως με δανεικά. Αν με 1.000 € ελέγχετε 5.000 €, μια πτώση 10% σας κοστίζει 500 €, τα μισά σας χρήματα.\n\nΠολλές εφαρμογές την προσφέρουν μέσω [[cfd|CFD]]. Το 2018 η ευρωπαϊκή αρχή ESMA ανέφερε ότι συνήθως χάνει χρήματα το 74% έως 89% των λογαριασμών CFD μικρών επενδυτών. Αν μια σελίδα αναφέρει μόχλευση ή CFD, σταματήστε και διαβάστε πρώτα την προειδοποίηση κινδύνου.',
            },
        },
    ],
    checks: [
        {
            question: { en: 'You bought at €50. The share is at €35 and the reason you bought it no longer holds. Which thought is the trap?', el: 'Αγοράσατε στα 50 €. Η μετοχή είναι στα 35 € και ο λόγος που την αγοράσατε δεν ισχύει πια. Ποια σκέψη είναι η παγίδα;' },
            options: [
                {
                    text: { en: '"I will wait until it is back at €50"', el: '«Θα περιμένω να ξαναπάει στα 50 €»' },
                    correct: true,
                    why: {
                        en: 'Right, this is the trap. €50 matters only to you. The market does not owe you that price.',
                        el: 'Σωστά, αυτή είναι η παγίδα. Τα 50 € έχουν σημασία μόνο για εσάς. Η αγορά δεν σας χρωστά αυτή την τιμή.',
                    },
                },
                {
                    text: { en: '"Would I buy it today at €35?"', el: '«Θα την αγόραζα σήμερα στα 35 €;»' },
                    correct: false,
                    why: {
                        en: 'This is a useful question. It looks at the share as it is now and leaves out what you paid.',
                        el: 'Αυτή είναι χρήσιμη ερώτηση. Βλέπει τη μετοχή όπως είναι τώρα και αφήνει έξω το πόσο την πληρώσατε.',
                    },
                },
                {
                    text: { en: '"What has changed since I bought it?"', el: '«Τι άλλαξε από τότε που την αγόρασα;»' },
                    correct: false,
                    why: {
                        en: 'This is a good habit too. It sends you back to your reasons and away from the old price.',
                        el: 'Και αυτή είναι καλή συνήθεια. Σας γυρίζει στους λόγους σας και σας απομακρύνει από την παλιά τιμή.',
                    },
                },
            ],
        },
        {
            question: { en: 'With €1,000 you control €10,000 of a share. The price falls 5%. How much of your own money is gone?', el: 'Με 1.000 € ελέγχετε 10.000 € μιας μετοχής. Η τιμή πέφτει 5%. Πόσα από τα δικά σας χρήματα χάθηκαν;' },
            options: [
                {
                    text: { en: '€50, which is 5%', el: '50 €, δηλαδή το 5%' },
                    correct: false,
                    why: {
                        en: 'That would be right if you had only bought €1,000 of shares. The fall applies to all €10,000.',
                        el: 'Αυτό θα ίσχυε αν είχατε αγοράσει μετοχές μόνο για 1.000 €. Η πτώση υπολογίζεται και στα 10.000 €.',
                    },
                },
                {
                    text: { en: 'Nothing until you sell', el: 'Τίποτα, μέχρι να πουλήσετε' },
                    correct: false,
                    why: {
                        en: 'The loss counts at once. With borrowed money, the firm may even close your position for you.',
                        el: 'Η ζημιά μετράει αμέσως. Με δανεικά, η εταιρεία μπορεί ακόμη και να κλείσει τη θέση σας.',
                    },
                },
                {
                    text: { en: '€500, which is half', el: '500 €, δηλαδή τα μισά' },
                    correct: true,
                    why: {
                        en: 'Right. 5% of €10,000 is €500. A small move in the price became a large one for you.',
                        el: 'Σωστά. Το 5% των 10.000 € είναι 500 €. Μια μικρή κίνηση της τιμής έγινε μεγάλη για εσάς.',
                    },
                },
            ],
        },
    ],
    takeaway: {
        en: 'Trade rarely, forget the price you paid, write down your reasons, and stay away from borrowed money.',
        el: 'Κάντε λίγες συναλλαγές, ξεχάστε την τιμή που πληρώσατε, γράψτε τους λόγους σας και μείνετε μακριά από τα δανεικά.',
    },
    tryIt: { label: { en: 'Practise on past prices, without real money', el: 'Εξασκηθείτε σε παλιές τιμές, χωρίς πραγματικά χρήματα' }, tab: 'advanced' },
    sources: [
        { label: 'Barber and Odean (2000), Trading is hazardous to your wealth', url: 'https://econpapers.repec.org/RePEc:bla:jfinan:v:55:y:2000:i:2:p:773-806' },
        { label: 'Odean (1998), Are investors reluctant to realize their losses?', url: 'https://faculty.haas.berkeley.edu/odean/papers/disposition/disposition.html' },
        { label: 'ESMA (2018): CFD limits for small investors', url: 'https://www.esma.europa.eu/press-news/esma-news/esma-agrees-prohibit-binary-options-and-restrict-cfds-protect-retail-investors' },
    ],
};

export default lesson;
