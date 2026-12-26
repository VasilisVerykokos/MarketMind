# Greek review: interface texts

New or changed Greek texts from the new look, next to their English. Drafts for the product owner to correct in `src/i18n/el.ts`.
Words in `[[id|words]]` open the word list; only the part after `|` is shown. A and B stand for dates.

Word choices to check first: reading = «ένδειξη», usual range = «συνηθισμένο εύρος», Learn = «Μαθήματα», Stock = «Μετοχή».

## Shared

| Key | English | Greek |
|---|---|---|
| `common.loadingPage` | Opening the page… | Άνοιγμα της σελίδας… |
| `common.pageFailed` | This page didn't load. Check your connection and try again. | Η σελίδα δεν φορτώθηκε. Ελέγξτε τη σύνδεσή σας και δοκιμάστε ξανά. |
| `common.reload` | Reload the page | Νέα φόρτωση της σελίδας |

## Main menu

| Key | English | Greek |
|---|---|---|
| `tabs.label` | Main menu | Κύριο μενού |
| `tabs.learn` | Learn | Μαθήματα |
| `tabs.overview` | Stock | Μετοχή |

## Word popover

| Key | English | Greek |
|---|---|---|
| `term.lesson` | Open the lesson | Άνοιγμα του μαθήματος |

## Stock: the chart

| Key | English | Greek |
|---|---|---|
| `overview.dragToZoom` | Scroll to zoom · drag to pick dates | Κύλιση για ζουμ · σύρετε για ημερομηνίες |

## Stock: the six readings

| Key | English | Greek |
|---|---|---|
| `readings.heading` | The six readings | Οι έξι ενδείξεις |
| `readings.columns.reading` | Reading | Ένδειξη |
| `readings.columns.now` | Now | Τώρα |
| `readings.columns.range` | On its usual range | Στο συνηθισμένο εύρος της |
| `readings.columns.says` | Signal | Σήμα |
| `readings.intro` | The shaded band is each reading's [[usual-range\|usual range]] on this stock: where it was on 8 of 10 days over the last year. Outside it means unusual, not good or bad. | Η σκιασμένη ζώνη είναι το [[usual-range\|συνηθισμένο εύρος]] κάθε ένδειξης σε αυτή τη μετοχή: εκεί βρισκόταν τις 8 από τις 10 ημέρες τον τελευταίο χρόνο. Έξω από αυτήν σημαίνει ασυνήθιστο, όχι καλό ή κακό. |
| `readings.headline` | All six readings are in their usual range | Και οι έξι ενδείξεις είναι στο συνηθισμένο εύρος τους |
| `readings.headline` | One of six readings is outside its usual range | Μία από τις έξι ενδείξεις είναι έξω από το συνηθισμένο εύρος της |
| `readings.headline` | Two of six readings are outside their usual range | Δύο από τις έξι ενδείξεις είναι έξω από το συνηθισμένο εύρος τους |
| `readings.headline` | All six readings are outside their usual range | Και οι έξι ενδείξεις είναι έξω από το συνηθισμένο εύρος τους |
| `readings.headline` | One of five readings is outside its usual range | Μία από τις πέντε ενδείξεις είναι έξω από το συνηθισμένο εύρος της |
| `readings.headline` | The one reading we can judge is in its usual range | Η μία ένδειξη που μπορούμε να κρίνουμε είναι στο συνηθισμένο εύρος της |
| `readings.headline` | The one reading we can judge is outside its usual range | Η μία ένδειξη που μπορούμε να κρίνουμε είναι έξω από το συνηθισμένο εύρος της |
| `readings.headline` | Too little price history to say what is usual here | Πολύ λίγο ιστορικό τιμών για να πούμε τι είναι συνηθισμένο εδώ |
| `readings.now` | Now | Τώρα |
| `readings.usual` | Usually 38 to 66 | Συνήθως 38 έως 66 |
| `readings.above` | Above usual | Πάνω από το συνηθισμένο |
| `readings.below` | Below usual | Κάτω από το συνηθισμένο |
| `readings.inside` | In its usual range | Στο συνηθισμένο εύρος της |
| `readings.tooShort` | Too little history for a usual range | Πολύ λίγο ιστορικό για συνηθισμένο εύρος |
| `readings.names.sma` | Price against its average | Η τιμή σε σχέση με τον μέσο όρο της |
| `readings.names.macd` | Trend strength | Δύναμη της τάσης |
| `readings.names.rsi` | Speed of the move | Ταχύτητα της κίνησης |
| `readings.names.stochastic` | Place in its recent range | Θέση στο πρόσφατο εύρος τιμών |
| `readings.names.bollinger` | How stretched the price is | Πόσο τεντωμένη είναι η τιμή |
| `readings.names.obv` | Buying and selling flow | Ροή αγορών και πωλήσεων |
| `readings.what.sma` | How far the price is above (+) or below (−) its [[moving-average\|average]] of the last 20 trading days. Above it, the recent direction has been up. | Πόσο πάνω (+) ή κάτω (−) είναι η τιμή από τον [[moving-average\|μέσο όρο]] των τελευταίων 20 ημερών συναλλαγών. Πάνω από αυτόν, η πρόσφατη κατεύθυνση ήταν ανοδική. |
| `readings.what.macd` | The gap between a fast and a slow [[moving-average\|moving average]], in price units. Above zero, the last weeks have been stronger than the ones before. | Η απόσταση ανάμεσα σε έναν γρήγορο και έναν αργό [[moving-average\|κινητό μέσο όρο]], σε μονάδες τιμής. Πάνω από το μηδέν, οι τελευταίες εβδομάδες ήταν πιο δυνατές από τις προηγούμενες. |
| `readings.what.rsi` | Compares the size of recent rises and falls, from 0 to 100. Above 70 the price has risen fast; below 30 it has fallen fast. | Συγκρίνει το μέγεθος των πρόσφατων ανόδων και πτώσεων, από 0 έως 100. Πάνω από 70 η τιμή έχει ανέβει γρήγορα· κάτω από 30 έχει πέσει γρήγορα. |
| `readings.what.stochastic` | Where the price sits between the lowest and highest price of the last 14 trading days. 0 is the bottom, 100 is the top. | Πού βρίσκεται η τιμή ανάμεσα στη χαμηλότερη και την υψηλότερη των τελευταίων 14 ημερών συναλλαγών. Το 0 είναι το κάτω άκρο, το 100 το πάνω. |
| `readings.what.bollinger` | Where the price sits between two bands that widen when it moves a lot. 0 is the lower band, 1 is the upper band. | Πού βρίσκεται η τιμή ανάμεσα σε δύο ζώνες που ανοίγουν όταν κινείται πολύ. Το 0 είναι η κάτω ζώνη, το 1 η πάνω. |
| `readings.what.obv` | Shares traded on up days minus shares traded on down days, over the last 5 trading days. A plus means more [[volume\|volume]] on the up days. | Οι μετοχές που άλλαξαν χέρια τις ανοδικές ημέρες μείον εκείνες των πτωτικών, τις τελευταίες 5 ημέρες συναλλαγών. Το συν σημαίνει περισσότερο [[volume\|όγκο]] τις ανοδικές ημέρες. |

## Stock: numbered pins

| Key | English | Greek |
|---|---|---|
| `pins.heading` | What the numbers on the chart show | Τι δείχνουν οι αριθμοί στο γράφημα |
| `pins.fall` | The biggest fall | Η μεγαλύτερη πτώση |
| `pins.fallText` | The price fell 11.6% from its high on A to its low on B. | Η τιμή έπεσε 11.6% από το υψηλό της στις A έως το χαμηλό της στις B. |
| `pins.above` | The longest run above its average | Το μεγαλύτερο διάστημα πάνω από τον μέσο όρο |
| `pins.aboveText` | For 32 trading days, A to B, it closed above its 20-day [[moving-average\|average]]. | Για 32 ημέρες συναλλαγών, από A έως B, έκλεινε πάνω από τον [[moving-average\|μέσο όρο]] 20 ημερών. |
| `pins.signal` | The latest RSI 14 signal | Το πιο πρόσφατο σήμα του RSI 14 |
| `pins.signalText` | [reason], on A. | [reason], στις A. |

## Start screen

| Key | English | Greek |
|---|---|---|
| `empty.title` | Understand the market in plain words | Καταλάβετε την αγορά με απλά λόγια |
| `empty.needsStock` | This page needs a stock. Search for one, or try the sample. | Αυτή η σελίδα χρειάζεται μια μετοχή. Αναζητήστε μία ή δοκιμάστε το δείγμα. |
| `empty.learnTitle` | Learn how the market works | Μάθετε πώς λειτουργεί η αγορά |
| `empty.learnBody` | 22 short lessons in plain words, from what a stock is to how to handle risk. No account, no key and nothing to install. | 22 σύντομα μαθήματα με απλά λόγια, από το τι είναι μια μετοχή έως το πώς διαχειρίζεστε τον κίνδυνο. Χωρίς λογαριασμό, κλειδί ή εγκατάσταση. |
| `empty.learnButton` | Start lesson 1 | Ξεκινήστε το μάθημα 1 |
| `empty.stockTitle` | Look at a stock | Δείτε μια μετοχή |
| `empty.stockBody` | See its price, what stands out on the chart, and six readings compared with what is usual for that stock. | Δείτε την τιμή της, τι ξεχωρίζει στο γράφημα και έξι ενδείξεις σε σύγκριση με ό,τι είναι συνηθισμένο για αυτή τη μετοχή. |
| `empty.exampleTitle` | What a reading looks like | Πώς μοιάζει μια ένδειξη |
| `empty.exampleBody` | The shaded band is what is usual for that stock. A marker outside it means unusual, not good or bad. | Η σκιασμένη ζώνη είναι ό,τι είναι συνηθισμένο για αυτή τη μετοχή. Ένδειξη έξω από αυτήν σημαίνει ασυνήθιστο, όχι καλό ή κακό. |

## Learn

