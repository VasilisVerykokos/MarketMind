import type { Lesson } from '../types.ts';

const lesson: Lesson = {
    id: 'diversification',
    unit: 'before',
    minutes: 4,
    title: { en: "Don't put it all in one place", el: 'Μην τα βάζετε όλα σε ένα μέρος' },
    summary: {
        en: 'You will be able to spot when too much of your money depends on one thing.',
        el: 'Θα μπορείτε να εντοπίσετε πότε πολλά χρήματά σας εξαρτώνται από ένα μόνο πράγμα.',
    },
    steps: [
        {
            heading: { en: 'One stall or many', el: 'Ένας πάγκος ή πολλοί' },
            body: {
                en: 'A shop that sells only umbrellas has a terrible summer. A shop that sells umbrellas and sun hats has a calmer year, because the weather that hurts one helps the other.\n\nSpreading your money works in a similar way. It is called [[diversification|diversification]]: owning different things, so that one bad result does not decide everything.',
                el: 'Ένα μαγαζί που πουλάει μόνο ομπρέλες περνάει άσχημο καλοκαίρι. Ένα μαγαζί με ομπρέλες και ψάθινα καπέλα έχει πιο ήρεμη χρονιά, γιατί ο καιρός που βλάπτει το ένα βοηθά το άλλο.\n\nΚάπως έτσι λειτουργεί και ο επιμερισμός των χρημάτων σας. Λέγεται [[diversification|διαφοροποίηση]] ή διασπορά: έχετε διαφορετικά πράγματα, ώστε ένα κακό αποτέλεσμα να μην κρίνει τα πάντα.',
            },
        },
        {
            heading: { en: 'Try it: one company fails', el: 'Δοκιμάστε: μία εταιρεία αποτυγχάνει' },
            body: {
                en: 'Below you have a made-up €1,000. Spread it equally over 1, 5 or 20 companies. Then let one of them lose everything and see what is left, if the others stay where they were.\n\nWith one company you lose it all. With five you lose €200. With twenty you lose €50. The bad event is the same each time. Only your share of it changes.',
                el: 'Παρακάτω έχετε 1.000 €, σε ένα επινοημένο παράδειγμα. Μοιράστε τα εξίσου σε 1, 5 ή 20 εταιρείες. Μετά αφήστε μία να χάσει όλη την αξία της και δείτε τι μένει, αν οι άλλες μείνουν όπως ήταν.\n\nΜε μία εταιρεία τα χάνετε όλα. Με πέντε χάνετε 200 €. Με είκοσι χάνετε 50 €. Το κακό γεγονός είναι ίδιο κάθε φορά. Αλλάζει μόνο πόσο σας αγγίζει.',
            },
            visual: 'spread',
        },
        {
            heading: { en: 'Winners are few and hard to pick', el: 'Οι νικητές είναι λίγοι και δύσκολα τους βρίσκετε' },
            body: {
                en: 'A 2018 study by Hendrik Bessembinder looked at US shares since 1926. Most single stocks did worse over their lifetime than very safe one-month government loans. The best 4% of companies explain the whole net gain of the market.\n\nSo picking one stock often means missing the few that carried the rest. Owning many gives you a better chance of holding some of them.',
                el: 'Μια μελέτη του Hendrik Bessembinder (2018) εξέτασε τις μετοχές των ΗΠΑ από το 1926. Οι περισσότερες, στη διάρκεια της ζωής τους, απέδωσαν λιγότερο από πολύ ασφαλείς κρατικούς τίτλους ενός μήνα. Το καλύτερο 4% των εταιρειών εξηγεί όλο το καθαρό κέρδος της αγοράς.\n\nΆρα, επιλέγοντας μία μετοχή, συχνά χάνετε τις λίγες που τράβηξαν τις υπόλοιπες. Με πολλές, έχετε περισσότερες πιθανότητες να κρατάτε κάποιες από αυτές.',
            },
        },
        {
            heading: { en: 'Many names, same risk', el: 'Πολλά ονόματα, ίδιος κίνδυνος' },
            body: {
                en: 'Ten airline stocks are ten names but close to one bet: a jump in fuel prices hits them all. How closely two prices move together is called [[correlation|correlation]]. Real spreading means different industries, different countries and different kinds of investment.\n\nRemember your job too. If you own shares in your employer, one bad year could cost you both your salary and your savings.',
                el: 'Δέκα μετοχές αεροπορικών εταιρειών είναι δέκα ονόματα αλλά σχεδόν ένα στοίχημα: μια άνοδος των καυσίμων τις χτυπά όλες. Το πόσο κοντά κινούνται δύο τιμές λέγεται [[correlation|συσχέτιση]]. Πραγματική διασπορά σημαίνει διαφορετικοί κλάδοι, διαφορετικές χώρες και διαφορετικά είδη επενδύσεων.\n\nΣκεφτείτε και τη δουλειά σας. Αν έχετε μετοχές του εργοδότη σας, μια κακή χρονιά μπορεί να σας στοιχίσει και τον μισθό και τις οικονομίες σας.',
            },
        },
        {
            heading: { en: 'What it cannot do', el: 'Τι δεν μπορεί να κάνει' },
            body: {
                en: 'Spreading your money softens the damage from one company. It does not protect you when the whole market falls, because most shares then fall together.\n\nIt also means you will never have everything in the best stock of the year. That is the price of not having everything in the worst one. For most people who are starting out, that is worth knowing before the first purchase.',
                el: 'Η διασπορά μικραίνει τη ζημιά από μία εταιρεία. Δεν σας προστατεύει όταν πέφτει όλη η αγορά, γιατί τότε οι περισσότερες μετοχές πέφτουν μαζί.\n\nΣημαίνει επίσης ότι δεν θα έχετε ποτέ τα πάντα στην καλύτερη μετοχή της χρονιάς. Αυτό είναι το τίμημα για να μην έχετε τα πάντα στη χειρότερη. Καλό είναι να το ξέρετε πριν από την πρώτη σας αγορά.',
            },
        },
    ],
    checks: [
        {
            question: { en: 'Which set of investments is spread the most?', el: 'Ποιο σύνολο επενδύσεων έχει τη μεγαλύτερη διασπορά;' },
            options: [
                {
                    text: { en: 'Eight different bank stocks from one country', el: 'Οκτώ διαφορετικές τραπεζικές μετοχές από μία χώρα' },
                    correct: false,
                    why: {
                        en: 'Eight names, but the same industry and the same economy. One banking crisis would hit all eight.',
                        el: 'Οκτώ ονόματα, αλλά ίδιος κλάδος και ίδια οικονομία. Μια τραπεζική κρίση θα τις χτυπούσε και τις οκτώ.',
                    },
                },
                {
                    text: { en: 'A fund with hundreds of companies from many countries and industries', el: 'Ένα αμοιβαίο κεφάλαιο με εκατοντάδες εταιρείες από πολλές χώρες και κλάδους' },
                    correct: true,
                    why: {
                        en: 'Right. Each company is a small part, and they do not all depend on the same thing. It can still fall when markets fall.',
                        el: 'Σωστά. Κάθε εταιρεία είναι μικρό μέρος και δεν εξαρτώνται όλες από το ίδιο πράγμα. Μπορεί όμως να πέσει όταν πέφτουν οι αγορές.',
                    },
                },
                {
                    text: { en: 'One very large and famous company', el: 'Μία πολύ μεγάλη και διάσημη εταιρεία' },
                    correct: false,
                    why: {
                        en: 'Size and fame do not spread anything. Everything still depends on one company.',
                        el: 'Το μέγεθος και η φήμη δεν μοιράζουν τίποτα. Όλα εξαρτώνται ακόμη από μία εταιρεία.',
                    },
                },
            ],
        },
    ],
    takeaway: {
        en: 'Spread money over things that do not all fail for the same reason, and one bad surprise stays small.',
        el: 'Μοιράστε τα χρήματα σε πράγματα που δεν αποτυγχάνουν όλα για τον ίδιο λόγο, και μια κακή έκπληξη θα μείνει μικρή.',
    },
    tryIt: { label: { en: 'Compare how two stocks moved', el: 'Συγκρίνετε πώς κινήθηκαν δύο μετοχές' }, tab: 'advanced' },
    sources: [
        { label: 'SEC, Investor.gov: Diversify your investments', url: 'https://www.investor.gov/introduction-investing/investing-basics/save-and-invest/diversify-your-investments' },
        { label: 'FINRA: Concentration risk', url: 'https://www.finra.org/investors/insights/concentration-risk' },
        { label: 'Bessembinder (2018), Do stocks outperform Treasury bills?', url: 'https://econpapers.repec.org/RePEc:eee:jfinec:v:129:y:2018:i:3:p:440-457' },
    ],
};

export default lesson;
