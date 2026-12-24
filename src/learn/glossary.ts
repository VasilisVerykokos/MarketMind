import type { GlossaryEntry } from './types.ts';

/** Every finance word a lesson marks or the app shows. Texts stay within 30 words (scripts/check-learn.ts). */
export const GLOSSARY: GlossaryEntry[] = [
    // Companies and the market
    {
        id: 'stock', lesson: 'what-is-a-stock',
        term: { en: 'Stock (share)', el: 'Μετοχή' },
        short: { en: 'A small part of a company that you can own, buy and sell.', el: 'Ένα μικρό μέρος μιας εταιρείας που μπορείτε να έχετε, να αγοράσετε και να πουλήσετε.' },
    },
    {
        id: 'shareholder', lesson: 'what-is-a-stock',
        term: { en: 'Shareholder', el: 'Μέτοχος' },
        short: { en: 'A person or firm that owns at least one share of a company.', el: 'Όποιος έχει τουλάχιστον μία μετοχή μιας εταιρείας.' },
    },
    {
        id: 'profit', lesson: 'what-is-a-stock',
        term: { en: 'Profit (earnings)', el: 'Κέρδος' },
        short: { en: 'What a company has left from its sales after paying all its costs.', el: 'Ό,τι μένει σε μια εταιρεία από τις πωλήσεις της αφού πληρώσει όλα τα έξοδα.' },
    },
    {
        id: 'dividend', lesson: 'how-you-earn',
        term: { en: 'Dividend', el: 'Μέρισμα' },
        short: { en: 'Money a company may pay to its owners out of its profit. It can be cut or stopped.', el: 'Χρήματα που μπορεί να δώσει μια εταιρεία στους ιδιοκτήτες της από τα κέρδη της. Μπορεί να μειωθεί ή να σταματήσει.' },
    },
    {
        id: 'ex-dividend-date', lesson: 'how-you-earn',
        term: { en: 'Ex-dividend date', el: 'Ημερομηνία αποκοπής μερίσματος' },
        short: { en: 'You must buy a share before this day to receive its next dividend.', el: 'Για να πάρετε το επόμενο μέρισμα, πρέπει να έχετε αγοράσει τη μετοχή πριν από αυτή την ημέρα.' },
    },
    {
        id: 'bond',
        term: { en: 'Bond', el: 'Ομόλογο' },
        short: { en: 'A loan you give to a company or a state, which promises to pay it back with interest.', el: 'Ένα δάνειο που δίνετε σε εταιρεία ή κράτος, με υπόσχεση να σας το επιστρέψει με τόκο.' },
    },
    {
        id: 'exchange', lesson: 'exchanges-and-brokers',
        term: { en: 'Stock exchange', el: 'Χρηματιστήριο' },
        short: { en: 'An organised market with rules, where shares are bought and sold.', el: 'Μια οργανωμένη αγορά με κανόνες, όπου αγοράζονται και πωλούνται μετοχές.' },
    },
    {
        id: 'broker', lesson: 'exchanges-and-brokers',
        term: { en: 'Broker', el: 'Χρηματιστηριακή εταιρεία (broker)' },
        short: { en: 'A licensed firm that carries out your purchases and sales and keeps a record of what you own.', el: 'Αδειοδοτημένη εταιρεία που εκτελεί τις αγορές και τις πωλήσεις σας και κρατά αρχείο με όσα έχετε.' },
    },
    {
        id: 'settlement', lesson: 'exchanges-and-brokers',
        term: { en: 'Settlement', el: 'Διακανονισμός' },
        short: { en: 'The moment after a trade when the money and the shares actually change hands, often one or two working days later.', el: 'Η στιγμή μετά τη συναλλαγή που χρήματα και μετοχές αλλάζουν πραγματικά χέρια, συχνά μία ή δύο εργάσιμες ημέρες αργότερα.' },
    },
    {
        id: 'index', lesson: 'indexes-and-funds',
        term: { en: 'Stock index', el: 'Χρηματιστηριακός δείκτης' },
        short: { en: 'One number that follows the prices of a chosen group of companies.', el: 'Ένας αριθμός που παρακολουθεί τις τιμές μιας επιλεγμένης ομάδας εταιρειών.' },
    },
    {
        id: 'fund', lesson: 'indexes-and-funds',
        term: { en: 'Fund', el: 'Αμοιβαίο κεφάλαιο' },
        short: { en: 'Money from many people, put together to buy a long list of investments. Each person owns a part.', el: 'Χρήματα πολλών ανθρώπων που μαζί αγοράζουν μια μεγάλη λίστα επενδύσεων. Στον καθένα ανήκει ένα μέρος.' },
    },
    {
        id: 'index-fund', lesson: 'indexes-and-funds',
        term: { en: 'Index fund', el: 'Αμοιβαίο κεφάλαιο δείκτη' },
        short: { en: 'A fund that copies a stock index instead of choosing its own shares.', el: 'Αμοιβαίο κεφάλαιο που αντιγράφει έναν χρηματιστηριακό δείκτη, αντί να επιλέγει δικές του μετοχές.' },
    },
    {
        id: 'etf', lesson: 'indexes-and-funds',
        term: { en: 'ETF', el: 'ETF (διαπραγματεύσιμο αμοιβαίο κεφάλαιο)' },
        short: { en: 'A fund you can buy and sell during the day on an exchange, like a single share.', el: 'Κεφάλαιο που αγοράζετε και πουλάτε στο χρηματιστήριο μέσα στην ημέρα, όπως μια μετοχή.' },
    },

    // Before you invest
    {
        id: 'time-horizon', lesson: 'goals-and-time',
        term: { en: 'Time horizon', el: 'Χρονικός ορίζοντας' },
        short: { en: 'How long it will be before you need the money.', el: 'Πόσος χρόνος θα περάσει μέχρι να χρειαστείτε τα χρήματα.' },
    },
    {
        id: 'emergency-fund', lesson: 'goals-and-time',
        term: { en: 'Emergency fund', el: 'Απόθεμα έκτακτης ανάγκης' },
        short: { en: 'Savings kept safe and easy to reach, for surprises such as a repair or a lost job.', el: 'Χρήματα σε ασφαλές μέρος, εύκολα διαθέσιμα, για απρόοπτα όπως μια επισκευή ή μια απόλυση.' },
    },
    {
        id: 'return', lesson: 'risk-and-return',
        term: { en: 'Return', el: 'Απόδοση' },
        short: { en: 'What you gained or lost compared with what you put in, usually in percent.', el: 'Όσα κερδίσατε ή χάσατε σε σχέση με όσα βάλατε, συνήθως σε ποσοστό.' },
    },
    {
        id: 'risk', lesson: 'risk-and-return',
        term: { en: 'Risk', el: 'Κίνδυνος' },
        short: { en: 'How uncertain a result is, including the chance of losing some or all of your money.', el: 'Πόσο αβέβαιο είναι ένα αποτέλεσμα, μαζί με το ενδεχόμενο να χάσετε μέρος ή όλα τα χρήματά σας.' },
    },
    {
        id: 'volatility', lesson: 'risk-and-return',
        term: { en: 'Volatility', el: 'Μεταβλητότητα' },
        short: { en: 'How much a price swings up and down. Bigger swings mean higher volatility. "Annualized" means scaled to one year.', el: 'Πόσο έντονα ανεβοκατεβαίνει μια τιμή. «Ετησιοποιημένη» σημαίνει ότι έχει αναχθεί σε έναν χρόνο.' },
    },
    {
        id: 'drawdown', lesson: 'risk-and-return',
        term: { en: 'Drawdown', el: 'Πτώση από την κορυφή (drawdown)' },
        short: { en: 'How far a price fell from a high point to the next low. "Max drawdown" is the deepest such fall.', el: 'Πόσο έπεσε μια τιμή από ένα υψηλό σημείο ως το επόμενο χαμηλό. «Μέγιστη πτώση» είναι η πιο βαθιά.' },
    },
    {
        id: 'diversification', lesson: 'diversification',
        term: { en: 'Diversification', el: 'Διαφοροποίηση (διασπορά)' },
        short: { en: 'Spreading money over different investments, so that one bad result does not decide everything.', el: 'Το μοίρασμα των χρημάτων σε διαφορετικές επενδύσεις, ώστε ένα κακό αποτέλεσμα να μην κρίνει τα πάντα.' },
    },
    {
        id: 'correlation', lesson: 'diversification',
        term: { en: 'Correlation', el: 'Συσχέτιση' },
        short: { en: 'How closely two prices move together: 1 means always the same way, 0 no link, −1 always opposite ways.', el: 'Πόσο μαζί κινούνται δύο τιμές: 1 σημαίνει πάντα προς την ίδια πλευρά, 0 καμία σχέση, −1 πάντα αντίθετα.' },
    },
    {
        id: 'fee', lesson: 'fees-and-costs',
        term: { en: 'Fee', el: 'Χρέωση (προμήθεια)' },
        short: { en: 'What you pay a firm to buy, sell, hold or manage an investment, once or every year.', el: 'Όσα πληρώνετε σε μια εταιρεία για αγορά, πώληση, φύλαξη ή διαχείριση, μία φορά ή κάθε χρόνο.' },
    },

    // Buying and selling
    {
        id: 'ticker', lesson: 'reading-a-quote',
        term: { en: 'Ticker (symbol)', el: 'Σύμβολο μετοχής (ticker)' },
        short: { en: 'The short code of a share on an exchange, for example AAPL for Apple.', el: 'Ο σύντομος κωδικός μιας μετοχής στο χρηματιστήριο, για παράδειγμα AAPL για την Apple.' },
    },
    {
        id: 'open', lesson: 'reading-a-quote',
        term: { en: 'Open', el: 'Άνοιγμα' },
        short: { en: 'The first price of a share on a trading day.', el: 'Η πρώτη τιμή μιας μετοχής σε μια ημέρα συναλλαγών.' },
    },
    {
        id: 'close', lesson: 'reading-a-quote',
        term: { en: 'Close', el: 'Κλείσιμο' },
        short: { en: 'The last price of a share on a trading day. Most charts and indicators use it.', el: 'Η τελευταία τιμή μιας μετοχής σε μια ημέρα συναλλαγών. Τη χρησιμοποιούν τα περισσότερα γραφήματα και οι δείκτες.' },
    },
    {
        id: 'high-low', lesson: 'candles-and-volume',
        term: { en: 'High and low', el: 'Υψηλό και χαμηλό' },
        short: { en: 'The highest and the lowest price reached in a day or in the period you are looking at.', el: 'Η υψηλότερη και η χαμηλότερη τιμή μιας ημέρας ή του διαστήματος που βλέπετε.' },
    },
    {
        id: 'volume', lesson: 'candles-and-volume',
        term: { en: 'Volume', el: 'Όγκος' },
        short: { en: 'How many shares changed hands in a period, usually one day.', el: 'Πόσες μετοχές άλλαξαν χέρια σε ένα διάστημα, συνήθως σε μία ημέρα.' },
    },
    {
        id: 'bid', lesson: 'reading-a-quote',
        term: { en: 'Bid', el: 'Τιμή ζήτησης (bid)' },
        short: { en: 'The highest price a buyer offers right now. You get about this if you sell at once.', el: 'Η υψηλότερη τιμή που δίνει τώρα ένας αγοραστής. Περίπου αυτή παίρνετε αν πουλήσετε αμέσως.' },
    },
    {
        id: 'ask', lesson: 'reading-a-quote',
        term: { en: 'Ask', el: 'Τιμή προσφοράς (ask)' },
        short: { en: 'The lowest price a seller accepts right now. You pay about this if you buy at once.', el: 'Η χαμηλότερη τιμή που δέχεται τώρα ένας πωλητής. Περίπου αυτή πληρώνετε αν αγοράσετε αμέσως.' },
    },
    {
        id: 'spread', lesson: 'fees-and-costs',
        term: { en: 'Spread', el: 'Spread (διαφορά αγοράς και πώλησης)' },
        short: { en: 'The gap between the price to buy and the price to sell. It is a cost you pay without seeing a bill.', el: 'Η απόσταση ανάμεσα στην τιμή για αγορά και την τιμή για πώληση. Είναι κόστος που δεν φαίνεται σε λογαριασμό.' },
    },
    {
        id: 'order', lesson: 'exchanges-and-brokers',
        term: { en: 'Order', el: 'Εντολή' },
        short: { en: 'Your instruction to a broker: which share, how many, buy or sell, and on what terms.', el: 'Η οδηγία σας προς τη χρηματιστηριακή: ποια μετοχή, πόσα κομμάτια, αγορά ή πώληση, και με ποιους όρους.' },
    },
    {
        id: 'market-order', lesson: 'order-types',
        term: { en: 'Market order', el: 'Ελεύθερη εντολή (market)' },
        short: { en: 'An order to buy or sell now at the best price available. The exact price is not guaranteed.', el: 'Εντολή για αγορά ή πώληση τώρα, στην καλύτερη διαθέσιμη τιμή. Η ακριβής τιμή δεν είναι εγγυημένη.' },
    },
    {
        id: 'limit-order', lesson: 'order-types',
        term: { en: 'Limit order', el: 'Οριακή εντολή (limit)' },
        short: { en: 'An order that goes through only at the price you set or a better one. It may never go through.', el: 'Εντολή που εκτελείται μόνο στην τιμή που ορίσατε ή σε καλύτερη. Μπορεί να μην εκτελεστεί ποτέ.' },
    },
    {
        id: 'stop-order', lesson: 'order-types',
        term: { en: 'Stop (stop order)', el: 'Stop (εντολή stop)' },
        short: { en: 'A price that triggers a sale if a share falls to it. You may still sell at a worse price.', el: 'Μια τιμή που ενεργοποιεί πώληση αν η μετοχή πέσει ως εκεί. Μπορεί όμως να πουλήσετε σε χειρότερη τιμή.' },
    },
    {
        id: 'market-cap', lesson: 'is-it-expensive',
        term: { en: 'Market value (market cap)', el: 'Κεφαλαιοποίηση' },
        short: { en: 'The price of the whole company: the share price multiplied by the number of shares.', el: 'Η τιμή ολόκληρης της εταιρείας: η τιμή της μετοχής επί τον αριθμό των μετοχών.' },
    },
    {
        id: 'earnings-per-share', lesson: 'is-it-expensive',
        term: { en: 'Earnings per share (EPS)', el: 'Κέρδη ανά μετοχή (EPS)' },
        short: { en: "A company's yearly profit divided by its number of shares.", el: 'Το ετήσιο κέρδος μιας εταιρείας διαιρεμένο με τον αριθμό των μετοχών της.' },
    },
    {
        id: 'pe-ratio', lesson: 'is-it-expensive',
        term: { en: 'P/E ratio', el: 'Δείκτης P/E (τιμή προς κέρδη)' },
        short: { en: 'The share price divided by one year of profit per share. Compare it only between similar companies.', el: 'Η τιμή της μετοχής διά το κέρδος ενός έτους ανά μετοχή. Συγκρίνετέ το μόνο ανάμεσα σε παρόμοιες εταιρείες.' },
    },

    // Charts and indicators
    {
        id: 'trading-day', lesson: 'reading-a-chart',
        term: { en: 'Trading day', el: 'Ημέρα συναλλαγών' },
        short: { en: 'A day when the exchange is open. Weekends and holidays do not count.', el: 'Ημέρα που το χρηματιστήριο είναι ανοιχτό. Τα Σαββατοκύριακα και οι αργίες δεν μετρούν.' },
    },
    {
        id: 'stock-split', lesson: 'reading-a-chart',
        term: { en: 'Stock split', el: 'Split (διάσπαση μετοχής)' },
        short: { en: 'A company divides each share into several cheaper ones. What you own keeps the same total value.', el: 'Η εταιρεία χωρίζει κάθε μετοχή σε περισσότερες, φθηνότερες. Η συνολική αξία όσων έχετε μένει ίδια.' },
    },
    {
        id: 'candle', lesson: 'candles-and-volume',
        term: { en: 'Candle (candlestick)', el: 'Κερί' },
        short: { en: 'A small chart shape that shows the first, last, highest and lowest price of one day.', el: 'Μικρό σχήμα στο γράφημα που δείχνει την πρώτη, την τελευταία, την υψηλότερη και τη χαμηλότερη τιμή μιας ημέρας.' },
    },
    {
        id: 'indicator',
        term: { en: 'Indicator', el: 'Δείκτης (τεχνικός)' },
        short: { en: 'A calculation on past prices or volume that sums up what a share has been doing.', el: 'Ένας υπολογισμός πάνω σε παλιές τιμές ή όγκο που συνοψίζει τι έκανε μια μετοχή ως τώρα.' },
    },
    {
        id: 'trend', lesson: 'trends-and-averages',
        term: { en: 'Trend', el: 'Τάση' },
        short: { en: 'The general direction of a price so far: up, down or sideways.', el: 'Η γενική κατεύθυνση μιας τιμής ως τώρα: ανοδική, πτωτική ή πλάγια.' },
    },
    {
        id: 'moving-average', lesson: 'trends-and-averages',
        term: { en: 'Moving average', el: 'Κινητός μέσος όρος' },
        short: { en: 'The average price of the last several days, worked out again each day. It smooths the bumps and reacts late.', el: 'Ο μέσος όρος της τιμής των τελευταίων ημερών, που υπολογίζεται ξανά κάθε ημέρα. Ομαλοποιεί τη γραμμή και αντιδρά αργά.' },
    },
    {
        id: 'sma', lesson: 'trends-and-averages',
        term: { en: 'SMA (simple moving average)', el: 'SMA (απλός κινητός μέσος όρος)' },
        short: { en: 'An average in which every day counts the same. SMA 20 uses the last 20 closing prices.', el: 'Μέσος όρος όπου κάθε ημέρα μετρά το ίδιο. Ο SMA 20 χρησιμοποιεί τα 20 τελευταία κλεισίματα.' },
    },
    {
        id: 'wma',
        term: { en: 'WMA (weighted moving average)', el: 'WMA (σταθμισμένος κινητός μέσος όρος)' },
        short: { en: 'An average of 20 closing prices in which newer days count more, in even steps.', el: 'Μέσος όρος 20 κλεισιμάτων όπου οι πιο πρόσφατες ημέρες μετρούν περισσότερο, με σταθερά βήματα.' },
    },
    {
        id: 'ema',
        term: { en: 'EMA (exponential moving average)', el: 'EMA (εκθετικός κινητός μέσος όρος)' },
        short: { en: 'An average in which the newest days count most, so it turns sooner than a simple one.', el: 'Μέσος όρος όπου οι πιο νέες ημέρες μετρούν περισσότερο, οπότε γυρίζει νωρίτερα από έναν απλό.' },
    },
    {
        id: 'macd', lesson: 'trends-and-averages',
        term: { en: 'MACD', el: 'MACD' },
        short: { en: 'The gap between a faster and a slower average of the price. It shows whether the recent pace is picking up or slowing.', el: 'Η απόσταση ανάμεσα σε έναν γρήγορο και έναν αργό μέσο όρο της τιμής. Δείχνει αν ο πρόσφατος ρυθμός δυναμώνει ή εξασθενεί.' },
    },
    {
        id: 'signal-line', lesson: 'trends-and-averages',
        term: { en: 'Signal line', el: 'Γραμμή σήματος' },
        short: { en: 'A smoothed copy of an indicator, drawn beside it. Crossing it is what counts as a signal.', el: 'Ένα πιο ομαλό αντίγραφο ενός δείκτη, σχεδιασμένο δίπλα του. Η διασταύρωση των δύο μετρά ως σήμα.' },
    },
    {
        id: 'ppo',
        term: { en: 'PPO (percentage price oscillator)', el: 'PPO (ποσοστιαίος ταλαντωτής τιμής)' },
        short: { en: 'The same idea as MACD, shown as a percentage of the price, so different shares can be compared.', el: 'Η ίδια ιδέα με τον MACD, αλλά ως ποσοστό της τιμής, ώστε να συγκρίνονται διαφορετικές μετοχές.' },
    },
    {
        id: 'pmo',
        term: { en: 'PMO (price momentum)', el: 'PMO (momentum τιμής)' },
        short: { en: 'Compares the 10-day average price with the 20-day one, to show whether the recent pace is up or down.', el: 'Συγκρίνει τον μέσο όρο 10 ημερών με αυτόν των 20, για να δείξει αν ο πρόσφατος ρυθμός είναι ανοδικός ή καθοδικός.' },
    },
    {
        id: 'momentum', lesson: 'momentum',
        term: { en: 'Momentum', el: 'Momentum' },
        short: { en: 'How strong and how fast a recent price move has been, up or down.', el: 'Πόσο δυνατή και πόσο γρήγορη ήταν μια πρόσφατη κίνηση της τιμής, προς τα πάνω ή προς τα κάτω.' },
    },
    {
        id: 'oscillator',
        term: { en: 'Oscillator', el: 'Ταλαντωτής' },
        short: { en: 'An indicator that swings between a low and a high, or around zero, instead of following the price.', el: 'Δείκτης που κινείται ανάμεσα σε ένα κάτω και ένα πάνω άκρο, ή γύρω από το μηδέν, αντί να ακολουθεί την τιμή.' },
    },
    {
        id: 'rsi', lesson: 'momentum',
        term: { en: 'RSI (relative strength index)', el: 'RSI (δείκτης σχετικής ισχύος)' },
        short: { en: 'Compares the rises and falls of the last 14 trading days on a scale from 0 to 100.', el: 'Συγκρίνει τις ανόδους και τις πτώσεις των τελευταίων 14 ημερών συναλλαγών, σε κλίμακα από 0 έως 100.' },
    },
    {
        id: 'stochastic', lesson: 'momentum',
        term: { en: 'Stochastic', el: 'Stochastic' },
        short: { en: 'Where the price sits between the lowest and highest of the last 14 trading days, from 0 to 100.', el: 'Πού βρίσκεται η τιμή ανάμεσα στη χαμηλότερη και την υψηλότερη των τελευταίων 14 ημερών συναλλαγών, από 0 έως 100.' },
    },
    {
        id: 'williams-r',
        term: { en: 'Williams %R', el: 'Williams %R' },
        short: { en: 'The same idea as Stochastic on another scale: 0 is the top of the 14-day range and −100 the bottom.', el: 'Η ίδια ιδέα με τον Stochastic σε άλλη κλίμακα: 0 είναι η κορυφή του εύρους 14 ημερών και −100 το κάτω άκρο.' },
    },
    {
        id: 'roc',
        term: { en: 'ROC (rate of change)', el: 'ROC (ρυθμός μεταβολής)' },
        short: { en: 'How many percent the price has moved compared with 12 trading days ago.', el: 'Πόσο τοις εκατό άλλαξε η τιμή σε σχέση με πριν από 12 ημέρες συναλλαγών.' },
    },
    {
        id: 'overbought', lesson: 'momentum',
        term: { en: 'Overbought', el: 'Υπεραγορασμένη ζώνη' },
        short: { en: 'The price has risen unusually hard lately. It can stay that way, so it does not mean "sell".', el: 'Η τιμή ανέβηκε ασυνήθιστα έντονα τελευταία. Μπορεί να μείνει έτσι, άρα δεν σημαίνει «πουλήστε».' },
    },
    {
        id: 'oversold', lesson: 'momentum',
        term: { en: 'Oversold', el: 'Υπερπωλημένη ζώνη' },
        short: { en: 'The price has fallen unusually hard lately. It can keep falling, so it does not mean "buy".', el: 'Η τιμή έπεσε ασυνήθιστα έντονα τελευταία. Μπορεί να συνεχίσει, άρα δεν σημαίνει «αγοράστε».' },
    },
    {
        id: 'standard-deviation',
        term: { en: 'Standard deviation', el: 'Τυπική απόκλιση' },
        short: { en: 'A measure of how far numbers usually lie from their average. Small means they stay close together.', el: 'Μέτρο του πόσο απέχουν συνήθως κάποιοι αριθμοί από τον μέσο όρο τους. Μικρή σημαίνει ότι μένουν κοντά.' },
    },
    {
        id: 'bollinger', lesson: 'bands-and-flow',
        term: { en: 'Bollinger Bands', el: 'Ζώνες Bollinger' },
        short: { en: 'Two lines around the 20-day average that widen when the price swings a lot and narrow when it is calm.', el: 'Δύο γραμμές γύρω από τον μέσο όρο 20 ημερών, που ανοίγουν όταν η τιμή κινείται έντονα και στενεύουν στην ηρεμία.' },
    },
    {
        id: 'envelopes',
        term: { en: 'Envelopes', el: 'Envelopes' },
        short: { en: 'Two lines at a fixed distance, 2.5%, above and below the 20-day average.', el: 'Δύο γραμμές σε σταθερή απόσταση 2,5% πάνω και κάτω από τον μέσο όρο 20 ημερών.' },
    },
    {
        id: 'obv', lesson: 'bands-and-flow',
        term: { en: 'OBV (on-balance volume)', el: 'OBV (όγκος ισορροπίας)' },
        short: { en: "A running total that adds a day's volume when the price closes higher and subtracts it when it closes lower.", el: 'Άθροισμα που προσθέτει τον όγκο της ημέρας όταν η τιμή κλείνει ψηλότερα και τον αφαιρεί όταν κλείνει χαμηλότερα.' },
    },
    {
        id: 'usual-range',
        term: { en: 'Usual range', el: 'Συνηθισμένο εύρος' },
        short: { en: 'Where a reading stood on 8 out of 10 trading days in the past year, for this stock.', el: 'Εκεί που βρισκόταν μια μέτρηση στις 8 από τις 10 ημέρες συναλλαγών τον τελευταίο χρόνο, για αυτή τη μετοχή.' },
    },

    // Judging signals and using the tools
    {
        id: 'signal', lesson: 'trends-and-averages',
        term: { en: 'Signal', el: 'Σήμα' },
        short: { en: 'The moment an indicator meets its rule, up or down. It describes what happened and is not advice.', el: 'Η στιγμή που ένας δείκτης πληροί τον κανόνα του, ανοδικά ή καθοδικά. Περιγράφει τι έγινε και δεν είναι συμβουλή.' },
    },
    {
        id: 'leaning',
        term: { en: 'Leans up / leans down', el: 'Ανοδική / καθοδική κλίση' },
        short: { en: "The direction of an indicator's latest signal, if it came in the last 10 trading days.", el: 'Η κατεύθυνση του τελευταίου σήματος ενός δείκτη, αν δόθηκε τις τελευταίες 10 ημέρες συναλλαγών.' },
    },
    {
        id: 'track-record', lesson: 'trusting-signals',
        term: { en: 'Track record (hit rate)', el: 'Ιστορικό επιδόσεων' },
        short: { en: 'How often past signals on this stock were right, checked 5 trading days later.', el: 'Πόσο συχνά ήταν σωστά τα προηγούμενα σήματα σε αυτή τη μετοχή, με έλεγχο 5 ημέρες συναλλαγών αργότερα.' },
    },
    {
        id: 'normal-odds', lesson: 'trusting-signals',
        term: { en: 'Normal odds', el: 'Συνήθης πιθανότητα' },
        short: { en: 'How often this stock moved that way over any 5 trading days, with or without a signal.', el: 'Πόσο συχνά κινήθηκε έτσι αυτή η μετοχή σε οποιεσδήποτε 5 ημέρες συναλλαγών, με ή χωρίς σήμα.' },
    },
    {
        id: 'backtest',
        term: { en: 'Backtest (strategy test)', el: 'Δοκιμή στρατηγικής (backtest)' },
        short: { en: 'Trying a rule on old prices to see how it would have done. A good past result promises nothing.', el: 'Δοκιμή ενός κανόνα σε παλιές τιμές, για να φανεί πώς θα πήγαινε. Ένα καλό παλιό αποτέλεσμα δεν υπόσχεται τίποτα.' },
    },
    {
        id: 'position-size', lesson: 'checking-a-stock',
        term: { en: 'Position size', el: 'Μέγεθος θέσης' },
        short: { en: 'How much money you put into one investment, compared with all you have to invest.', el: 'Πόσα χρήματα βάζετε σε μία επένδυση, σε σχέση με όσα έχετε για επενδύσεις.' },
    },
    {
        id: 'average-true-range',
        term: { en: 'Average true range (ATR)', el: 'Μέσο πραγματικό εύρος (ATR)' },
        short: { en: 'How far a price typically travels in one day, counting overnight jumps, averaged over 14 trading days.', el: 'Πόσο κινείται συνήθως μια τιμή σε μία ημέρα, μαζί με τα άλματα της νύχτας, κατά μέσο όρο 14 ημερών συναλλαγών.' },
    },

    // Staying safe
    {
        id: 'leverage', lesson: 'common-mistakes',
        term: { en: 'Leverage', el: 'Μόχλευση' },
        short: { en: 'Controlling more than you paid for, usually with borrowed money. It makes gains and losses bigger.', el: 'Όταν ελέγχετε ποσό μεγαλύτερο από όσο πληρώσατε, συνήθως με δανεικά. Μεγαλώνει και τα κέρδη και τις ζημιές.' },
    },
    {
        id: 'cfd', lesson: 'common-mistakes',
        term: { en: 'CFD (contract for difference)', el: 'CFD (συμβόλαιο επί διαφοράς)' },
        short: { en: 'A contract with a firm that pays you, or charges you, the change in a price, usually with borrowed money. You do not own the share.', el: 'Συμβόλαιο με μια εταιρεία που σας πληρώνει, ή σας χρεώνει, τη μεταβολή μιας τιμής, συνήθως με δανεικά. Η μετοχή δεν σας ανήκει.' },
    },
    {
        id: 'pump-and-dump', lesson: 'scams-and-hype',
        term: { en: 'Pump and dump', el: 'Pump and dump (τεχνητό φούσκωμα)' },
        short: { en: 'A fraud: a group praises a share it already owns, then sells to the people who believed it.', el: 'Απάτη: μια ομάδα παινεύει μια μετοχή που ήδη έχει και μετά την πουλάει σε όσους την πίστεψαν.' },
    },
    {
        id: 'currency-risk', lesson: 'investing-from-greece',
        term: { en: 'Currency risk', el: 'Συναλλαγματικός κίνδυνος' },
        short: { en: 'The chance that a change between two currencies, such as euro and dollar, alters your result.', el: 'Το ενδεχόμενο να αλλάξει το αποτέλεσμά σας επειδή άλλαξε η ισοτιμία δύο νομισμάτων, όπως ευρώ και δολαρίου.' },
    },
    {
        id: 'compensation-scheme', lesson: 'investing-from-greece',
        term: { en: 'Investor compensation scheme', el: 'Σύστημα αποζημίωσης επενδυτών' },
        short: { en: 'Pays up to a limit if a licensed firm fails and cannot return what it holds for you. It never covers price falls.', el: 'Πληρώνει ως ένα όριο αν μια αδειοδοτημένη εταιρεία χρεοκοπήσει και δεν επιστρέφει όσα κρατά. Δεν καλύπτει ποτέ πτώσεις τιμών.' },
    },
    {
        id: 'key-information-document', lesson: 'investing-from-greece',
        term: { en: 'Key information document (KID)', el: 'Έγγραφο βασικών πληροφοριών (KID)' },
        short: { en: 'A paper of at most three pages that EU sellers of funds must give you, with the risk and the costs.', el: 'Έγγραφο έως τρεις σελίδες που πρέπει να σας δίνουν στην ΕΕ όσοι πουλούν αμοιβαία κεφάλαια, με τον κίνδυνο και τα κόστη.' },
    },
];