| Key | English | Greek |
|---|---|---|
| `learn.heading` | Learn how the market works | Μάθετε πώς λειτουργεί η αγορά |
| `learn.newHere` | New here? | Πρώτη φορά εδώ; |
| `learn.firstLesson` | Start with lesson 1: What is a stock? | Ξεκινήστε με το μάθημα 1: Τι είναι η μετοχή; |
| `learn.intro` | 22 short lessons that explain, from zero, what the stock market is, what its numbers mean and which mistakes cost people money. | 22 σύντομα μαθήματα που εξηγούν, από το μηδέν, τι είναι το χρηματιστήριο, τι σημαίνουν οι αριθμοί του και ποια λάθη κοστίζουν χρήματα. |
| `learn.start` | Start: [lesson] | Ξεκινήστε: [lesson] |
| `learn.continue` | Continue: [lesson] | Συνέχεια: [lesson] |
| `learn.allDone` | You have finished every lesson. Open any of them again, whenever you like. | Ολοκληρώσατε όλα τα μαθήματα. Ανοίξτε ξανά όποιο θέλετε, όποτε θέλετε. |
| `learn.doneCount` | 5 of 22 lessons done | Ολοκληρώθηκαν 5 από τα 22 μαθήματα |
| `learn.pages` | Course pages | Σελίδες μαθημάτων |
| `learn.lessons` | Lessons | Μαθήματα |
| `learn.words` | Word list | Λεξιλόγιο |
| `learn.order` | Each lesson builds on the ones before it, but you can open any of them. | Κάθε μάθημα βασίζεται στα προηγούμενα, αλλά μπορείτε να ανοίξετε όποιο θέλετε. |
| `learn.minutes` | 4 min | 4 λεπτά |
| `learn.done` | Done | Ολοκληρώθηκε |
| `learn.units.market` | How the market works | Πώς λειτουργεί η αγορά |
| `learn.units.before` | Before you invest | Πριν επενδύσετε |
| `learn.units.buying` | Buying a stock | Αγοράζοντας μια μετοχή |
| `learn.units.charts` | Reading charts | Διαβάζοντας γραφήματα |
| `learn.units.safety` | Staying safe | Προφύλαξη από παγίδες |
| `learn.units.together` | Putting it together | Όλα μαζί |
| `learn.unknown` | That lesson doesn't exist. Here are all the lessons. | Αυτό το μάθημα δεν υπάρχει. Εδώ είναι όλα τα μαθήματα. |
| `learn.startOver` | Start over | Ξανά από την αρχή |
| `learn.startOverAsk` | Forget which lessons you have finished? The lessons themselves stay open. | Να ξεχαστεί ποια μαθήματα έχετε ολοκληρώσει; Τα ίδια τα μαθήματα μένουν ανοιχτά. |
| `learn.startOverYes` | Yes, forget them | Ναι, να ξεχαστεί |
| `learn.startOverNo` | Keep my progress | Κρατήστε την πρόοδό μου |
| `learn.inLesson` | In this lesson | Σε αυτό το μάθημα |
| `learn.step` | Step 2 of 6 | Βήμα 2 από 6 |
| `learn.question` | Check yourself | Ελέγξτε τι καταλάβατε |
| `learn.back` | Back | Πίσω |
| `learn.next` | Next | Επόμενο |
| `learn.pickOne` | Pick an answer to see why it is right or wrong. You can try them all. | Διαλέξτε μια απάντηση για να δείτε γιατί είναι σωστή ή λάθος. Μπορείτε να τις δοκιμάσετε όλες. |
| `learn.notThis` | Not this one | Όχι αυτή |
| `learn.tryAgain` | Clear and try again | Καθαρισμός και ξανά |
| `learn.remember` | The one thing to remember | Το ένα πράγμα που αξίζει να θυμάστε |
| `learn.tryIt` | Try it | Δοκιμάστε το |
| `learn.nextLesson` | Next lesson | Επόμενο μάθημα |
| `learn.sources` | Where the facts come from | Από πού προέρχονται τα στοιχεία |
| `learn.search` | Search the words | Αναζήτηση λέξης |
| `learn.searchHint` | Finance words in plain language. Search in English or Greek. | Οικονομικές λέξεις με απλά λόγια. Αναζητήστε στα ελληνικά ή στα αγγλικά. |
| `learn.found` | No word matches. Try fewer letters. | Δεν βρέθηκε λέξη. Δοκιμάστε λιγότερα γράμματα. |
| `learn.found` | 1 word | 1 λέξη |
| `learn.found` | 7 words | 7 λέξεις |
| `learn.openLesson` | Lesson: [lesson] | Μάθημα: [lesson] |
| `learn.hint` | New to stocks? Short lessons explain everything on this page. | Πρώτη φορά με μετοχές; Σύντομα μαθήματα εξηγούν όλα όσα βλέπετε εδώ. |
| `learn.hintOpen` | Start with the basics | Ξεκινήστε από τα βασικά |
| `learn.hintClose` | Hide this line | Απόκρυψη αυτής της γραμμής |
| `learn.visual.startOver` | Start again | Από την αρχή |
| `learn.visual.madeUp` | Everything here is made up. | Όλα εδώ είναι επινοημένα. |

## Advanced

| Key | English | Greek |
|---|---|---|
| `advanced.stats.hitHelp` | Not a backtest: it ignores exits, costs and position size. Share of signals from the indicators you have on, over this date range, where the close 5 trading days later moved the signalled way. Signals from the last 5 days aren't scored yet. The Stock track records count all loaded data, one indicator at a time, so the two can differ. | Δεν είναι δοκιμή στρατηγικής (backtest): αγνοεί εξόδους, κόστη και μέγεθος θέσης. Ποσοστό σημάτων από τους ενεργούς δείκτες, σε αυτό το διάστημα, όπου το κλείσιμο 5 ημέρες συναλλαγών αργότερα κινήθηκε προς την κατεύθυνση του σήματος. Τα σήματα των τελευταίων 5 ημερών συναλλαγών δεν μετρώνται ακόμη. Το ιστορικό επιδόσεων στην καρτέλα Μετοχή μετρά όλα τα δεδομένα, έναν δείκτη τη φορά, οπότε τα δύο μπορεί να διαφέρουν. |

## Advanced tools

| Key | English | Greek |
|---|---|---|
| `tools.menu` | Advanced tools | Εργαλεία για προχωρημένους |
| `tools.names.chart` | Chart | Γράφημα |
| `tools.names.practice` | Practice | Εξάσκηση |
| `tools.names.strategy` | Strategy tester | Δοκιμή στρατηγικής |
| `tools.names.plan` | Risk planner | Σχέδιο κινδύνου |
| `tools.names.report` | Risk report | Αναφορά κινδύνου |
| `tools.intro.practice` | Go through past prices one day at a time and buy and sell with pretend money. | Περάστε από παλιές τιμές μία ημέρα τη φορά και αγοράστε και πουλήστε με εικονικά χρήματα. |
| `tools.intro.strategy` | See what following one indicator's signals would have done on past prices, with costs, next to simply holding the stock. | Δείτε τι θα είχε γίνει αν ακολουθούσατε τα σήματα ενός δείκτη σε παλιές τιμές, με τα κόστη, δίπλα στο να κρατούσατε απλώς τη μετοχή. |
| `tools.intro.plan` | Decide how much you could lose on a trade before you make it. | Αποφασίστε πόσα μπορεί να χάσετε σε μια συναλλαγή πριν την κάνετε. |
| `tools.intro.report` | How much this stock moves, how far it has fallen, and how it moves next to another stock. | Πόσο κινείται αυτή η μετοχή, πόσο έχει πέσει και πώς κινείται δίπλα σε μια άλλη. |

## Learn: the 22 pictures

These are in `src/learn/visualText.ts`. Words in `{braces}` are filled in with a number, a price or a name.

### slices

| Key | English | Greek |
|---|---|---|
| `label` | The company as 100 squares, with your part filled in | Η εταιρεία σε 100 τετράγωνα, με το μέρος σας χρωματισμένο |
| `square` | Each square is 100 of the company’s 10,000 shares. | Κάθε τετράγωνο είναι 100 από τις 10.000 μετοχές της εταιρείας. |
| `owned` | Shares you own | Μετοχές που έχετε |
| `result` | You own {n} of {all} shares: {part} of the company. Your part of its {profit} yearly profit is {yours}. | Έχετε {n} από τις {all} μετοχές: το {part} της εταιρείας. Το μερίδιό σας στο ετήσιο κέρδος των {profit} είναι {yours}. |
| `note` | The company decides how much of its profit it pays out. | Η εταιρεία αποφασίζει πόσα από τα κέρδη της μοιράζει. |

### orderBalance

| Key | English | Greek |
|---|---|---|
| `chart` | The share price after each new buyer or seller | Η τιμή της μετοχής μετά από κάθε νέο αγοραστή ή πωλητή |
| `buyers` | Buyers | Αγοραστές |
| `sellers` | Sellers | Πωλητές |
| `addBuyer` | Add a buyer | Προσθέστε αγοραστή |
| `addSeller` | Add a seller | Προσθέστε πωλητή |
| `level` | Buyers {b}, sellers {s}. The two sides are level, so the price stays at {to}. | Αγοραστές {b}, πωλητές {s}. Οι δύο πλευρές ισορροπούν, οπότε η τιμή μένει στα {to}. |
| `up` | Buyers {b}, sellers {s}. Buyers accept a higher price to get a share: it went from {from} to {to}. | Αγοραστές {b}, πωλητές {s}. Οι αγοραστές δέχονται υψηλότερη τιμή για να βρουν μετοχή: πήγε από τα {from} στα {to}. |
| `down` | Buyers {b}, sellers {s}. Sellers accept a lower price to find a buyer: it went from {from} to {to}. | Αγοραστές {b}, πωλητές {s}. Οι πωλητές δέχονται χαμηλότερη τιμή για να βρουν αγοραστή: πήγε από τα {from} στα {to}. |
| `note` | In a real market, how much each person wants to trade counts too. | Σε μια πραγματική αγορά μετράει και το πόσες μετοχές θέλει ο καθένας. |

### tradePath

| Key | English | Greek |
|---|---|---|
| `label` | The path of an order | Η διαδρομή μιας εντολής |
| `start` | Tap the first stop to send the order. | Πατήστε την πρώτη στάση για να στείλετε την εντολή. |
| `stops.you` | You | Εσείς |
| `stops.broker` | Broker | Χρηματιστηριακή |
| `stops.market` | Market | Αγορά |
| `stops.account` | Your account | Ο λογαριασμός σας |
| `says.you` | You ask to buy 1 share. The price on your screen is {seen}. | Ζητάτε να αγοράσετε 1 μετοχή. Η τιμή στην οθόνη σας είναι {seen}. |
| `says.broker` | The broker checks that you have the money, then sends your order to the market. | Η χρηματιστηριακή ελέγχει ότι έχετε τα χρήματα και μετά στέλνει την εντολή σας στην αγορά. |
| `says.market` | The market matches you with someone who is selling. The price moved a little on the way, so you pay {paid}, not {seen}. | Η αγορά σάς ταιριάζει με κάποιον που πουλάει. Η τιμή κινήθηκε λίγο στη διαδρομή, οπότε πληρώνετε {paid} και όχι {seen}. |
| `says.account` | Your account shows 1 share, and {paid} plus the broker’s charge has left it. The official handover follows a day or two later. | Ο λογαριασμός σας δείχνει 1 μετοχή και έχουν φύγει {paid} συν τη χρέωση της χρηματιστηριακής. Η επίσημη παράδοση γίνεται μία ή δύο ημέρες μετά. |

### indexBuilder

| Key | English | Greek |
|---|---|---|
| `names.giant` | Very big | Πολύ μεγάλη |
| `names.big` | Big | Μεγάλη |
| `names.medium` | Medium | Μεσαία |
| `names.small` | Small | Μικρή |
| `size` | worth €{n} million | αξίζει {n} εκατ. € |
| `weights` | How much each company counts in the index | Πόσο μετράει κάθε εταιρεία στον δείκτη |
| `index` | The index | Ο δείκτης |
| `move` | Price change | Μεταβολή τιμής |
| `empty` | The index is empty. Add a company to start it. | Ο δείκτης είναι άδειος. Προσθέστε μια εταιρεία για να ξεκινήσει. |
| `still` | No price has moved yet, so the index stands still. Its biggest company counts for {w}. | Καμία τιμή δεν έχει κινηθεί ακόμη, οπότε ο δείκτης μένει ακίνητος. Η μεγαλύτερη εταιρεία του μετράει {w}. |
| `moved` | The index moved {move}. Its biggest company counts for {w}, so that price pulls the index the most. | Ο δείκτης κινήθηκε {move}. Η μεγαλύτερη εταιρεία του μετράει {w}, οπότε η δική της τιμή τον τραβάει περισσότερο. |
| `against` | The index moved {move}, although {n} of its {all} companies went the other way. The biggest one counts for {w}. | Ο δείκτης κινήθηκε {move}, αν και {n} από τις {all} εταιρείες του πήγαν αντίθετα. Η μεγαλύτερη μετράει {w}. |
| `note` | Real indexes hold dozens or hundreds of companies. | Οι πραγματικοί δείκτες έχουν δεκάδες ή εκατοντάδες εταιρείες. |

### timeHorizon

| Key | English | Greek |
|---|---|---|
| `chart` | 20 made-up outcomes for €1,000, from poorest to best | 20 επινοημένα αποτελέσματα για 1.000 €, από το χειρότερο στο καλύτερο |
| `above` | Ends above €1,000 | Καταλήγει πάνω από 1.000 € |
| `below` | Ends below €1,000 | Καταλήγει κάτω από 1.000 € |
| `years` | Years until you need the money | Χρόνια μέχρι να χρειαστείτε τα χρήματα |
| `one` | 1 year | 1 χρόνο |
| `many` | {n} years | {n} χρόνια |
| `poorest` | Poorest | Χειρότερο |
| `best` | Best | Καλύτερο |
| `result` | After {y}, {n} of the 20 outcomes end below the €1,000 you put in. The poorest ends at {low}, the best at {high}. | Μετά από {y}, {n} από τα 20 αποτελέσματα καταλήγουν κάτω από τα 1.000 € που βάλατε. Το χειρότερο φτάνει τα {low}, το καλύτερο τα {high}. |
| `note` | Not a forecast. Each line on the chart is double the one below it. | Δεν είναι πρόβλεψη. Κάθε γραμμή στο γράφημα είναι διπλάσια από την από κάτω της. |

