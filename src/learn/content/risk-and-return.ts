import type { Lesson } from '../types.ts';

const lesson: Lesson = {
    id: 'risk-and-return',
    unit: 'before',
    minutes: 4,
    title: { en: 'Risk and return', el: 'Κίνδυνος και απόδοση' },
    summary: {
        en: 'You will be able to judge how rough a ride you could sit through before you start.',
        el: 'Θα μπορείτε να κρίνετε πόσες αναταράξεις αντέχετε, πριν ξεκινήσετε.',
    },
    steps: [
        {
            heading: { en: 'Two sides of one coin', el: 'Δύο όψεις του ίδιου νομίσματος' },
            body: {
                en: 'A savings account is like a flat road: slow, with few surprises. Shares are more like a mountain road. You may get further, and you may also slide back.\n\nYour [[return|return]] is what you gain or lose compared with what you put in. [[risk|Risk]] is how uncertain that result is, including the chance of losing money. A chance of higher return comes with more risk. Nobody can offer you only one of the two.',
                el: 'Ο λογαριασμός ταμιευτηρίου μοιάζει με επίπεδο δρόμο: αργός, με λίγες εκπλήξεις. Οι μετοχές μοιάζουν με ορεινό δρόμο. Μπορεί να φτάσετε πιο μακριά, μπορεί και να γλιστρήσετε πίσω.\n\n[[return|Απόδοση]] είναι όσα κερδίζετε ή χάνετε σε σχέση με όσα βάλατε. [[risk|Κίνδυνος]] είναι το πόσο αβέβαιο είναι αυτό το αποτέλεσμα, μαζί με το ενδεχόμενο ζημιάς. Η πιθανότητα για μεγαλύτερη απόδοση φέρνει μεγαλύτερο κίνδυνο. Κανείς δεν μπορεί να σας δώσει μόνο το ένα.',
            },
        },
        {
            heading: { en: 'Try it: same end, different ride', el: 'Δοκιμάστε: ίδιο τέλος, άλλη διαδρομή' },
            body: {
                en: 'Below are two made-up investments that start and finish at the same value. One moves gently, the other swings. Step through the months and ask yourself at each point: would I have stayed?\n\nThe size of those swings is called [[volatility|volatility]]. The final number hides it. Your nerves will not.',
                el: 'Παρακάτω είναι δύο επινοημένες επενδύσεις που ξεκινούν και τελειώνουν στην ίδια αξία. Η μία κινείται ήρεμα, η άλλη με μεγάλα σκαμπανεβάσματα. Προχωρήστε μήνα μήνα και ρωτήστε τον εαυτό σας κάθε φορά: θα είχα μείνει;\n\nΤο μέγεθος αυτών των σκαμπανεβασμάτων λέγεται [[volatility|μεταβλητότητα]]. Ο τελικός αριθμός την κρύβει. Τα νεύρα σας δεν θα την ξεχάσουν.',
            },
            visual: 'bumpyRide',
        },
        {
            heading: { en: 'Falls are normal, and can be deep', el: 'Οι πτώσεις είναι συνηθισμένες και μπορεί να είναι βαθιές' },
            body: {
                en: 'A guide from the US regulator, the SEC (read in 2026), says large US companies as a group have lost money in about one year out of three.\n\nSome falls are far worse. The S&P 500 index fell 57% from October 2007 to March 2009, according to the US Federal Reserve’s history site. A fall from a high point to the next low is called a [[drawdown|drawdown]].',
                el: 'Οδηγός της αμερικανικής εποπτικής αρχής SEC (όπως ήταν το 2026) αναφέρει ότι οι μεγάλες εταιρείες των ΗΠΑ, ως ομάδα, έχασαν αξία περίπου μία στις τρεις χρονιές.\n\nΚάποιες πτώσεις είναι πολύ χειρότερες. Ο δείκτης S&P 500 έπεσε 57% από τον Οκτώβριο του 2007 έως τον Μάρτιο του 2009, σύμφωνα με την ιστορική σελίδα της αμερικανικής κεντρικής τράπεζας. Η πτώση από ένα υψηλό σημείο έως το επόμενο χαμηλό λέγεται [[drawdown|πτώση από την κορυφή]].',
            },
        },
        {
            heading: { en: 'Climbing back takes more', el: 'Η επιστροφή θέλει περισσότερα' },
            body: {
                en: 'Say €100 falls by 50%. You have €50. If it then rises by 50%, you have €75, not €100. To get back you need a rise of 100%.\n\nThat is plain arithmetic, and it is why deep losses matter so much. Before you invest, picture your own amount cut in half. If the thought would make you sell in a panic, choose a smaller amount.',
                el: 'Ας πούμε ότι 100 € πέφτουν 50%. Έχετε 50 €. Αν μετά ανέβουν 50%, έχετε 75 €, όχι 100 €. Για να επιστρέψετε χρειάζεται άνοδος 100%.\n\nΕίναι απλή αριθμητική και δείχνει γιατί οι μεγάλες ζημιές βαραίνουν τόσο. Πριν επενδύσετε, φανταστείτε το δικό σας ποσό μισό. Αν αυτό θα σας έκανε να πουλήσετε πανικόβλητοι, διαλέξτε μικρότερο ποσό.',
            },
        },
    ],
    checks: [
        {
            question: { en: '€200 falls by 20% and then rises by 20%. What do you have?', el: 'Τα 200 € πέφτουν 20% και μετά ανεβαίνουν 20%. Πόσα έχετε;' },
            options: [
                {
                    text: { en: '€192', el: '192 €' },
                    correct: true,
                    why: {
                        en: 'Right. €200 falls to €160, and 20% of €160 is only €32.',
                        el: 'Σωστά. Τα 200 € γίνονται 160 €, και το 20% των 160 € είναι μόνο 32 €.',
                    },
                },
                {
                    text: { en: '€200', el: '200 €' },
                    correct: false,
                    why: {
                        en: 'It feels like the two should cancel out, but the rise is counted on the smaller amount.',
                        el: 'Μοιάζει να αλληλοαναιρούνται, αλλά η άνοδος υπολογίζεται στο μικρότερο ποσό.',
                    },
                },
                {
                    text: { en: '€208', el: '208 €' },
                    correct: false,
                    why: {
                        en: 'A fall followed by an equal rise in percent always leaves you a little below where you started.',
                        el: 'Μια πτώση και μια ίση ποσοστιαία άνοδος σας αφήνουν πάντα λίγο πιο κάτω από εκεί που ξεκινήσατε.',
                    },
                },
            ],
        },
        {
            question: { en: 'Someone offers a high return with no risk. What does this lesson tell you?', el: 'Κάποιος σας προσφέρει υψηλή απόδοση χωρίς κίνδυνο. Τι σας λέει αυτό το μάθημα;' },
            options: [
                {
                    text: { en: 'It must be a new kind of investment', el: 'Θα είναι ένα νέο είδος επένδυσης' },
                    correct: false,
                    why: {
                        en: 'New or old, the link between risk and return stays. "New" is often used to stop you asking.',
                        el: 'Νέα ή παλιά, η σχέση κινδύνου και απόδοσης παραμένει. Το «νέο» συχνά το λένε για να μη ρωτήσετε.',
                    },
                },
                {
                    text: { en: 'It is fine if a friend has tried it', el: 'Είναι εντάξει, αν το έχει δοκιμάσει ένας φίλος' },
                    correct: false,
                    why: {
                        en: 'A friend’s good result so far does not remove the risk. Your friend may not see it either.',
                        el: 'Το καλό αποτέλεσμα ενός φίλου μέχρι τώρα δεν αφαιρεί τον κίνδυνο. Ίσως δεν τον βλέπει ούτε εκείνος.',
                    },
                },
                {
                    text: { en: 'The risk is there, but you have not been told about it', el: 'Ο κίνδυνος υπάρχει, απλώς δεν σας τον είπαν' },
                    correct: true,
                    why: {
                        en: 'Right. High return and no risk do not come together. This is a classic warning sign.',
                        el: 'Σωστά. Υψηλή απόδοση και μηδενικός κίνδυνος δεν πάνε μαζί. Είναι κλασικό προειδοποιητικό σημάδι.',
                    },
                },
            ],
        },
    ],
    takeaway: {
        en: 'The chance of a higher return always comes with bigger swings, so choose an amount you could watch fall.',
        el: 'Η πιθανότητα για μεγαλύτερη απόδοση έρχεται πάντα με μεγαλύτερα σκαμπανεβάσματα, γι’ αυτό διαλέξτε ποσό που αντέχετε να δείτε να πέφτει.',
    },
    tryIt: { label: { en: 'See a stock’s volatility and largest fall', el: 'Δείτε τη μεταβλητότητα και τη μέγιστη πτώση μιας μετοχής' }, tab: 'advanced' },
    sources: [
        { label: 'SEC, Investor.gov: What is risk?', url: 'https://www.investor.gov/introduction-investing/investing-basics/what-risk' },
        { label: 'SEC, Investor.gov: Beginners’ guide to asset allocation', url: 'https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset' },
        { label: 'Federal Reserve History: The Great Recession', url: 'https://www.federalreservehistory.org/essays/great-recession-of-200709' },
    ],
};

export default lesson;
