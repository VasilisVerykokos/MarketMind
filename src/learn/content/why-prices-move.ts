import type { Lesson } from '../types.ts';

const lesson: Lesson = {
    id: 'why-prices-move',
    unit: 'market',
    minutes: 4,
    title: { en: 'Why do prices move?', el: 'Γιατί κινούνται οι τιμές;' },
    summary: {
        en: 'You will be able to explain why a share price changes from one minute to the next.',
        el: 'Θα μπορείτε να εξηγήσετε γιατί η τιμή μιας μετοχής αλλάζει από λεπτό σε λεπτό.',
    },
    steps: [
        {
            heading: { en: 'A price is an agreement', el: 'Η τιμή είναι μια συμφωνία' },
            body: {
                en: 'Think of selling a used bicycle. You hope for €120, a buyer offers €100, and you shake hands at €110. For that moment, €110 is the price.\n\nA share price works the same way. It is simply the last amount at which one person agreed to sell and another agreed to buy. The next handshake may be a little higher or lower.',
                el: 'Σκεφτείτε ότι πουλάτε ένα μεταχειρισμένο ποδήλατο. Θέλετε 120 €, ο αγοραστής προσφέρει 100 € και δίνετε τα χέρια στα 110 €. Εκείνη τη στιγμή, η τιμή είναι 110 €.\n\nΤο ίδιο ισχύει για τη μετοχή. Η τιμή της είναι απλώς το τελευταίο ποσό στο οποίο κάποιος δέχτηκε να πουλήσει και κάποιος άλλος να αγοράσει. Η επόμενη συμφωνία μπορεί να γίνει λίγο πιο πάνω ή πιο κάτω.',
            },
        },
        {
            heading: { en: 'Try it: push the price', el: 'Δοκιμάστε: σπρώξτε την τιμή' },
            body: {
                en: 'Below, some people want to buy a made-up share and others want to sell it. Add buyers, then add sellers, and watch the price.\n\nWhen buyers are in a hurry, they accept higher prices and the price climbs. When sellers are in a hurry, they accept less and it drops. When the two sides are balanced, it hardly moves.',
                el: 'Παρακάτω, κάποιοι θέλουν να αγοράσουν μια επινοημένη μετοχή και κάποιοι να την πουλήσουν. Προσθέστε αγοραστές, μετά πωλητές, και παρακολουθήστε την τιμή.\n\nΌταν βιάζονται οι αγοραστές, δέχονται υψηλότερες τιμές και η τιμή ανεβαίνει. Όταν βιάζονται οι πωλητές, δέχονται λιγότερα και πέφτει. Όταν οι δύο πλευρές ισορροπούν, σχεδόν δεν κινείται.',
            },
            visual: 'orderBalance',
        },
        {
            heading: { en: 'What changes their minds', el: 'Τι τους αλλάζει γνώμη' },
            body: {
                en: 'People buy and sell on what they expect. A faulty product, a new boss or a strong sales report can change the picture for one company. An election, a war or a change in interest rates can move many companies at once.\n\nSometimes there is no clear reason. One large investor may simply need cash that day.',
                el: 'Οι άνθρωποι αγοράζουν και πουλούν με βάση όσα περιμένουν. Ένα ελαττωματικό προϊόν, μια νέα διοίκηση ή καλές πωλήσεις αλλάζουν την εικόνα μιας εταιρείας. Εκλογές, ένας πόλεμος ή μια αλλαγή στα επιτόκια μπορεί να κινήσουν πολλές εταιρείες μαζί.\n\nΜερικές φορές δεν υπάρχει σαφής λόγος. Ένας μεγάλος επενδυτής μπορεί απλώς να χρειάζεται μετρητά εκείνη την ημέρα.',
            },
        },
        {
            heading: { en: 'Good news, falling price', el: 'Καλά νέα, πτώση της τιμής' },
            body: {
                en: 'Suppose a company reports a 10% rise in profit, and its share price falls. It looks wrong, but the price already held a guess about the future. If most people expected 15%, then 10% is a disappointment.\n\nThis is why news alone does not tell you where a price will go. By the time you read it, others have usually acted on it.',
                el: 'Ας πούμε ότι μια εταιρεία ανακοινώνει άνοδο κερδών 10% και η μετοχή της πέφτει. Φαίνεται παράλογο, όμως η τιμή περιείχε ήδη μια εκτίμηση για το μέλλον. Αν οι περισσότεροι περίμεναν 15%, το 10% απογοητεύει.\n\nΓι’ αυτό μια είδηση δεν σας λέει πού θα πάει η τιμή. Μέχρι να τη διαβάσετε, άλλοι έχουν συνήθως ήδη αντιδράσει.',
            },
        },
    ],
    checks: [
        {
            question: { en: 'A company reports higher profit and its share price drops the same day. What is the likeliest explanation?', el: 'Μια εταιρεία ανακοινώνει μεγαλύτερα κέρδη και η μετοχή της πέφτει την ίδια ημέρα. Ποια είναι η πιο πιθανή εξήγηση;' },
            options: [
                {
                    text: { en: 'Investors had expected even more', el: 'Οι επενδυτές περίμεναν ακόμη περισσότερα' },
                    correct: true,
                    why: {
                        en: 'Right. The price already held their expectations, so a good result can still disappoint.',
                        el: 'Σωστά. Η τιμή περιείχε ήδη τις προσδοκίες τους, οπότε και ένα καλό αποτέλεσμα μπορεί να απογοητεύσει.',
                    },
                },
                {
                    text: { en: 'The price must be a mistake', el: 'Η τιμή πρέπει να είναι λάθος' },
                    correct: false,
                    why: {
                        en: 'It is a real price: buyers and sellers agreed on it. It can still look odd if you only see the headline.',
                        el: 'Είναι πραγματική τιμή: αγοραστές και πωλητές συμφώνησαν σε αυτή. Μπορεί όμως να μοιάζει παράξενη αν δείτε μόνο τον τίτλο της είδησης.',
                    },
                },
                {
                    text: { en: 'The company set a lower price', el: 'Η εταιρεία όρισε χαμηλότερη τιμή' },
                    correct: false,
                    why: {
                        en: 'Companies do not set their daily share price. It comes from the people buying and selling.',
                        el: 'Οι εταιρείες δεν ορίζουν την καθημερινή τιμή της μετοχής τους. Προκύπτει από όσους αγοράζουν και πουλούν.',
                    },
                },
            ],
        },
    ],
    takeaway: {
        en: 'A share price is the latest agreement between buyers and sellers, and it moves when their expectations change.',
        el: 'Η τιμή μιας μετοχής είναι η τελευταία συμφωνία αγοραστών και πωλητών, και κινείται όταν αλλάζουν οι προσδοκίες τους.',
    },
    tryIt: { label: { en: 'See how one price moved over a year', el: 'Δείτε πώς κινήθηκε μια τιμή σε έναν χρόνο' }, tab: 'overview' },
    sources: [
        { label: 'SEC, Investor.gov: Stocks (what affects a price)', url: 'https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks' },
        { label: 'SEC, Investor.gov: What is risk?', url: 'https://www.investor.gov/introduction-investing/investing-basics/what-risk' },
    ],
};

export default lesson;