### bumpyRide

| Key | English | Greek |
|---|---|---|
| `chart` | The value of two investments, month by month | Η αξία δύο επενδύσεων, μήνα μήνα |
| `calm` | Calm | Ήρεμη |
| `bumpy` | Bumpy | Με σκαμπανεβάσματα |
| `month` | Month | Μήνας |
| `next` | Next month | Επόμενος μήνας |
| `start` | Both investments start at {start}. Go forward one month at a time. | Και οι δύο επενδύσεις ξεκινούν από {start}. Προχωρήστε έναν μήνα τη φορά. |
| `fallen` | Month {m}: the calm one is at {calm}, the bumpy one at {bumpy}, {fall} below its highest point so far. Would you have stayed? | Μήνας {m}: η ήρεμη είναι στα {calm} και η άλλη στα {bumpy}, {fall} κάτω από το υψηλότερο σημείο της ως τώρα. Θα είχατε μείνει; |
| `high` | Month {m}: the calm one is at {calm}, the bumpy one at {bumpy}, its highest point so far. Staying feels easy here. | Μήνας {m}: η ήρεμη είναι στα {calm} και η άλλη στα {bumpy}, το υψηλότερο σημείο της ως τώρα. Εδώ είναι εύκολο να μείνετε. |
| `end` | Both end at {end}. On the way, the bumpy one was down as much as {fall} from its highest point. The final number doesn’t show that. | Και οι δύο καταλήγουν στα {end}. Στη διαδρομή, η μία είχε πέσει ως και {fall} από το υψηλότερο σημείο της. Ο τελικός αριθμός δεν το δείχνει. |

### spread

| Key | English | Greek |
|---|---|---|
| `over` | Spread the €1,000 over | Μοιράστε τα 1.000 € σε |
| `one` | 1 company | 1 εταιρεία |
| `many` | {n} companies | {n} εταιρείες |
| `label` | Your money in each company | Τα χρήματά σας σε κάθε εταιρεία |
| `fail` | Let one company fail | Αφήστε μία να χρεοκοπήσει |
| `undo` | Undo the failure | Αναίρεση της χρεοκοπίας |
| `allInOne` | All your €1,000 is in one company. | Και τα 1.000 € είναι σε μία εταιρεία. |
| `inEach` | Your €1,000 is in {n} companies, {each} in each. | Τα 1.000 € είναι σε {n} εταιρείες, από {each} στην καθεμία. |
| `lostAll` | Your only company lost everything, and all your €1,000 went with it. | Η μοναδική σας εταιρεία έχασε όλη την αξία της, και μαζί της χάθηκαν και τα 1.000 €. |
| `lost` | One company lost everything. You lost {lost}, and {left} is left. | Μία εταιρεία έχασε όλη την αξία της. Χάσατε {lost} και σας μένουν {left}. |
| `note` | Here the other companies stay where they were. In a bad year, many can fall together. | Εδώ οι άλλες εταιρείες μένουν όπως ήταν. Σε μια κακή χρονιά μπορεί να πέσουν πολλές μαζί. |

### feeDrag

| Key | English | Greek |
|---|---|---|
| `chart` | The same amount over the years with two different yearly fees | Το ίδιο ποσό στα χρόνια με δύο διαφορετικές ετήσιες χρεώσεις |
| `line` | {fee} a year | {fee} τον χρόνο |
| `fee` | Yearly fee of the second line | Ετήσια χρέωση της δεύτερης γραμμής |
| `years` | Years | Χρόνια |
| `same` | Both lines pay the same {fee} a year, so there is no gap. Turn the fee up. | Και οι δύο γραμμές πληρώνουν το ίδιο {fee} τον χρόνο, οπότε δεν υπάρχει απόσταση. Ανεβάστε τη χρέωση. |
| `result` | After {n} years there is {more} with a fee of {low} and {less} with a fee of {high}. The higher fee cost {gap}. | Μετά από {n} χρόνια υπάρχουν {more} με χρέωση {low} και {less} με χρέωση {high}. Η μεγαλύτερη χρέωση κόστισε {gap}. |
| `note` | €10,000 growing 4% every year before fees. Real growth is never this steady. | 10.000 € που αυξάνονται 4% κάθε χρόνο πριν από τις χρεώσεις. Στην πράξη η αύξηση δεν είναι ποτέ τόσο σταθερή. |

### quoteAnatomy

| Key | English | Greek |
|---|---|---|
| `company` | Made-up Foods | Επινοημένα Τρόφιμα |
| `start` | Tap a number to see what it means. | Πατήστε έναν αριθμό για να δείτε τι σημαίνει. |
| `names.price` | Price | Τιμή |
| `names.change` | Change | Μεταβολή |
| `names.prev` | Previous close | Προηγ. κλείσιμο |
| `names.open` | Open | Άνοιγμα |
| `names.high` | High | Υψηλό |
| `names.low` | Low | Χαμηλό |
| `names.volume` | Volume | Όγκος |
| `says.price` | Price: {v} is the last amount at which a buyer and a seller agreed. | Τιμή: {v} είναι το τελευταίο ποσό στο οποίο συμφώνησαν ένας αγοραστής και ένας πωλητής. |
| `says.change` | Change: {v} compares the price now with the previous close. The share is {diff} above it. | Μεταβολή: το {v} συγκρίνει την τωρινή τιμή με το προηγούμενο κλείσιμο. Η μετοχή είναι {diff} πιο πάνω. |
| `says.prev` | Previous close: {v} was the last price of the day before. The change is measured from here. | Προηγούμενο κλείσιμο: {v} ήταν η τελευταία τιμή της προηγούμενης ημέρας. Από εδώ μετριέται η μεταβολή. |
| `says.open` | Open: {v} was the first price today. It differs from the previous close because orders gathered overnight. | Άνοιγμα: {v} ήταν η πρώτη τιμή σήμερα. Διαφέρει από το προηγούμενο κλείσιμο, γιατί στο μεταξύ μαζεύτηκαν νέες εντολές. |
| `says.high` | High: {v} is the highest price anyone paid today. | Υψηλό: {v} είναι η υψηλότερη τιμή που πλήρωσε κάποιος σήμερα. |
| `says.low` | Low: {v} is the lowest price anyone paid today. | Χαμηλό: {v} είναι η χαμηλότερη τιμή που πλήρωσε κάποιος σήμερα. |
| `says.volume` | Volume: {v} shares changed hands today. It shows how busy the day was, not where the price will go. | Όγκος: {v} μετοχές άλλαξαν χέρια σήμερα. Δείχνει πόση κίνηση είχε η ημέρα, όχι πού θα πάει η τιμή. |

### orderTypes

| Key | English | Greek |
|---|---|---|
| `chart` | The share price during the day, with your order | Η τιμή της μετοχής μέσα στην ημέρα, με την εντολή σας |
| `type` | Your order | Η εντολή σας |
| `types.market` | Market: buy | Market: αγορά |
| `types.limit` | Limit: buy | Limit: αγορά |
| `types.stop` | Stop: sell | Stop: πώληση |
| `day` | The day | Η ημέρα |
| `calm` | Ordinary day | Συνηθισμένη |
| `jump` | Day with a jump | Με άλμα στην τιμή |
| `limitAt` | Your limit | Το όριό σας |
| `stopAt` | Your stop | Το stop σας |
| `noLevel` | A market order has no price to set | Η εντολή market δεν έχει τιμή να ορίσετε |
| `play` | Let the price move | Αφήστε την τιμή να κινηθεί |
| `waiting.market` | You want to buy 1 share now, at the best price available. The last price was {now}. | Θέλετε να αγοράσετε 1 μετοχή τώρα, στην καλύτερη διαθέσιμη τιμή. Η τελευταία τιμή ήταν {now}. |
| `waiting.limit` | You want to buy 1 share and pay {level} at most. The last price was {now}, so the order waits. | Θέλετε να αγοράσετε 1 μετοχή και να δώσετε το πολύ {level}. Η τελευταία τιμή ήταν {now}, οπότε η εντολή περιμένει. |
| `waiting.stop` | You own 1 share and want to sell it if the price falls to {level}. The last price was {now}, so the stop waits. | Έχετε 1 μετοχή και θέλετε να πουληθεί αν η τιμή πέσει στα {level}. Η τελευταία τιμή ήταν {now}, οπότε το stop περιμένει. |
| `market` | The order went through at once, at {price}. You got the share, but you did not choose the price. | Η εντολή εκτελέστηκε αμέσως, στα {price}. Πήρατε τη μετοχή, αλλά δεν διαλέξατε την τιμή. |
| `limit` | The price came down far enough and you bought at {price}. You never pay more than your limit of {level}. | Η τιμή κατέβηκε αρκετά και αγοράσατε στα {price}. Δεν πληρώνετε ποτέ πάνω από το όριό σας, τα {level}. |
| `limitMissed` | The price never came down to {level}. The order did not go through and you own nothing. | Η τιμή δεν κατέβηκε ποτέ στα {level}. Η εντολή δεν εκτελέστηκε και δεν αγοράσατε τίποτα. |
| `stop` | The price fell to your stop at {level}, so the share was sold at the next price: {price}. | Η τιμή έπεσε στο stop σας, στα {level}, οπότε η μετοχή πουλήθηκε στην επόμενη τιμή: {price}. |
| `stopJumped` | The price jumped straight past your stop at {level}. The share was sold at {price}, {gap} lower. A stop is a trigger, not a promise. | Η τιμή προσπέρασε με άλμα το stop σας στα {level}. Η μετοχή πουλήθηκε στα {price}, {gap} πιο κάτω. Το stop είναι διακόπτης, όχι υπόσχεση. |
| `stopMissed` | The price never fell to {level}, so the stop did nothing. You still own the share. | Η τιμή δεν έπεσε ποτέ στα {level}, οπότε το stop δεν έκανε τίποτα. Έχετε ακόμη τη μετοχή. |

### twoWaysToEarn

| Key | English | Greek |
|---|---|---|
| `sold` | Price you sell at | Τιμή πώλησης |
| `dividends` | Dividends you received | Μερίσματα που πήρατε |
| `fromPrice` | From the price | Από την τιμή |
| `fromDividends` | From dividends | Από μερίσματα |
| `total` | Total | Σύνολο |
| `both` | The price rose by {p} and dividends added {d}. In total you gained {t} on the €100 you paid. | Η τιμή ανέβηκε {p} και τα μερίσματα πρόσθεσαν {d}. Συνολικά κερδίσατε {t} στα 100 € που δώσατε. |
| `saved` | The price fell by {p}, but {d} in dividends more than covered it. You still came out {t} ahead. | Η τιμή έπεσε {p}, αλλά τα {d} των μερισμάτων το κάλυψαν με το παραπάνω. Βγήκατε κερδισμένοι κατά {t}. |
| `lost` | The price fell by {p}, and {d} in dividends was not enough to cover it. In total you lost {t}. | Η τιμή έπεσε {p} και τα {d} των μερισμάτων δεν έφτασαν να το καλύψουν. Συνολικά χάσατε {t}. |
| `even` | The two parts cancel out: you ended with exactly the €100 you started with. | Τα δύο μέρη αλληλοαναιρούνται: καταλήξατε ακριβώς με τα 100 € με τα οποία ξεκινήσατε. |
| `note` | Before costs and tax. | Πριν από κόστη και φόρους. |

### priceTag

| Key | English | Greek |
|---|---|---|
| `price` | Share price | Τιμή μετοχής |
| `profit` | Yearly profit | Ετήσιο κέρδος |
| `value` | Market value | Κεφαλαιοποίηση |
| `pe` | P/E | P/E |
| `million` | €{n} million | {n} εκατ. € |
| `blocks` | Each block is one year of today’s profit. Filled blocks add up to the market value. | Κάθε τετράγωνο είναι ένας χρόνος με το σημερινό κέρδος. Τα γεμάτα τετράγωνα κάνουν την κεφαλαιοποίηση. |
| `result` | The whole company is priced at {value}. That is {pe} times its yearly profit, so its P/E is {pe}. | Ολόκληρη η εταιρεία αποτιμάται σε {value}. Είναι {pe} φορές το ετήσιο κέρδος της, άρα το P/E είναι {pe}. |
| `thin` | The whole company is priced at {value}. Its P/E is {pe}, and it is this high mostly because the profit is so small. | Ολόκληρη η εταιρεία αποτιμάται σε {value}. Το P/E είναι {pe}, και είναι τόσο υψηλό κυρίως επειδή το κέρδος είναι πολύ μικρό. |
| `none` | The company makes no profit, so the P/E is left blank. Buyers and sellers still price it at {value}. | Η εταιρεία δεν έχει κέρδος, οπότε το P/E μένει κενό. Αγοραστές και πωλητές την αποτιμούν ακόμη σε {value}. |
| `note` | The company has 10 million shares. | Η εταιρεία έχει 10 εκατομμύρια μετοχές. |

### chartAnatomy

| Key | English | Greek |
|---|---|---|
| `chart` | The closing price of a made-up share | Η τιμή κλεισίματος μιας επινοημένης μετοχής |
| `period` | Period | Διάστημα |
| `month` | 1 month | 1 μήνας |
| `year` | 1 year | 1 χρόνος |
| `pins.dates` | Dates | Ημερομηνίες |
| `pins.scale` | Price scale | Κλίμακα τιμών |
| `pins.high` | Highest | Υψηλότερο |
| `pins.low` | Lowest | Χαμηλότερο |
| `pins.last` | Latest close | Τελευταίο κλείσιμο |
| `fell` | Seen over one month, the share fell {pct}. Tap the pins in order. | Σε διάστημα ενός μήνα, η μετοχή έπεσε {pct}. Πατήστε τις πινέζες με τη σειρά. |
| `rose` | Seen over one year, the same share rose {pct}. Only the period changed. | Σε διάστημα ενός χρόνου, η ίδια μετοχή ανέβηκε {pct}. Άλλαξε μόνο το διάστημα. |
| `says.dates` | The dates run along the bottom, oldest on the left. This view goes from {from} to {to}. | Οι ημερομηνίες είναι κάτω, με την παλαιότερη αριστερά. Αυτή η προβολή πάει από {from} έως {to}. |
| `says.scale` | The price scale is on the right, here from {from} to {to}. Check it first: a narrow scale makes small moves look big. | Η κλίμακα τιμών είναι δεξιά, εδώ από {from} έως {to}. Δείτε την πρώτη: μια στενή κλίμακα κάνει τις μικρές κινήσεις να φαίνονται μεγάλες. |
| `says.high` | The highest close in this view was {v}, on {d}. | Το υψηλότερο κλείσιμο σε αυτή την προβολή ήταν {v}, στις {d}. |
| `says.low` | The lowest close in this view was {v}, on {d}. | Το χαμηλότερο κλείσιμο σε αυτή την προβολή ήταν {v}, στις {d}. |
| `says.last` | The latest close was {v}, on {d}. The chart stops here. It has no part that shows tomorrow. | Το τελευταίο κλείσιμο ήταν {v}, στις {d}. Το γράφημα σταματά εδώ. Δεν έχει μέρος που να δείχνει το αύριο. |

### candleBuilder

| Key | English | Greek |
|---|---|---|
| `chart` | One day drawn as a candle | Μία ημέρα σχεδιασμένη ως κερί |
| `open` | Open | Άνοιγμα |
| `high` | High | Υψηλό |
| `low` | Low | Χαμηλό |
| `close` | Close | Κλείσιμο |
| `up` | ▲ The day went up, from {o} to {c}, so the body is hollow. During the day the price touched {l} and {h}. | ▲ Η ημέρα ήταν ανοδική, από {o} σε {c}, οπότε το σώμα είναι άδειο. Μέσα στην ημέρα η τιμή άγγιξε τα {l} και τα {h}. |
| `down` | ▼ The day went down, from {o} to {c}, so the body is filled. During the day the price touched {l} and {h}. | ▼ Η ημέρα ήταν πτωτική, από {o} σε {c}, οπότε το σώμα είναι γεμάτο. Μέσα στην ημέρα η τιμή άγγιξε τα {l} και τα {h}. |
| `swing` | Long wicks, small body: the price travelled between {l} and {h}, but it closed almost where it opened. | Μακριά φιτίλια, μικρό σώμα: η τιμή κινήθηκε ανάμεσα στα {l} και τα {h}, αλλά έκλεισε σχεδόν εκεί που άνοιξε. |
| `flat` | The day opened and closed at {o}, so the body is just a line. During the day the price touched {l} and {h}. | Η ημέρα άνοιξε και έκλεισε στα {o}, οπότε το σώμα είναι απλώς μια γραμμή. Μέσα στην ημέρα η τιμή άγγιξε τα {l} και τα {h}. |
| `note` | The high can’t be below the open or the close, and the low can’t be above them. | Το υψηλό δεν μπορεί να είναι κάτω από το άνοιγμα ή το κλείσιμο, ούτε το χαμηλό πάνω από αυτά. |

### averageSmoother

| Key | English | Greek |
|---|---|---|
| `chart` | A price and its average over 100 days | Μια τιμή και ο μέσος όρος της σε 100 ημέρες |
| `price` | Price | Τιμή |
| `average` | {n}-day average | Μέσος όρος {n} ημερών |
| `days` | Days in the average | Ημέρες στον μέσο όρο |
| `day` | Day {n} | Ημέρα {n} |
| `one` | 1 day | 1 ημέρα |
| `many` | {n} days | {n} ημέρες |
| `result` | The price turned down on day {p} (pin 1). Its {n}-day average turned on day {a} (pin 2), {late} later. | Η τιμή γύρισε προς τα κάτω την ημέρα {p} (πινέζα 1). Ο μέσος όρος {n} ημερών γύρισε την ημέρα {a} (πινέζα 2), {late} αργότερα. |

### momentumGauge

| Key | English | Greek |
|---|---|---|
| `gauge` | The RSI on a scale from 0 to 100 | Ο RSI σε κλίμακα από 0 έως 100 |
| `days` | The last 14 days. Tap a day to switch it between up and down. | Οι τελευταίες 14 ημέρες. Πατήστε μια ημέρα για να την αλλάξετε από άνοδο σε πτώση. |
| `up` | Day {n}: up | Ημέρα {n}: άνοδος |
| `down` | Day {n}: down | Ημέρα {n}: πτώση |
| `add` | Add one more rising day | Προσθέστε άλλη μια ανοδική ημέρα |
| `middle` | Days that rose: {up} of 14. The RSI is {rsi}, between the two zones. The price is {price}. | Ανοδικές ημέρες: {up} από τις 14. Ο RSI είναι {rsi}, ανάμεσα στις δύο ζώνες. Η τιμή είναι {price}. |
| `high` | Days that rose: {up} of 14. The RSI is {rsi}, in the zone above 70 called “overbought”. The price is {price}. | Ανοδικές ημέρες: {up} από τις 14. Ο RSI είναι {rsi}, στην υπεραγορασμένη ζώνη πάνω από το 70. Η τιμή είναι {price}. |
| `low` | Days that rose: {up} of 14. The RSI is {rsi}, in the zone below 30 called “oversold”. The price is {price}. | Ανοδικές ημέρες: {up} από τις 14. Ο RSI είναι {rsi}, στην υπερπωλημένη ζώνη κάτω από το 30. Η τιμή είναι {price}. |
| `stays` | The price rose again, to {price}, and the RSI is still above 70, at {rsi}. Being in the zone did not stop the climb. | Η τιμή ανέβηκε ξανά, στα {price}, και ο RSI είναι ακόμη πάνω από το 70, στο {rsi}. Η ζώνη δεν σταμάτησε την άνοδο. |
| `note` | Every day here moves by the same €0.50. Real days differ, and RSI counts their size too. | Κάθε ημέρα εδώ κινείται κατά τα ίδια 0,50 €. Οι πραγματικές ημέρες διαφέρουν και ο RSI μετράει και το μέγεθός τους. |

### bandStretch

| Key | English | Greek |
|---|---|---|
| `chart` | A price with its Bollinger Bands over 60 days | Μια τιμή με τις ζώνες Bollinger της σε 60 ημέρες |
| `price` | Price | Τιμή |
| `bands` | Between the bands | Ανάμεσα στις ζώνες |
| `outside` | Closed outside | Έκλεισε έξω |
| `wild` | The made-up price | Η επινοημένη τιμή |
| `level.calm` | Calm | Ήρεμη |
| `level.lively` | Lively | Ζωηρή |
| `level.wild` | Wild | Έντονη |
| `result` | The bands are {w} apart on the last day. On day {d}, a close {x} away from the average was enough to be outside. | Οι ζώνες απέχουν {w} την τελευταία ημέρα. Την ημέρα {d}, ένα κλείσιμο {x} μακριά από τον μέσο όρο έφτασε για να βρεθεί έξω. |
| `note` | Outside a band means unusual. It is not a reason to buy or sell. | Έξω από μια ζώνη σημαίνει ασυνήθιστο. Δεν είναι λόγος για αγορά ή πώληση. |

### coinToss

| Key | English | Greek |
|---|---|---|
| `coins` | The 20 tosses of this round | Οι 20 ρίψεις αυτού του γύρου |
| `heads` | H | Κ |
| `tails` | T | Γ |
| `key` | H is heads, T is tails. | Κ είναι κορόνα, Γ είναι γράμματα. |
| `chart` | How many rounds gave each number of heads | Πόσοι γύροι έφεραν κάθε αριθμό από κορόνες |
| `axis` | Heads in a round of 20. The shaded part, 6 to 14, is ordinary luck. | Κορόνες σε έναν γύρο των 20. Το σκιασμένο μέρος, 6 έως 14, είναι συνηθισμένη τύχη. |
| `toss` | Toss 20 times | Ρίξτε 20 φορές |
| `many` | Do 10 rounds at once | Κάντε 10 γύρους μαζί |
| `start` | Toss the coin 20 times and count the heads. | Ρίξτε το νόμισμα 20 φορές και μετρήστε τις κορόνες. |
| `ordinary` | Heads in round {r}: {h} of 20, which is ordinary luck. So far, {k} of {r} rounds landed between 6 and 14. | Κορόνες στον γύρο {r}: {h} στις 20, κάτι συνηθισμένο από τύχη. Ως τώρα, {k} από τους {r} γύρους έπεσαν ανάμεσα στο 6 και το 14. |
| `rare` | Heads in round {r}: {h} of 20. That is rare, and it was still only luck. So far, {k} of {r} rounds landed between 6 and 14. | Κορόνες στον γύρο {r}: {h} στις 20. Είναι σπάνιο, και πάλι ήταν μόνο τύχη. Ως τώρα, {k} από τους {r} γύρους έπεσαν ανάμεσα στο 6 και το 14. |

### mistakeCost

| Key | English | Greek |
|---|---|---|
| `trades` | Trades a year | Συναλλαγές τον χρόνο |
| `cost` | Cost of each trade | Κόστος κάθε συναλλαγής |
| `label` | What each person has after 5 years | Τι έχει ο καθένας μετά από 5 χρόνια |
| `patient` | Leaves it alone | Την αφήνει ήσυχη |
| `busy` | Buys and sells | Αγοράζει και πουλάει |
| `lost` | Gone to costs | Πήγαν σε κόστη |
| `same` | Without trades or without costs, both end with {hold}. | Χωρίς συναλλαγές ή χωρίς κόστη, και οι δύο καταλήγουν με {hold}. |
| `result` | After 5 years, one has {hold} and the busy one {busy}. The {gap} between them went to costs. To end level, the busy one would need to do about {x} a year better. | Μετά από 5 χρόνια, ο ένας έχει {hold} και ο δεύτερος {busy}. Η διαφορά των {gap} πήγε σε κόστη. Για να έρθει ίσα, ο δεύτερος θα έπρεπε να τα πάει περίπου {x} τον χρόνο καλύτερα. |
| `note` | Both start with €10,000, and the share rises 5% every year. Each purchase or sale counts as one trade. | Και οι δύο ξεκινούν με 10.000 € και η μετοχή ανεβαίνει 5% κάθε χρόνο. Κάθε αγορά ή πώληση μετράει ως μία συναλλαγή. |

### redFlags

| Key | English | Greek |
|---|---|---|
| `from` | Message from an unknown number | Μήνυμα από άγνωστο αριθμό |
| `start` | Tap every line that should make you stop. | Πατήστε κάθε γραμμή που πρέπει να σας σταματήσει. |
| `found` | Warning signs found: {n} of 5. {why} | Σημάδια που βρήκατε: {n} από τα 5. {why} |
| `all` | You found all 5 warning signs, and one was already enough to stop. {why} | Βρήκατε και τα 5 σημάδια, και το ένα ήταν ήδη αρκετό για να σταματήσετε. {why} |
| `lines.hello` | Hello! My name is Alex and I help people invest. | Γεια σας! Με λένε Αλέξη και βοηθώ ανθρώπους να επενδύσουν. |
| `lines.gain` | Our method earns 3% every week, guaranteed. | Η μέθοδός μας αποδίδει 3% κάθε εβδομάδα, εγγυημένα. |
| `lines.crowd` | Everyone in your town is already doing it. | Στην πόλη σας το κάνουν ήδη όλοι. |
| `lines.amount` | Most people begin with €250. | Οι περισσότεροι ξεκινούν με 250 €. |
| `lines.rush` | The last places close tonight, so decide now. | Οι τελευταίες θέσεις κλείνουν απόψε, οπότε αποφασίστε τώρα. |
| `lines.secret` | Please don’t tell your bank or your family. | Παρακαλώ μην το πείτε στην τράπεζα ή στην οικογένειά σας. |
| `lines.account` | Send the money to my personal account and I will do the rest. | Στείλτε τα χρήματα στον προσωπικό μου λογαριασμό και αναλαμβάνω εγώ τα υπόλοιπα. |
| `whys.hello` | A greeting proves nothing either way. You still don’t know who is writing. | Ένας χαιρετισμός δεν αποδεικνύει τίποτα. Δεν ξέρετε ακόμη ποιος σας γράφει. |
| `whys.gain` | Nobody can guarantee a gain. The higher the promise, the bigger the warning. | Κανείς δεν μπορεί να εγγυηθεί κέρδος. Όσο μεγαλύτερη η υπόσχεση, τόσο μεγαλύτερη η προειδοποίηση. |
| `whys.crowd` | “Everyone is doing it” replaces facts with pressure, and you can’t check it. | Το «το κάνουν όλοι» βάζει πίεση στη θέση των στοιχείων, και δεν μπορείτε να το ελέγξετε. |
| `whys.amount` | A small first amount is not one of the five signs, but scams often start small too. | Ένα μικρό αρχικό ποσό δεν είναι ένα από τα πέντε σημάδια, αλλά και οι απάτες συχνά ξεκινούν με λίγα. |
| `whys.rush` | A rush is there so that you don’t check. An honest offer can wait a day. | Η βιασύνη υπάρχει για να μην ελέγξετε. Μια έντιμη προσφορά μπορεί να περιμένει μία ημέρα. |
| `whys.secret` | Secrecy keeps away the people who would warn you. | Η μυστικότητα κρατά μακριά όσους θα σας προειδοποιούσαν. |
| `whys.account` | A licensed firm takes money in the firm’s name, not into a person’s own account. | Μια αδειοδοτημένη εταιρεία δέχεται χρήματα στο όνομα της εταιρείας, όχι στον λογαριασμό ενός ιδιώτη. |

### stockChecklist

| Key | English | Greek |
|---|---|---|
| `company` | Made-up Kettles | Επινοημένοι Βραστήρες |
| `marks.clear` | Clear | Ξεκάθαρο |
| `marks.worry` | Worrying | Ανησυχητικό |
| `marks.unknown` | Unknown | Άγνωστο |
| `points.business` | Business | Επιχείρηση |
| `points.profit` | Profit | Κέρδος |
| `points.debt` | Debt | Χρέη |
| `points.value` | P/E | P/E |
| `points.chart` | Chart | Γράφημα |
| `points.costs` | Costs | Κόστη |
| `facts.business` | Makes electric kettles and sells them in six countries. | Φτιάχνει ηλεκτρικούς βραστήρες και τους πουλάει σε έξι χώρες. |
| `facts.profit` | €4 million last year, down from €9 million the year before. | 4 εκατ. € πέρσι, από 9 εκατ. € την προηγούμενη χρονιά. |
| `facts.debt` | The page you are reading doesn’t mention it. | Η σελίδα που διαβάζετε δεν λέει τίποτα. |
| `facts.value` | 28. Two similar companies have 14 and 16. | 28. Δύο παρόμοιες εταιρείες έχουν 14 και 16. |
| `facts.chart` | Up 6% in one month, down 35% in one year. | Άνοδος 6% σε έναν μήνα, πτώση 35% σε έναν χρόνο. |
| `facts.costs` | €5 to buy and €5 to sell. The currency charge isn’t shown. | 5 € για αγορά και 5 € για πώληση. Η χρέωση συναλλάγματος δεν φαίνεται. |
| `start` | Mark each point the way you see it. Nothing is scored. | Σημειώστε κάθε σημείο όπως το βλέπετε εσείς. Δεν υπάρχει βαθμολογία. |
| `unknown` | To answer before any money moves: {list}. | Θέλουν απάντηση πριν κινηθούν χρήματα: {list}. |
| `worry` | You marked nothing as unknown. Look again at what worries you: {list}. | Δεν σημειώσατε τίποτα ως άγνωστο. Ξαναδείτε όσα σας ανησυχούν: {list}. |
| `clear` | You marked nothing as unknown or worrying. Debt and the currency charge are missing from this page, so look again. | Δεν σημειώσατε τίποτα ως άγνωστο ή ανησυχητικό. Από τη σελίδα λείπουν τα χρέη και η χρέωση συναλλάγματος, οπότε ξαναδείτε τη. |
| `going` | Points marked: {n} of 6. | Σημεία που σημειώσατε: {n} από τα 6. |

### brokerCheck

| Key | English | Greek |
|---|---|---|
| `table` | What the message says beside the regulator’s list | Τι λέει το μήνυμα, δίπλα στον κατάλογο της εποπτικής αρχής |
| `message` | In the message | Στο μήνυμα |
| `list` | In the regulator’s list | Στον κατάλογο |
| `rows.name` | Legal name | Επωνυμία |
| `rows.licence` | Licence | Άδεια |
| `rows.web` | Web address | Ιστοσελίδα |
| `rows.phone` | Phone | Τηλέφωνο |
| `firm` | Made-up Harbour Securities S.A. | Επινοημένο Λιμάνι ΑΕΠΕΥ |
| `licence` | No. 000 | Αρ. 000 |
| `same` | Matches | Ταιριάζει |
| `differs` | Different | Διαφέρει |
| `hidden` | Not checked yet | Δεν ελέγχθηκε ακόμη |
| `next.name` | 1. Find the exact legal name | 1. Βρείτε την ακριβή επωνυμία |
| `next.licence` | 2. Look it up in the list | 2. Αναζητήστε την στον κατάλογο |
| `next.web` | 3. Compare the web address | 3. Συγκρίνετε την ιστοσελίδα |
| `next.phone` | 4. Compare the phone number | 4. Συγκρίνετε το τηλέφωνο |
| `start` | A broker has written to you. Check it before you answer. | Σας έγραψε μια χρηματιστηριακή. Ελέγξτε την πριν απαντήσετε. |
| `says.name` | This is the full legal name in the message. Search for all of it, not only for a brand name. | Αυτή είναι η πλήρης επωνυμία στο μήνυμα. Αναζητήστε την ολόκληρη, όχι μόνο ένα εμπορικό όνομα. |
| `says.licence` | The name is in the list, with the same licence number. That alone does not prove who wrote to you. | Η επωνυμία υπάρχει στον κατάλογο, με τον ίδιο αριθμό άδειας. Αυτό μόνο του δεν αποδεικνύει ποιος σας έγραψε. |
| `says.web` | The web address is different. Stop: someone may be using a real firm’s name with their own website. | Η ιστοσελίδα είναι διαφορετική. Σταματήστε: κάποιος μπορεί να χρησιμοποιεί το όνομα μιας πραγματικής εταιρείας με δική του ιστοσελίδα. |
| `says.phone` | The phone number matches, but that doesn’t cancel the wrong web address. One detail that differs is enough to stop. | Το τηλέφωνο ταιριάζει, αλλά αυτό δεν αναιρεί τη λάθος ιστοσελίδα. Ένα στοιχείο που διαφέρει αρκεί για να σταματήσετε. |
| `note` | Neither the firm nor the addresses are real. | Ούτε η εταιρεία ούτε οι διευθύνσεις είναι πραγματικές. |

## Learn: the 22 pictures

These are in `src/learn/visualText.ts`. Words in `{braces}` are filled in with a number, a price or a name.

### slices

| Key | English | Greek |
|---|---|---|
| `label` | The company as 100 squares, with your part filled in | Η εταιρεία σε 100 τετράγωνα, με το μέρος σας χρωματισμένο |
| `square` | Each square is 100 of the company’s 10,000 shares. | Κάθε τετράγωνο είναι 100 από τις 10.000 μετοχές της εταιρείας. |
| `owned` | Shares you own | Μετοχές που έχετε |
| `result` | You own {n} of {all} shares: {part} of the company. Your part of its {profit} yearly profit is {yours}. | Έχετε {n} από τις {all} μετοχές: το {part} της εταιρείας. Το μερίδιό σας στο ετήσιο κέρδος των {profit} είναι {yours}. |
| `note` | The company decides how much of its profit it pays out. | Η εταιρεία αποφασίζει πόσα από τα κέρδη της μοιράζει. |

### orderBalance

| Key | English | Greek |
|---|---|---|
| `chart` | The share price after each new buyer or seller | Η τιμή της μετοχής μετά από κάθε νέο αγοραστή ή πωλητή |
| `buyers` | Buyers | Αγοραστές |
| `sellers` | Sellers | Πωλητές |
| `addBuyer` | Add a buyer | Προσθέστε αγοραστή |
| `addSeller` | Add a seller | Προσθέστε πωλητή |
| `level` | Buyers {b}, sellers {s}. The two sides are level, so the price stays at {to}. | Αγοραστές {b}, πωλητές {s}. Οι δύο πλευρές ισορροπούν, οπότε η τιμή μένει στα {to}. |
| `up` | Buyers {b}, sellers {s}. Buyers accept a higher price to get a share: it went from {from} to {to}. | Αγοραστές {b}, πωλητές {s}. Οι αγοραστές δέχονται υψηλότερη τιμή για να βρουν μετοχή: πήγε από τα {from} στα {to}. |
| `down` | Buyers {b}, sellers {s}. Sellers accept a lower price to find a buyer: it went from {from} to {to}. | Αγοραστές {b}, πωλητές {s}. Οι πωλητές δέχονται χαμηλότερη τιμή για να βρουν αγοραστή: πήγε από τα {from} στα {to}. |
| `note` | In a real market, how much each person wants to trade counts too. | Σε μια πραγματική αγορά μετράει και το πόσες μετοχές θέλει ο καθένας. |

### tradePath

| Key | English | Greek |
|---|---|---|
| `label` | The path of an order | Η διαδρομή μιας εντολής |
| `start` | Tap the first stop to send the order. | Πατήστε την πρώτη στάση για να στείλετε την εντολή. |
| `stops.you` | You | Εσείς |
| `stops.broker` | Broker | Χρηματιστηριακή |
| `stops.market` | Market | Αγορά |
| `stops.account` | Your account | Ο λογαριασμός σας |
| `says.you` | You ask to buy 1 share. The price on your screen is {seen}. | Ζητάτε να αγοράσετε 1 μετοχή. Η τιμή στην οθόνη σας είναι {seen}. |
| `says.broker` | The broker checks that you have the money, then sends your order to the market. | Η χρηματιστηριακή ελέγχει ότι έχετε τα χρήματα και μετά στέλνει την εντολή σας στην αγορά. |
| `says.market` | The market matches you with someone who is selling. The price moved a little on the way, so you pay {paid}, not {seen}. | Η αγορά σάς ταιριάζει με κάποιον που πουλάει. Η τιμή κινήθηκε λίγο στη διαδρομή, οπότε πληρώνετε {paid} και όχι {seen}. |
| `says.account` | Your account shows 1 share, and {paid} plus the broker’s charge has left it. The official handover follows a day or two later. | Ο λογαριασμός σας δείχνει 1 μετοχή και έχουν φύγει {paid} συν τη χρέωση της χρηματιστηριακής. Η επίσημη παράδοση γίνεται μία ή δύο ημέρες μετά. |

### indexBuilder

| Key | English | Greek |
|---|---|---|
| `names.giant` | Very big | Πολύ μεγάλη |
| `names.big` | Big | Μεγάλη |
| `names.medium` | Medium | Μεσαία |
| `names.small` | Small | Μικρή |
| `size` | worth €{n} million | αξίζει {n} εκατ. € |
| `weights` | How much each company counts in the index | Πόσο μετράει κάθε εταιρεία στον δείκτη |
| `index` | The index | Ο δείκτης |
| `move` | Price change | Μεταβολή τιμής |
| `empty` | The index is empty. Add a company to start it. | Ο δείκτης είναι άδειος. Προσθέστε μια εταιρεία για να ξεκινήσει. |
| `still` | No price has moved yet, so the index stands still. Its biggest company counts for {w}. | Καμία τιμή δεν έχει κινηθεί ακόμη, οπότε ο δείκτης μένει ακίνητος. Η μεγαλύτερη εταιρεία του μετράει {w}. |
| `moved` | The index moved {move}. Its biggest company counts for {w}, so that price pulls the index the most. | Ο δείκτης κινήθηκε {move}. Η μεγαλύτερη εταιρεία του μετράει {w}, οπότε η δική της τιμή τον τραβάει περισσότερο. |
| `against` | The index moved {move}, although {n} of its {all} companies went the other way. The biggest one counts for {w}. | Ο δείκτης κινήθηκε {move}, αν και {n} από τις {all} εταιρείες του πήγαν αντίθετα. Η μεγαλύτερη μετράει {w}. |
| `note` | Real indexes hold dozens or hundreds of companies. | Οι πραγματικοί δείκτες έχουν δεκάδες ή εκατοντάδες εταιρείες. |

### timeHorizon

| Key | English | Greek |
|---|---|---|
| `chart` | 20 made-up outcomes for €1,000, from poorest to best | 20 επινοημένα αποτελέσματα για 1.000 €, από το χειρότερο στο καλύτερο |
| `above` | Ends above €1,000 | Καταλήγει πάνω από 1.000 € |
| `below` | Ends below €1,000 | Καταλήγει κάτω από 1.000 € |
| `years` | Years until you need the money | Χρόνια μέχρι να χρειαστείτε τα χρήματα |
| `one` | 1 year | 1 χρόνο |
| `many` | {n} years | {n} χρόνια |
| `poorest` | Poorest | Χειρότερο |
| `best` | Best | Καλύτερο |
| `result` | After {y}, {n} of the 20 outcomes end below the €1,000 you put in. The poorest ends at {low}, the best at {high}. | Μετά από {y}, {n} από τα 20 αποτελέσματα καταλήγουν κάτω από τα 1.000 € που βάλατε. Το χειρότερο φτάνει τα {low}, το καλύτερο τα {high}. |
| `note` | Not a forecast. Each line on the chart is double the one below it. | Δεν είναι πρόβλεψη. Κάθε γραμμή στο γράφημα είναι διπλάσια από την από κάτω της. |

### bumpyRide

| Key | English | Greek |
|---|---|---|
| `chart` | The value of two investments, month by month | Η αξία δύο επενδύσεων, μήνα μήνα |
| `calm` | Calm | Ήρεμη |
| `bumpy` | Bumpy | Με σκαμπανεβάσματα |
| `month` | Month | Μήνας |
| `next` | Next month | Επόμενος μήνας |
| `start` | Both investments start at {start}. Go forward one month at a time. | Και οι δύο επενδύσεις ξεκινούν από {start}. Προχωρήστε έναν μήνα τη φορά. |
| `fallen` | Month {m}: the calm one is at {calm}, the bumpy one at {bumpy}, {fall} below its highest point so far. Would you have stayed? | Μήνας {m}: η ήρεμη είναι στα {calm} και η άλλη στα {bumpy}, {fall} κάτω από το υψηλότερο σημείο της ως τώρα. Θα είχατε μείνει; |
| `high` | Month {m}: the calm one is at {calm}, the bumpy one at {bumpy}, its highest point so far. Staying feels easy here. | Μήνας {m}: η ήρεμη είναι στα {calm} και η άλλη στα {bumpy}, το υψηλότερο σημείο της ως τώρα. Εδώ είναι εύκολο να μείνετε. |
| `end` | Both end at {end}. On the way, the bumpy one was down as much as {fall} from its highest point. The final number doesn’t show that. | Και οι δύο καταλήγουν στα {end}. Στη διαδρομή, η μία είχε πέσει ως και {fall} από το υψηλότερο σημείο της. Ο τελικός αριθμός δεν το δείχνει. |

### spread

| Key | English | Greek |
|---|---|---|
| `over` | Spread the €1,000 over | Μοιράστε τα 1.000 € σε |
| `one` | 1 company | 1 εταιρεία |
| `many` | {n} companies | {n} εταιρείες |
| `label` | Your money in each company | Τα χρήματά σας σε κάθε εταιρεία |
| `fail` | Let one company fail | Αφήστε μία να χρεοκοπήσει |
| `undo` | Undo the failure | Αναίρεση της χρεοκοπίας |
| `allInOne` | All your €1,000 is in one company. | Και τα 1.000 € είναι σε μία εταιρεία. |
| `inEach` | Your €1,000 is in {n} companies, {each} in each. | Τα 1.000 € είναι σε {n} εταιρείες, από {each} στην καθεμία. |
| `lostAll` | Your only company lost everything, and all your €1,000 went with it. | Η μοναδική σας εταιρεία έχασε όλη την αξία της, και μαζί της χάθηκαν και τα 1.000 €. |
| `lost` | One company lost everything. You lost {lost}, and {left} is left. | Μία εταιρεία έχασε όλη την αξία της. Χάσατε {lost} και σας μένουν {left}. |
| `note` | Here the other companies stay where they were. In a bad year, many can fall together. | Εδώ οι άλλες εταιρείες μένουν όπως ήταν. Σε μια κακή χρονιά μπορεί να πέσουν πολλές μαζί. |

### feeDrag

| Key | English | Greek |
|---|---|---|
| `chart` | The same amount over the years with two different yearly fees | Το ίδιο ποσό στα χρόνια με δύο διαφορετικές ετήσιες χρεώσεις |
| `line` | {fee} a year | {fee} τον χρόνο |
| `fee` | Yearly fee of the second line | Ετήσια χρέωση της δεύτερης γραμμής |
| `years` | Years | Χρόνια |
| `same` | Both lines pay the same {fee} a year, so there is no gap. Turn the fee up. | Και οι δύο γραμμές πληρώνουν το ίδιο {fee} τον χρόνο, οπότε δεν υπάρχει απόσταση. Ανεβάστε τη χρέωση. |
| `result` | After {n} years there is {more} with a fee of {low} and {less} with a fee of {high}. The higher fee cost {gap}. | Μετά από {n} χρόνια υπάρχουν {more} με χρέωση {low} και {less} με χρέωση {high}. Η μεγαλύτερη χρέωση κόστισε {gap}. |
| `note` | €10,000 growing 4% every year before fees. Real growth is never this steady. | 10.000 € που αυξάνονται 4% κάθε χρόνο πριν από τις χρεώσεις. Στην πράξη η αύξηση δεν είναι ποτέ τόσο σταθερή. |

### quoteAnatomy

| Key | English | Greek |
|---|---|---|
| `company` | Made-up Foods | Επινοημένα Τρόφιμα |
| `start` | Tap a number to see what it means. | Πατήστε έναν αριθμό για να δείτε τι σημαίνει. |
| `names.price` | Price | Τιμή |
| `names.change` | Change | Μεταβολή |
| `names.prev` | Previous close | Προηγ. κλείσιμο |
| `names.open` | Open | Άνοιγμα |
| `names.high` | High | Υψηλό |
| `names.low` | Low | Χαμηλό |
| `names.volume` | Volume | Όγκος |
| `says.price` | Price: {v} is the last amount at which a buyer and a seller agreed. | Τιμή: {v} είναι το τελευταίο ποσό στο οποίο συμφώνησαν ένας αγοραστής και ένας πωλητής. |
| `says.change` | Change: {v} compares the price now with the previous close. The share is {diff} above it. | Μεταβολή: το {v} συγκρίνει την τωρινή τιμή με το προηγούμενο κλείσιμο. Η μετοχή είναι {diff} πιο πάνω. |
| `says.prev` | Previous close: {v} was the last price of the day before. The change is measured from here. | Προηγούμενο κλείσιμο: {v} ήταν η τελευταία τιμή της προηγούμενης ημέρας. Από εδώ μετριέται η μεταβολή. |
| `says.open` | Open: {v} was the first price today. It differs from the previous close because orders gathered overnight. | Άνοιγμα: {v} ήταν η πρώτη τιμή σήμερα. Διαφέρει από το προηγούμενο κλείσιμο, γιατί στο μεταξύ μαζεύτηκαν νέες εντολές. |
| `says.high` | High: {v} is the highest price anyone paid today. | Υψηλό: {v} είναι η υψηλότερη τιμή που πλήρωσε κάποιος σήμερα. |
| `says.low` | Low: {v} is the lowest price anyone paid today. | Χαμηλό: {v} είναι η χαμηλότερη τιμή που πλήρωσε κάποιος σήμερα. |
| `says.volume` | Volume: {v} shares changed hands today. It shows how busy the day was, not where the price will go. | Όγκος: {v} μετοχές άλλαξαν χέρια σήμερα. Δείχνει πόση κίνηση είχε η ημέρα, όχι πού θα πάει η τιμή. |

### orderTypes

| Key | English | Greek |
|---|---|---|
| `chart` | The share price during the day, with your order | Η τιμή της μετοχής μέσα στην ημέρα, με την εντολή σας |
| `type` | Your order | Η εντολή σας |
| `types.market` | Market: buy | Ελεύθερη: αγορά |
| `types.limit` | Limit: buy | Οριακή: αγορά |
| `types.stop` | Stop: sell | Stop: πώληση |
| `day` | The day | Η ημέρα |
| `calm` | Ordinary day | Συνηθισμένη |
| `jump` | Day with a jump | Με άλμα στην τιμή |
| `limitAt` | Your limit | Το όριό σας |
| `stopAt` | Your stop | Το stop σας |
| `noLevel` | A market order has no price to set | Η ελεύθερη εντολή δεν έχει τιμή να ορίσετε |
| `play` | Let the price move | Αφήστε την τιμή να κινηθεί |
| `waiting.market` | You want to buy 1 share now, at the best price available. The last price was {now}. | Θέλετε να αγοράσετε 1 μετοχή τώρα, στην καλύτερη διαθέσιμη τιμή. Η τελευταία τιμή ήταν {now}. |
| `waiting.limit` | You want to buy 1 share and pay {level} at most. The last price was {now}, so the order waits. | Θέλετε να αγοράσετε 1 μετοχή και να δώσετε το πολύ {level}. Η τελευταία τιμή ήταν {now}, οπότε η εντολή περιμένει. |
| `waiting.stop` | You own 1 share and want to sell it if the price falls to {level}. The last price was {now}, so the stop waits. | Έχετε 1 μετοχή και θέλετε να πουληθεί αν η τιμή πέσει στα {level}. Η τελευταία τιμή ήταν {now}, οπότε το stop περιμένει. |
| `market` | The order went through at once, at {price}. You got the share, but you did not choose the price. | Η εντολή εκτελέστηκε αμέσως, στα {price}. Πήρατε τη μετοχή, αλλά δεν διαλέξατε την τιμή. |
| `limit` | The price came down far enough and you bought at {price}. You never pay more than your limit of {level}. | Η τιμή κατέβηκε αρκετά και αγοράσατε στα {price}. Δεν πληρώνετε ποτέ πάνω από το όριό σας, τα {level}. |
| `limitMissed` | The price never came down to {level}. The order did not go through and you own nothing. | Η τιμή δεν κατέβηκε ποτέ στα {level}. Η εντολή δεν εκτελέστηκε και δεν αγοράσατε τίποτα. |
| `stop` | The price fell to your stop at {level}, so the share was sold at the next price: {price}. | Η τιμή έπεσε στο stop σας, στα {level}, οπότε η μετοχή πουλήθηκε στην επόμενη τιμή: {price}. |
| `stopJumped` | The price jumped straight past your stop at {level}. The share was sold at {price}, {gap} lower. A stop is a trigger, not a promise. | Η τιμή προσπέρασε με άλμα το stop σας στα {level}. Η μετοχή πουλήθηκε στα {price}, {gap} πιο κάτω. Το stop είναι διακόπτης, όχι υπόσχεση. |
| `stopMissed` | The price never fell to {level}, so the stop did nothing. You still own the share. | Η τιμή δεν έπεσε ποτέ στα {level}, οπότε το stop δεν έκανε τίποτα. Έχετε ακόμη τη μετοχή. |

### twoWaysToEarn

| Key | English | Greek |
|---|---|---|
| `sold` | Price you sell at | Τιμή πώλησης |
| `dividends` | Dividends you received | Μερίσματα που πήρατε |
| `fromPrice` | From the price | Από την τιμή |
| `fromDividends` | From dividends | Από μερίσματα |
| `total` | Total | Σύνολο |
| `both` | The price rose by {p} and dividends added {d}. In total you gained {t} on the €100 you paid. | Η τιμή ανέβηκε {p} και τα μερίσματα πρόσθεσαν {d}. Συνολικά κερδίσατε {t} στα 100 € που δώσατε. |
| `saved` | The price fell by {p}, but {d} in dividends more than covered it. You still came out {t} ahead. | Η τιμή έπεσε {p}, αλλά τα {d} των μερισμάτων το κάλυψαν με το παραπάνω. Βγήκατε κερδισμένοι κατά {t}. |
| `lost` | The price fell by {p}, and {d} in dividends was not enough to cover it. In total you lost {t}. | Η τιμή έπεσε {p} και τα {d} των μερισμάτων δεν έφτασαν να το καλύψουν. Συνολικά χάσατε {t}. |
| `even` | The two parts cancel out: you ended with exactly the €100 you started with. | Τα δύο μέρη αλληλοαναιρούνται: καταλήξατε ακριβώς με τα 100 € με τα οποία ξεκινήσατε. |
| `note` | Before costs and tax. | Πριν από κόστη και φόρους. |

### priceTag

| Key | English | Greek |
|---|---|---|
| `price` | Share price | Τιμή μετοχής |
| `profit` | Yearly profit | Ετήσιο κέρδος |
| `value` | Market value | Κεφαλαιοποίηση |
| `pe` | P/E | P/E |
| `million` | €{n} million | {n} εκατ. € |
| `blocks` | Each block is one year of today’s profit. Filled blocks add up to the market value. | Κάθε τετράγωνο είναι ένας χρόνος με το σημερινό κέρδος. Τα γεμάτα τετράγωνα κάνουν την κεφαλαιοποίηση. |
| `result` | The whole company is priced at {value}. That is {pe} times its yearly profit, so its P/E is {pe}. | Ολόκληρη η εταιρεία αποτιμάται σε {value}. Είναι {pe} φορές το ετήσιο κέρδος της, άρα το P/E είναι {pe}. |
| `thin` | The whole company is priced at {value}. Its P/E is {pe}, and it is this high mostly because the profit is so small. | Ολόκληρη η εταιρεία αποτιμάται σε {value}. Το P/E είναι {pe}, και είναι τόσο υψηλό κυρίως επειδή το κέρδος είναι πολύ μικρό. |
| `none` | The company makes no profit, so the P/E is left blank. Buyers and sellers still price it at {value}. | Η εταιρεία δεν έχει κέρδος, οπότε το P/E μένει κενό. Αγοραστές και πωλητές την αποτιμούν ακόμη σε {value}. |
| `note` | The company has 10 million shares. | Η εταιρεία έχει 10 εκατομμύρια μετοχές. |

### chartAnatomy

| Key | English | Greek |
|---|---|---|
| `chart` | The closing price of a made-up share | Η τιμή κλεισίματος μιας επινοημένης μετοχής |
| `period` | Period | Διάστημα |
| `month` | 1 month | 1 μήνας |
| `year` | 1 year | 1 χρόνος |
| `pins.dates` | Dates | Ημερομηνίες |
| `pins.scale` | Price scale | Κλίμακα τιμών |
| `pins.high` | Highest | Υψηλότερο |
| `pins.low` | Lowest | Χαμηλότερο |
| `pins.last` | Latest close | Τελευταίο κλείσιμο |
| `fell` | Seen over one month, the share fell {pct}. Tap the pins in order. | Σε διάστημα ενός μήνα, η μετοχή έπεσε {pct}. Πατήστε τις πινέζες με τη σειρά. |
| `rose` | Seen over one year, the same share rose {pct}. Only the period changed. | Σε διάστημα ενός χρόνου, η ίδια μετοχή ανέβηκε {pct}. Άλλαξε μόνο το διάστημα. |
| `says.dates` | The dates run along the bottom, oldest on the left. This view goes from {from} to {to}. | Οι ημερομηνίες είναι κάτω, με την παλαιότερη αριστερά. Αυτή η προβολή πάει από {from} έως {to}. |
| `says.scale` | The price scale is on the right, here from {from} to {to}. Check it first: a narrow scale makes small moves look big. | Η κλίμακα τιμών είναι δεξιά, εδώ από {from} έως {to}. Δείτε την πρώτη: μια στενή κλίμακα κάνει τις μικρές κινήσεις να φαίνονται μεγάλες. |
| `says.high` | The highest close in this view was {v}, on {d}. | Το υψηλότερο κλείσιμο σε αυτή την προβολή ήταν {v}, στις {d}. |
| `says.low` | The lowest close in this view was {v}, on {d}. | Το χαμηλότερο κλείσιμο σε αυτή την προβολή ήταν {v}, στις {d}. |
| `says.last` | The latest close was {v}, on {d}. The chart stops here. It has no part that shows tomorrow. | Το τελευταίο κλείσιμο ήταν {v}, στις {d}. Το γράφημα σταματά εδώ. Δεν έχει μέρος που να δείχνει το αύριο. |

### candleBuilder

| Key | English | Greek |
|---|---|---|
| `chart` | One day drawn as a candle | Μία ημέρα σχεδιασμένη ως κερί |
| `open` | Open | Άνοιγμα |
| `high` | High | Υψηλό |
| `low` | Low | Χαμηλό |
| `close` | Close | Κλείσιμο |
| `up` | ▲ The day went up, from {o} to {c}, so the body is hollow. During the day the price touched {l} and {h}. | ▲ Η ημέρα ήταν ανοδική, από {o} σε {c}, οπότε το σώμα είναι άδειο. Μέσα στην ημέρα η τιμή άγγιξε τα {l} και τα {h}. |
| `down` | ▼ The day went down, from {o} to {c}, so the body is filled. During the day the price touched {l} and {h}. | ▼ Η ημέρα ήταν πτωτική, από {o} σε {c}, οπότε το σώμα είναι γεμάτο. Μέσα στην ημέρα η τιμή άγγιξε τα {l} και τα {h}. |
| `swing` | Long wicks, small body: the price travelled between {l} and {h}, but it closed almost where it opened. | Μακριά φιτίλια, μικρό σώμα: η τιμή κινήθηκε ανάμεσα στα {l} και τα {h}, αλλά έκλεισε σχεδόν εκεί που άνοιξε. |
| `flat` | The day opened and closed at {o}, so the body is just a line. During the day the price touched {l} and {h}. | Η ημέρα άνοιξε και έκλεισε στα {o}, οπότε το σώμα είναι απλώς μια γραμμή. Μέσα στην ημέρα η τιμή άγγιξε τα {l} και τα {h}. |
| `note` | The high can’t be below the open or the close, and the low can’t be above them. | Το υψηλό δεν μπορεί να είναι κάτω από το άνοιγμα ή το κλείσιμο, ούτε το χαμηλό πάνω από αυτά. |

### averageSmoother

| Key | English | Greek |
|---|---|---|
| `chart` | A price and its average over 100 days | Μια τιμή και ο μέσος όρος της σε 100 ημέρες |
| `price` | Price | Τιμή |
| `average` | {n}-day average | Μέσος όρος {n} ημερών |
| `days` | Days in the average | Ημέρες στον μέσο όρο |
| `day` | Day {n} | Ημέρα {n} |
| `one` | 1 day | 1 ημέρα |
| `many` | {n} days | {n} ημέρες |
| `result` | The price turned down on day {p} (pin 1). Its {n}-day average turned on day {a} (pin 2), {late} later. | Η τιμή γύρισε προς τα κάτω την ημέρα {p} (πινέζα 1). Ο μέσος όρος {n} ημερών γύρισε την ημέρα {a} (πινέζα 2), {late} αργότερα. |

### momentumGauge

| Key | English | Greek |
|---|---|---|
| `gauge` | The RSI on a scale from 0 to 100 | Ο RSI σε κλίμακα από 0 έως 100 |
| `days` | The last 14 days. Tap a day to switch it between up and down. | Οι τελευταίες 14 ημέρες. Πατήστε μια ημέρα για να την αλλάξετε από άνοδο σε πτώση. |
| `up` | Day {n}: up | Ημέρα {n}: άνοδος |
| `down` | Day {n}: down | Ημέρα {n}: πτώση |
| `add` | Add one more rising day | Προσθέστε άλλη μια ανοδική ημέρα |
| `middle` | Days that rose: {up} of 14. The RSI is {rsi}, between the two zones. The price is {price}. | Ανοδικές ημέρες: {up} από τις 14. Ο RSI είναι {rsi}, ανάμεσα στις δύο ζώνες. Η τιμή είναι {price}. |
| `high` | Days that rose: {up} of 14. The RSI is {rsi}, in the zone above 70 called “overbought”. The price is {price}. | Ανοδικές ημέρες: {up} από τις 14. Ο RSI είναι {rsi}, στην υπεραγορασμένη ζώνη πάνω από το 70. Η τιμή είναι {price}. |
| `low` | Days that rose: {up} of 14. The RSI is {rsi}, in the zone below 30 called “oversold”. The price is {price}. | Ανοδικές ημέρες: {up} από τις 14. Ο RSI είναι {rsi}, στην υπερπωλημένη ζώνη κάτω από το 30. Η τιμή είναι {price}. |
| `stays` | The price rose again, to {price}, and the RSI is still above 70, at {rsi}. Being in the zone did not stop the climb. | Η τιμή ανέβηκε ξανά, στα {price}, και ο RSI είναι ακόμη πάνω από το 70, στο {rsi}. Η ζώνη δεν σταμάτησε την άνοδο. |
| `note` | Every day here moves by the same €0.50. Real days differ, and RSI counts their size too. | Κάθε ημέρα εδώ κινείται κατά τα ίδια 0,50 €. Οι πραγματικές ημέρες διαφέρουν και ο RSI μετράει και το μέγεθός τους. |

### bandStretch

| Key | English | Greek |
|---|---|---|
| `chart` | A price with its Bollinger Bands over 60 days | Μια τιμή με τις ζώνες Bollinger της σε 60 ημέρες |
| `price` | Price | Τιμή |
| `bands` | Between the bands | Ανάμεσα στις ζώνες |
| `outside` | Closed outside | Έκλεισε έξω |
| `wild` | The made-up price | Η επινοημένη τιμή |
| `level.calm` | Calm | Ήρεμη |
| `level.lively` | Lively | Ζωηρή |
| `level.wild` | Wild | Έντονη |
| `result` | The bands are {w} apart on the last day. On day {d}, a close {x} away from the average was enough to be outside. | Οι ζώνες απέχουν {w} την τελευταία ημέρα. Την ημέρα {d}, ένα κλείσιμο {x} μακριά από τον μέσο όρο έφτασε για να βρεθεί έξω. |
| `note` | Outside a band means unusual. It is not a reason to buy or sell. | Έξω από μια ζώνη σημαίνει ασυνήθιστο. Δεν είναι λόγος για αγορά ή πώληση. |

### coinToss

| Key | English | Greek |
|---|---|---|
| `coins` | The 20 tosses of this round | Οι 20 ρίψεις αυτού του γύρου |
| `heads` | H | Κ |
| `tails` | T | Γ |
| `key` | H is heads, T is tails. | Κ είναι κορόνα, Γ είναι γράμματα. |
| `chart` | How many rounds gave each number of heads | Πόσοι γύροι έφεραν κάθε αριθμό από κορόνες |
| `axis` | Heads in a round of 20. The shaded part, 6 to 14, is ordinary luck. | Κορόνες σε έναν γύρο των 20. Το σκιασμένο μέρος, 6 έως 14, είναι συνηθισμένη τύχη. |
| `toss` | Toss 20 times | Ρίξτε 20 φορές |
| `many` | Do 10 rounds at once | Κάντε 10 γύρους μαζί |
| `start` | Toss the coin 20 times and count the heads. | Ρίξτε το νόμισμα 20 φορές και μετρήστε τις κορόνες. |
| `ordinary` | Heads in round {r}: {h} of 20, which is ordinary luck. So far, {k} of {r} rounds landed between 6 and 14. | Κορόνες στον γύρο {r}: {h} στις 20, κάτι συνηθισμένο από τύχη. Ως τώρα, {k} από τους {r} γύρους έπεσαν ανάμεσα στο 6 και το 14. |
| `rare` | Heads in round {r}: {h} of 20. That is rare, and it was still only luck. So far, {k} of {r} rounds landed between 6 and 14. | Κορόνες στον γύρο {r}: {h} στις 20. Είναι σπάνιο, και πάλι ήταν μόνο τύχη. Ως τώρα, {k} από τους {r} γύρους έπεσαν ανάμεσα στο 6 και το 14. |

### mistakeCost

| Key | English | Greek |
|---|---|---|
| `trades` | Trades a year | Συναλλαγές τον χρόνο |
| `cost` | Cost of each trade | Κόστος κάθε συναλλαγής |
| `label` | What each person has after 5 years | Τι έχει ο καθένας μετά από 5 χρόνια |
| `patient` | Leaves it alone | Την αφήνει ήσυχη |
| `busy` | Buys and sells | Αγοράζει και πουλάει |
| `lost` | Gone to costs | Πήγαν σε κόστη |
| `same` | Without trades or without costs, both end with {hold}. | Χωρίς συναλλαγές ή χωρίς κόστη, και οι δύο καταλήγουν με {hold}. |
| `result` | After 5 years, one has {hold} and the busy one {busy}. The {gap} between them went to costs. To end level, the busy one would need to do about {x} a year better. | Μετά από 5 χρόνια, ο ένας έχει {hold} και ο δεύτερος {busy}. Η διαφορά των {gap} πήγε σε κόστη. Για να έρθει ίσα, ο δεύτερος θα έπρεπε να τα πάει περίπου {x} τον χρόνο καλύτερα. |
| `note` | Both start with €10,000, and the share rises 5% every year. Each purchase or sale counts as one trade. | Και οι δύο ξεκινούν με 10.000 € και η μετοχή ανεβαίνει 5% κάθε χρόνο. Κάθε αγορά ή πώληση μετράει ως μία συναλλαγή. |

### redFlags

| Key | English | Greek |
|---|---|---|
| `from` | Message from an unknown number | Μήνυμα από άγνωστο αριθμό |
| `start` | Tap every line that should make you stop. | Πατήστε κάθε γραμμή που πρέπει να σας σταματήσει. |
| `found` | Warning signs found: {n} of 5. {why} | Σημάδια που βρήκατε: {n} από τα 5. {why} |
| `all` | You found all 5 warning signs, and one was already enough to stop. {why} | Βρήκατε και τα 5 σημάδια, και το ένα ήταν ήδη αρκετό για να σταματήσετε. {why} |
| `lines.hello` | Hello! My name is Alex and I help people invest. | Γεια σας! Με λένε Αλέξη και βοηθώ ανθρώπους να επενδύσουν. |
| `lines.gain` | Our method earns 3% every week, guaranteed. | Η μέθοδός μας αποδίδει 3% κάθε εβδομάδα, εγγυημένα. |
| `lines.crowd` | Everyone in your town is already doing it. | Στην πόλη σας το κάνουν ήδη όλοι. |
| `lines.amount` | Most people begin with €250. | Οι περισσότεροι ξεκινούν με 250 €. |
| `lines.rush` | The last places close tonight, so decide now. | Οι τελευταίες θέσεις κλείνουν απόψε, οπότε αποφασίστε τώρα. |
| `lines.secret` | Please don’t tell your bank or your family. | Παρακαλώ μην το πείτε στην τράπεζα ή στην οικογένειά σας. |
| `lines.account` | Send the money to my personal account and I will do the rest. | Στείλτε τα χρήματα στον προσωπικό μου λογαριασμό και αναλαμβάνω εγώ τα υπόλοιπα. |
| `whys.hello` | A greeting proves nothing either way. You still don’t know who is writing. | Ένας χαιρετισμός δεν αποδεικνύει τίποτα. Δεν ξέρετε ακόμη ποιος σας γράφει. |
| `whys.gain` | Nobody can guarantee a gain. The higher the promise, the bigger the warning. | Κανείς δεν μπορεί να εγγυηθεί κέρδος. Όσο μεγαλύτερη η υπόσχεση, τόσο μεγαλύτερη η προειδοποίηση. |
| `whys.crowd` | “Everyone is doing it” replaces facts with pressure, and you can’t check it. | Το «το κάνουν όλοι» βάζει πίεση στη θέση των στοιχείων, και δεν μπορείτε να το ελέγξετε. |
| `whys.amount` | A small first amount is not one of the five signs, but scams often start small too. | Ένα μικρό αρχικό ποσό δεν είναι ένα από τα πέντε σημάδια, αλλά και οι απάτες συχνά ξεκινούν με λίγα. |
| `whys.rush` | A rush is there so that you don’t check. An honest offer can wait a day. | Η βιασύνη υπάρχει για να μην ελέγξετε. Μια έντιμη προσφορά μπορεί να περιμένει μία ημέρα. |
| `whys.secret` | Secrecy keeps away the people who would warn you. | Η μυστικότητα κρατά μακριά όσους θα σας προειδοποιούσαν. |
| `whys.account` | A licensed firm takes money in the firm’s name, not into a person’s own account. | Μια αδειοδοτημένη εταιρεία δέχεται χρήματα στο όνομα της εταιρείας, όχι στον λογαριασμό ενός ιδιώτη. |

### stockChecklist

| Key | English | Greek |
|---|---|---|
| `company` | Made-up Kettles | Επινοημένοι Βραστήρες |
| `marks.clear` | Clear | Ξεκάθαρο |
| `marks.worry` | Worrying | Ανησυχητικό |
| `marks.unknown` | Unknown | Άγνωστο |
| `points.business` | Business | Επιχείρηση |
| `points.profit` | Profit | Κέρδος |
| `points.debt` | Debt | Χρέη |
| `points.value` | P/E | P/E |
| `points.chart` | Chart | Γράφημα |
| `points.costs` | Costs | Κόστη |
| `facts.business` | Makes electric kettles and sells them in six countries. | Φτιάχνει ηλεκτρικούς βραστήρες και τους πουλάει σε έξι χώρες. |
| `facts.profit` | €4 million last year, down from €9 million the year before. | 4 εκατ. € πέρσι, από 9 εκατ. € την προηγούμενη χρονιά. |
| `facts.debt` | The page you are reading doesn’t mention it. | Η σελίδα που διαβάζετε δεν λέει τίποτα. |
| `facts.value` | 28. Two similar companies have 14 and 16. | 28. Δύο παρόμοιες εταιρείες έχουν 14 και 16. |
| `facts.chart` | Up 6% in one month, down 35% in one year. | Άνοδος 6% σε έναν μήνα, πτώση 35% σε έναν χρόνο. |
| `facts.costs` | €5 to buy and €5 to sell. The currency charge isn’t shown. | 5 € για αγορά και 5 € για πώληση. Η χρέωση συναλλάγματος δεν φαίνεται. |
| `start` | Mark each point the way you see it. Nothing is scored. | Σημειώστε κάθε σημείο όπως το βλέπετε εσείς. Δεν υπάρχει βαθμολογία. |
| `unknown` | To answer before any money moves: {list}. | Θέλουν απάντηση πριν κινηθούν χρήματα: {list}. |
| `worry` | You marked nothing as unknown. Look again at what worries you: {list}. | Δεν σημειώσατε τίποτα ως άγνωστο. Ξαναδείτε όσα σας ανησυχούν: {list}. |
| `clear` | You marked nothing as unknown or worrying. Debt and the currency charge are missing from this page, so look again. | Δεν σημειώσατε τίποτα ως άγνωστο ή ανησυχητικό. Από τη σελίδα λείπουν τα χρέη και η χρέωση συναλλάγματος, οπότε ξαναδείτε τη. |
| `going` | Points marked: {n} of 6. | Σημεία που σημειώσατε: {n} από τα 6. |

### brokerCheck

| Key | English | Greek |
|---|---|---|
| `table` | What the message says beside the regulator’s list | Τι λέει το μήνυμα, δίπλα στον κατάλογο της εποπτικής αρχής |
| `message` | In the message | Στο μήνυμα |
| `list` | In the regulator’s list | Στον κατάλογο |
| `rows.name` | Legal name | Επωνυμία |
| `rows.licence` | Licence | Άδεια |
| `rows.web` | Web address | Ιστοσελίδα |
| `rows.phone` | Phone | Τηλέφωνο |
| `firm` | Made-up Harbour Securities S.A. | Επινοημένο Λιμάνι ΑΕΠΕΥ |
| `licence` | No. 000 | Αρ. 000 |
| `same` | Matches | Ταιριάζει |
| `differs` | Different | Διαφέρει |
| `hidden` | Not checked yet | Δεν ελέγχθηκε ακόμη |
| `next.name` | 1. Find the exact legal name | 1. Βρείτε την ακριβή επωνυμία |
| `next.licence` | 2. Look it up in the list | 2. Αναζητήστε την στον κατάλογο |
| `next.web` | 3. Compare the web address | 3. Συγκρίνετε την ιστοσελίδα |
| `next.phone` | 4. Compare the phone number | 4. Συγκρίνετε το τηλέφωνο |
| `start` | A broker has written to you. Check it before you answer. | Σας έγραψε μια χρηματιστηριακή. Ελέγξτε την πριν απαντήσετε. |
| `says.name` | This is the full legal name in the message. Search for all of it, not only for a brand name. | Αυτή είναι η πλήρης επωνυμία στο μήνυμα. Αναζητήστε την ολόκληρη, όχι μόνο ένα εμπορικό όνομα. |
| `says.licence` | The name is in the list, with the same licence number. That alone does not prove who wrote to you. | Η επωνυμία υπάρχει στον κατάλογο, με τον ίδιο αριθμό άδειας. Αυτό μόνο του δεν αποδεικνύει ποιος σας έγραψε. |
| `says.web` | The web address is different. Stop: someone may be using a real firm’s name with their own website. | Η ιστοσελίδα είναι διαφορετική. Σταματήστε: κάποιος μπορεί να χρησιμοποιεί το όνομα μιας πραγματικής εταιρείας με δική του ιστοσελίδα. |
| `says.phone` | The phone number matches, but that doesn’t cancel the wrong web address. One detail that differs is enough to stop. | Το τηλέφωνο ταιριάζει, αλλά αυτό δεν αναιρεί τη λάθος ιστοσελίδα. Ένα στοιχείο που διαφέρει αρκεί για να σταματήσετε. |
| `note` | Neither the firm nor the addresses are real. | Ούτε η εταιρεία ούτε οι διευθύνσεις είναι πραγματικές. |
