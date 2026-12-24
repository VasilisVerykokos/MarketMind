// English interface text. el.ts must provide the same keys (enforced by the Dict type).
import type { NoiseLeans, ReadLabel, Strength, Verdict } from '../utils/read';

export const en = {
    locale: 'en-US',
    common: {
        // When a signal fired; on stale data "today" would be false, so count from the end of the data instead
        ago: (sessions: number, stale: boolean) => stale
            ? (sessions === 0 ? 'on the last day of data' : sessions === 1 ? '1 trading day before the last day of data' : `${sessions} trading days before the last day of data`)
            : (sessions === 0 ? 'today' : sessions === 1 ? '1 trading day ago' : `${sessions} trading days ago`),
        skipToRead: 'Skip to the read',
        skipToMain: 'Skip to main content',
        appName: 'MarketMind',
        notAdvice: 'Not financial advice.',
        close: 'Close',
        cancel: 'Cancel',
        dismiss: 'Dismiss message',
        loading: 'Loading price data…',
        loadingPage: 'Opening the page…',
        pageFailed: "This page didn't load. Check your connection and try again.",
        reload: 'Reload the page',
        opensNewTab: '(opens in a new tab)',
        sessions: (n: number) => `${n} trading ${n === 1 ? 'day' : 'days'}`,
    },
    header: {
        searchPlaceholder: 'Search stocks…',
        searchLabel: 'Search stocks by symbol or company name',
        searchHint: 'Press / to search',
        openWatchlist: 'Open watchlist',
        watchlistButton: 'Watchlist',
        apiKeyButton: 'API key',
        addApiKey: 'Add API key',
        apiKeySaved: 'API key saved. Change API key',
        apiKeySavedTitle: 'API key saved. Click to change it',
        apiKeyMissingTitle: 'Add a Twelve Data API key to load live prices',
        importCsv: 'Import CSV',
        importTitle: 'Import a CSV exported from Investing.com',
        reload: (name: string) => `Reload ${name} prices`,
        language: 'Language',
        watch: (name: string) => `Watch ${name}`,
        addToWatchlist: 'Add to watchlist',
        removeFromWatchlist: 'Remove from watchlist',
    },
    markers: {
        label: 'Signals on chart',
        all: 'All',
        capped: (shown: number, total: number) => `Latest ${shown} of ${total} signals shown`,
    },
    tabs: { label: 'Main menu', learn: 'Learn', overview: 'Stock', signals: 'Signals', advanced: 'Advanced' },
    // A finance word's popover
    term: { lesson: 'Open the lesson' },
    search: {
        listLabel: 'Matching stocks',
        noMatch: (q: string) => `No stocks match "${q}". Try the ticker symbol, e.g. AAPL.`,
        failed: 'Search failed. Try again.',
        clear: 'Clear search',
        otherExchanges: 'Other exchanges: usually need a paid Twelve Data plan',
    },
    range: {
        label: 'Date range',
        presets: { '1M': '1M', '3M': '3M', '6M': '6M', '1Y': '1Y', all: 'All' },
        titles: { '1M': 'Last month', '3M': 'Last 3 months', '6M': 'Last 6 months', '1Y': 'Last year', all: 'All loaded data' },
        tooShort: 'Not enough data loaded for this range',
    },
    price: {
        sincePrevious: 'since previous close',
        overRange: 'over this range',
        open: 'Open',
        high: 'High',
        low: 'Low',
        volume: 'Volume',
        asOf: (date: string) => `Last close ${date}`,
        stale: (days: number) => `${days} days ago, so this is not today's picture`,
        fromFile: (name: string) => `From ${name}`,
    },
    read: {
        heading: 'What the indicators show',
        // Evidence first: how much today's read is worth on this stock. The count comes second.
        // On stale data "Today's" would contradict the data-age line, so it becomes "The latest"
        headline: (strength: Strength, stale: boolean) => ({
            quiet: 'None of the 6 indicators has a recent signal',
            tooFew: `Too few past signals to judge ${stale ? 'the latest' : "today's"} indicators on this stock`,
            little: `${stale ? 'The latest' : "Today's"} indicators don't tell you much about this stock`,
            some: `${stale ? 'The latest' : "Today's"} indicators have done a bit better than chance on this stock`,
        })[strength],
        count: (label: ReadLabel, up: number, down: number) =>
            label === 'quiet' ? 'None of the 6 indicators has a recent signal'
                : label === 'mixed' ? `The indicators are split: ${up} up, ${down} down`
                    : up > down ? `${up} of 6 indicators ${up === 1 ? 'points' : 'point'} up`
                        : `${down} of 6 indicators ${down === 1 ? 'points' : 'point'} down`,
        // "No more often" holds for both "about the same" and "worse", so it never contradicts a card
        because: (better: boolean): string => better
            ? 'Their past signals on this stock were right a bit more often than normal odds, though that is no forecast.'
            : 'Their past signals on this stock were right no more often than normal odds.',
        counts: (up: number, down: number, none: number) =>
            `${up} up · ${down} down · ${none} with no recent signal`,
        // Something to watch for next time, without saying what to do. `now` says where it stands today, so "turned up" isn't read as "still up"
        // `onLast`: the split began on the last row, where "since <that day>" reads as a span that hasn't happened
        lastChange: (dir: 'up' | 'down', date: string, now: { label: 'mixed' | 'quiet'; since: string; onLast: boolean } | null) =>
            `The read turned ${dir} on ${date}${now === null ? ` and still points ${dir}.`
                : now.onLast ? (now.label === 'mixed' ? ' and was split on the last day of data.' : ' and had no recent signals on the last day of data.')
                    : now.label === 'mixed' ? `; it has been split since ${now.since}.` : `; no recent signals since ${now.since}.`}`,
        caution: 'Indicators describe what the price has done. No tool can predict prices.',
        howItWorks: 'How this works',
        seeHistory: 'See how the read has changed',
        tallyLabel: (up: number, down: number, none: number) => `${up} up, ${down} down, ${none} neutral`,
    },
    stance: { buy: 'Leans up', sell: 'Leans down', neutral: 'No recent signal' },
    families: { trend: 'Trend', momentum: 'Momentum', volatility: 'Volatility', volume: 'Volume' },
    indicators: {
        sma: { name: 'SMA 20', full: '20-day moving average' },
        macd: { name: 'MACD', full: 'Moving average convergence divergence' },
        rsi: { name: 'RSI 14', full: 'Relative strength index' },
        stochastic: { name: 'Stochastic', full: 'Stochastic oscillator (14,\u00a03)' },
        bollinger: { name: 'Bollinger', full: 'Bollinger Bands (20,\u00a02)' },
        obv: { name: 'OBV', full: 'On-balance volume' },
    },
    why: {
        notEnough: 'Not enough data yet for this indicator.',
        sma: {
            buy: (when: string) => `Price crossed above its 20-day average ${when}.`,
            sell: (when: string) => `Price crossed below its 20-day average ${when}.`,
            above: 'Price is above its 20-day average, with no crossing in the last 10 trading days.',
            below: 'Price is below its 20-day average, with no crossing in the last 10 trading days.',
        },
        macd: {
            buy: (when: string) => `MACD crossed above its signal line ${when}: short-term momentum picked up.`,
            sell: (when: string) => `MACD crossed below its signal line ${when}: short-term momentum slowed.`,
            above: 'MACD is above its signal line, with no crossing in the last 10 trading days.',
            below: 'MACD is below its signal line, with no crossing in the last 10 trading days.',
        },
        rsi: {
            buy: (when: string) => `RSI rose back above 30 ${when} after an oversold stretch: selling pressure eased.`,
            sell: (when: string) => `RSI fell back below 70 ${when} after an overbought stretch: buying pressure eased.`,
            normal: (v: string) => `RSI is ${v}, inside the usual 30–70 range.`,
            high: (v: string) => `RSI is ${v}, above 70: often called overbought.`,
            low: (v: string) => `RSI is ${v}, below 30: often called oversold.`,
        },
        stochastic: {
            buy: (when: string) => `Stochastic rose back above 20 ${when}: price lifted off the bottom of its recent range.`,
            sell: (when: string) => `Stochastic fell back below 80 ${when}: price slipped from the top of its recent range.`,
            position: (v: string) => `Price sits at ${v}% of its 14-day range.`,
        },
        bollinger: {
            touchLower: (when: string) => `Price touched the lower band ${when} and held above it.`,
            breakUpper: (when: string) => `Price broke above the upper band ${when}: an unusually strong move up.`,
            touchUpper: (when: string) => `Price touched the upper band ${when} and pulled back.`,
            breakLower: (when: string) => `Price broke below the lower band ${when}: an unusually strong move down.`,
            inside: 'Price is moving inside its usual range.',
        },
        obv: {
            buy: (when: string) => `Volume flow turned up ${when}: more shares traded on up days.`,
            sell: (when: string) => `Volume flow turned down ${when}: more shares traded on down days.`,
            flat: 'No clear change in volume flow lately.',
        },
    },
    record: {
        right: (share: string) => `Right ${share}`,
        baseline: (p: string) => `normal odds\u00a0${p}`,
        signals: (n: number) => `${n} ${n === 1 ? 'signal' : 'signals'}`,
        verdict: { better: 'A bit better than usual', same: 'About the same as usual', worse: 'Worse than usual' },
        // Tail on a leaning card whose record hasn't beaten normal odds; "worse" is a measured result, not noise.
        // "same" is dropped from the cards when noiseNote says it once above them.
        tail: {
            same: ', so treat it as noise here',
            worse: ": wrong more often than chance here. That isn't a signal to do the opposite.",
        },
        // Counts by direction, so a 2 up / 2 down read isn't called "one way"; "haven't beaten" covers "same" and "worse" alike
        noiseNote: ({ n, up, down, leaning }: NoiseLeans) => {
            const parts = [up && `${up} up`, down && `${down} down`].filter(Boolean).join(', ');
            return n === leaning
                ? `${n} indicators lean ${up && down ? `(${parts})` : up ? 'up' : 'down'}, but none has beaten normal odds on this stock, so those leans tell you little.`
                : `${n} of the ${leaning} leaning indicators (${parts}) haven't beaten normal odds on this stock, so those leans tell you little.`;
        },
        // The record bar's key: the same three words in the ⓘ text and the track-record answer
        barKey: { label: 'On each bar', tick: 'normal odds', band: 'what chance alone gives', dot: "this indicator's record" },
        whatIsNormal: (name: string) => `What are normal odds for ${name}?`,
        tooFew: (n: number) => `${n} past ${n === 1 ? 'signal' : 'signals'}: too few to judge`,
        period: (from: string, to: string) => `Track records count signals from ${from} to ${to}, each checked 5 trading days later.`,
        title: 'Track record',
        // The 5 trading days are said once, in `period`, which follows this sentence on Signals
        explain: 'How often the price moved the way past signals pointed, next to how often it moved that way on any day.',
    },
    readings: {
        heading: 'The six readings',
        columns: { reading: 'Reading', now: 'Now', range: 'On its usual range', says: 'Signal' },
        intro: "The shaded band is each reading's [[usual-range|usual range]] on this stock: where it was on 8 of 10 days over the last year. Outside it means unusual, not good or bad.",
        // Counts only the readings that have a usual range (`total`)
        headline: (n: number, total: number): string => {
            const words = ['None', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'];
            const all = words[total].toLowerCase();
            return total === 0 ? 'Too little price history to say what is usual here'
                : n === 0 ? (total === 1 ? 'The one reading we can judge is in its usual range' : `All ${all} readings are in their usual range`)
                    : n === total ? (total === 1 ? 'The one reading we can judge is outside its usual range' : `All ${all} readings are outside their usual range`)
                        : `${words[n]} of ${all} readings ${n === 1 ? 'is outside its' : 'are outside their'} usual range`;
        },
        now: 'Now',
        usual: (low: string, high: string) => `Usually ${low} to ${high}`,
        above: 'Above usual',
        below: 'Below usual',
        inside: 'In its usual range',
        tooShort: 'Too little history for a usual range',
        names: {
            sma: 'Price against its average',
            macd: 'Trend strength',
            rsi: 'Speed of the move',
            stochastic: 'Place in its recent range',
            bollinger: 'How stretched the price is',
            obv: 'Buying and selling flow',
        },
        what: {
            sma: 'How far the price is above (+) or below (−) its [[moving-average|average]] of the last 20 trading days. Above it, the recent direction has been up.',
            macd: 'The gap between a fast and a slow [[moving-average|moving average]], in price units. Above zero, the last weeks have been stronger than the ones before.',
            rsi: 'Compares the size of recent rises and falls, from 0 to 100. Above 70 the price has risen fast; below 30 it has fallen fast.',
            stochastic: 'Where the price sits between the lowest and highest price of the last 14 trading days. 0 is the bottom, 100 is the top.',
            bollinger: 'Where the price sits between two bands that widen when it moves a lot. 0 is the lower band, 1 is the upper band.',
            obv: 'Shares traded on up days minus shares traded on down days, over the last 5 trading days. A plus means more [[volume|volume]] on the up days.',
        },
    },
    pins: {
        heading: 'What the numbers on the chart show',
        fall: 'The biggest fall',
        fallText: (pct: string, from: string, to: string) => `The price fell ${pct} from its high on ${from} to its low on ${to}.`,
        above: 'The longest run above its average',
        aboveText: (days: number, from: string, to: string) => `For ${days} trading days, ${from} to ${to}, it closed above its 20-day [[moving-average|average]].`,
        signal: (name: string) => `The latest ${name} signal`,
        signalText: (reason: string, date: string) => `${reason}, on ${date}.`,
    },
    overview: {
        // Cards inside the band have no bar, so the definition can't lean on one
        normalOdds: "Normal odds: how often this stock's price moved the signalled way over any 5 trading days, signal or not. A record within what chance alone gives for this many signals reads \"About the same as usual\": its signals added little here. Only records outside that range get a bar, where the tick is normal odds, the shaded band is what chance alone gives and the dot is this indicator's record.",
        chartLabel: (name: string) => `Price chart with ${name}`,
        dragToZoom: 'Scroll to zoom · drag to pick dates',
        showOnChart: 'Show on chart',
        shownOnChart: 'Shown on chart',
        signalUp: 'Up signal',
        signalDown: 'Down signal',
        price: 'Price',
        // The grey companion line under Stochastic and MACD
        legend: { stochD: '%D (3-day average)', macdSignal: 'Signal line' },
        // Under the legend, so the markers carry their record even when the card has scrolled away (phones)
        chartRecord: (name: string, verdict: Verdict | null, hit: string, n: number, base: string) => verdict === null
            ? `${name}: ${n} past ${n === 1 ? 'signal' : 'signals'}, too few to judge`
            : `${name}'s past signals: right ${hit} of ${n}, normal odds ${base}: ${{ better: 'a bit better than usual', same: 'about the same as usual', worse: 'worse than usual' }[verdict]}.`,
        chartSummary: (indicator: string, from: string, to: string, start: string, end: string, change: string, low: string, high: string, ups: number, downs: number) =>
            `Closing price from ${start} on ${from} to ${end} on ${to}, a change of ${change}. Lowest ${low}, highest ${high}. ${indicator}: ${ups} up and ${downs} down signals in this period.`,
    },
    signals: {
        stripHeading: 'The read over the last 10 trading days',
        stripHint: 'Each day counts the six indicators as they stood on that day.',
        changes: (n: number, days: number) => n === 0
            ? `The read didn't change direction in the last ${days} trading days.`
            : `The read changed direction ${n === 1 ? 'once' : `${n} times`} in the last ${days} trading days.`,
        key: {
            label: 'Key',
            strong: '4 or more of 6 agree',
            lean: 'One side has more',
            mixed: 'Mixed or no recent signals',
        },
        latest: 'Latest day in the data',
        stale: (date: string, days: number) => `The data ends on ${date}, ${days} days ago.`,
        // Not for the sample: its made-up prices can't be refreshed
        staleFix: 'Reload or import newer prices for a current read.',
        recordsHeading: (name: string) => `Track record on ${name}`,
        colIndicator: 'Indicator',
        colNow: 'Now',
        colRecord: 'Right after 5 trading days',
        bar: (hit: string, base: string, lo: string, hi: string) => `Signals right ${hit}, normal odds ${base}, chance alone gives ${lo}–${hi}`,
        // The pooled record behind today's read; moved here from the read card
        pooled: (verdict: Verdict, pooled: number, pointing: number, hit: string, base: string) => {
            const set = pooled === pointing
                ? (pointing === 1 ? 'the one indicator pointing now' : `the ${pointing} indicators pointing now`)
                : `${pooled} of the ${pointing} indicators pointing now (the others have too few)`;
            const words = { better: 'a bit better than usual', same: 'about the same as usual', worse: 'worse than usual' }[verdict];
            return `Taken together, past signals from ${set} were right ${hit} of the time, against normal odds of ${base}: ${words}.`;
        },
        pooledNote: 'Together they have more past signals than any one indicator, so a smaller gap from normal odds is enough to count.',
    },
    how: {
        heading: 'How this works',
        items: [
            {
                q: 'What is the read?',
                a: 'MarketMind checks six established indicators that each look at something different: trend (SMA 20, MACD), momentum (RSI, Stochastic), volatility (Bollinger) and volume (OBV). An indicator leans up or down if it gave a signal in the last 10 trading days; otherwise it counts as neutral. The read simply counts them.',
            },
            {
                q: 'Can it predict prices?',
                a: 'No, and no tool can. We tested all 13 indicators in MarketMind on 10 years of prices for 17 stocks: on average their signals lined up about as often as chance. Indicators are good at describing what a stock has been doing, so you can understand it in plain words. They are not a forecast.',
            },
            {
                q: 'What does the track record show?',
                a: 'For each indicator, how often the price 5 trading days after a signal moved the way the signal pointed, on this stock. Next to it are the normal odds: how often the price moved that way on any day. On the bar, the tick marks normal odds, the shaded band is what chance alone gives that many signals, and the dot is the indicator\'s record. A record close to its normal odds means the signals have not added much on this stock. A record below its normal odds does not mean you should do the opposite of the signal: the gaps are small and rarely last.',
            },
            {
                q: 'Is this financial advice?',
                a: 'No. MarketMind describes data. Investing carries risk and decisions are yours. For personal advice, speak to a licensed financial adviser.',
            },
        ],
    },
    empty: {
        title: 'Understand the market in plain words',
        needsStock: 'This page needs a stock. Search for one, or try the sample.',
        learnTitle: 'Learn how the market works',
        learnBody: '22 short lessons in plain words, from what a stock is to how to handle risk. No account, no key and nothing to install.',
        learnButton: 'Start lesson 1',
        stockTitle: 'Look at a stock',
        stockBody: 'See its price, what stands out on the chart, and six readings compared with what is usual for that stock.',
        searchHint: 'Live prices need a free Twelve Data API key and cover US stocks.',
        csvPrompt: 'Have a price history exported from Investing.com?',
        choose: 'Import the CSV file',
        dropInline: 'or drop it here',
        sample: 'Try with sample data',
        sampleHint: 'The sample is made-up prices for a pretend stock: no key or file needed.',
        sampleName: 'Sample stock',
        sampleDetail: 'Made-up prices, not a real stock',
        example: 'Example',
        exampleTitle: 'What a reading looks like',
        exampleBody: 'The shaded band is what is usual for that stock. A marker outside it means unusual, not good or bad.',
    },
    learn: {
        heading: 'Learn how the market works',
        newHere: 'New here?',
        firstLesson: 'Start with lesson 1: What is a stock?',
    },
    errors: {
        notCsv: (name: string) => `"${name}" isn't a CSV file. Export the price history from Investing.com as CSV and import that.`,
        noRows: (name: string) => `No price rows found in "${name}". The file needs Investing.com's columns: Date, Price, Open, High, Low, Vol.`,
        unreadable: (name: string) => `Couldn't read "${name}". Check that it's an unedited Investing.com CSV export with readable dates.`,
        noDaily: (sym: string) => `Twelve Data has no daily prices for ${sym}. Check the symbol, or try its main exchange listing.`,
        couldntLoad: (sym: string, why: string) => `Couldn't load ${sym}. ${why}`,
        compareNoDaily: (sym: string) => `Twelve Data has no daily prices for ${sym}, so it can't be compared.`,
        compareCouldnt: (sym: string, why: string) => `Couldn't load ${sym} for comparison. ${why}`,
        api: {
            auth: 'Twelve Data rejected the API key. Check the key in API key settings.',
            rate: 'Twelve Data rate limit reached. Wait a minute and try again.',
            plan: "This stock isn't included in your Twelve Data plan. The free plan covers US stocks; you can also import a CSV from Investing.com.",
            network: "Couldn't reach Twelve Data. Check your connection and try again.",
            unreadable: 'Twelve Data sent a response that could not be read. Try again.',
            noKey: 'Add a Twelve Data API key to load live prices.',
            other: 'Twelve Data returned an error. Try again.',
        },
        sampleFailed: "Couldn't load the sample data. Check your connection and try again.",
        exportMissing: "Couldn't find the price chart to export. Make sure the chart is showing, then try again.",
        exportFailed: "Couldn't create the chart image. Try again, or export the data as CSV instead.",
    },
    apiKey: {
        title: 'Twelve Data API Key',
        subtitle: 'Needed to search and load live prices',
        label: 'API key',
        placeholder: 'Paste your Twelve Data API key',
        storage: 'The key is stored only in this browser and sent only to Twelve Data. Anyone using this browser profile can read it.',
        noKey: "Don't have an API key?",
        getKey: 'Get a free API key at Twelve Data',
        freePlan: 'The free plan includes 800 API calls a day.',
        save: 'Save API key',
        checking: 'Checking key…',
        checkFailed: 'Could not check the key. Try again.',
        inUseSaved: 'A key saved in this browser is in use. To change it, paste a new key below.',
        inUseBuilt: 'A key built into this copy of MarketMind is in use. To use your own, paste it below.',
    },
    compare: {
        title: 'Compare stocks',
        subtitle: 'Layer another symbol on the chart',
        description: 'Both lines are rebased to 0% at the start of the visible range, so you compare performance, not price.',
        button: 'Compare',
        active: 'Comparing',
        with: 'Comparing with',
        stop: (sym: string) => `Stop comparing with ${sym}`,
    },
    watchlist: {
        title: 'My watchlist',
        symbols: 'symbols',
        close: 'Close watchlist',
        emptyTitle: 'Your watchlist is empty',
        emptyBody: 'Load a stock with the search, then tap the star next to its name to add it here.',
        emptyLocal: "Sample and imported stocks can't be watched. Search a real stock, then tap the star next to its name.",
        removed: (sym: string) => `Removed ${sym}`,
        undo: 'Undo',
        remove: (sym: string) => `Remove ${sym} from watchlist`,
        loadingQuote: 'Loading quote',
        loading: 'Loading…',
        unavailable: 'Quote unavailable',
        footer: 'Data from Twelve Data · quotes refresh every 5 minutes',
    },
    export: {
        button: 'Export',
        csv: 'Export CSV',
        csvHint: 'Prices, indicators and signals',
        png: 'Export PNG',
        pngHint: 'Price chart as an image',
    },
    advanced: {
        intro: 'All 13 indicators, the signal feed and the full statistics. Built for people who already know these tools.',
        helpTitle: 'What do these mean?',
        helpIndicators: 'Indicators',
        helpStats: 'Statistics',
        indicatorsLabel: 'Chart indicators',
        // Phones: the chips live in a sheet behind this button, so the chart isn't pushed down the page
        indicatorsButton: (n: number) => `Indicators · ${n} on`,
        resetChips: 'Reset',
        // Phones: the signal markers and Compare live in a sheet behind this button
        chartOptions: 'Chart options',
        chartLabel: 'Price chart with the indicators you have on',
        chartSummary: (from: string, to: string, start: string, end: string, change: string, low: string, high: string, ups: number, downs: number) =>
            `Closing price from ${start} on ${from} to ${end} on ${to}, a change of ${change}. Lowest ${low}, highest ${high}. The indicators you have on gave ${ups} up and ${downs} down signals in this span.`,
        groups: { ma: 'Moving averages', bands: 'Bands', osc: 'Oscillators', volume: 'Volume' },
        legend: {
            sma: 'Simple moving average of the last 20 closes',
            wma: 'Weighted moving average of 20 closes; recent closes count more',
            ema: 'Exponential moving average of 12 closes',
            bollinger: 'Bollinger Bands: 20-period average ± 2 standard deviations',
            envelopes: 'Moving average envelopes: 20-period average ± 2.5%',
            rsi: 'Relative Strength Index (14). Above 70 overbought, below 30 oversold',
            macd: 'MACD (12, 26, 9): difference of two EMAs, with a signal line',
            pmo: 'Price Momentum. Method A: SMA10 crossing SMA20 on price. Method B: T10-20 (SMA10 − SMA20) crossing zero',
            ppo: 'Percentage Price Oscillator: MACD expressed as a percentage of price',
            roc: 'Rate of change: % move over 12 periods',
            williamsR: 'Williams %R (14). Above −20 overbought, below −80 oversold',
            stochastic: 'Stochastic %K (14, 3). Above 80 overbought, below 20 oversold',
            obv: "On-balance volume: running volume total, signed by the day's price direction",
            signals: 'Show up and down signal markers on the chart',
        },
        chips: { envelopes: 'Envelopes', stochastic: 'Stochastic' },
        signalsToggle: 'Signals',
        pmoMethod: 'PMO:',
        methodA: 'Method A',
        methodB: 'Method B',
        methodATitle: 'Method A: SMA10 crossing SMA20, drawn on the price chart',
        methodBTitle: 'Method B: T10-20 (SMA10 − SMA20) crossing zero, in its own pane',
        chartType: 'Chart type',
        line: 'Line chart',
        candles: 'Candlestick chart',
        zoom: 'Chart zoom',
        zoomIn: 'Zoom in',
        zoomOut: 'Zoom out',
        zoomReset: 'Show all data',
        zoomShare: 'of the range in view',
        feedTitle: 'Signal feed',
        feedHint: 'Select a signal to mark it on the chart',
        skipFeed: 'Skip the signal list',
        feedEnd: 'End of the signal list',
        feedCount: (n: number) => `${n} ${n === 1 ? 'signal' : 'signals'}`,
        feedShowAll: (n: number) => `Show all ${n} signals`,
        feedShowLatest: (n: number) => `Show only the latest ${n}`,
        feedEmpty: 'No signals from the indicators you have on in this range. Turn on another indicator, or widen the date range.',
        buy: 'Up signal',
        sell: 'Down signal',
        signalLabel: (type: string, date: string, price: string, reason: string) => `${type} on ${date} at ${price}: ${reason}`,
        stats: {
            current: 'Current price',
            range: 'Price range',
            rangeHelp: 'Lowest low and highest high over the selected date range.',
            avg: (v: string) => `Avg ${v}`,
            volatility: 'Volatility',
            annualized: 'Annualized',
            volatilityHelp: 'Standard deviation of daily returns × √252, over the selected date range.',
            drawdown: 'Max drawdown',
            peakToTrough: 'Peak to trough',
            // Pools only the chips that are on, unlike Stock's one-indicator records
            hitRate: (h: number) => `${h}-day hit rate of the indicators on`,
            // "right", so it can't be read as the chart caption's "Latest 40 of 110 signals shown"
            hitOf: (hits: number, n: number) => `${hits} right of ${n}`,
            hitNormal: (p: string) => `normal odds ${p}`,
            notEnough: 'Not enough signals yet',
            hitHelp: (h: number) => `Not a backtest: it ignores exits, costs and position size. Share of signals from the indicators you have on, over this date range, where the close ${h} trading days later moved the signalled way. Signals from the last ${h} days aren't scored yet. The Stock track records count all loaded data, one indicator at a time, so the two can differ.`,
            buys: 'Up signals',
            sells: 'Down signals',
            fromOn: 'From the indicators you have on',
            avgVolume: 'Avg daily volume',
            points: (n: number) => `${n} data points`,
        },
        tooltip: { close: 'Close', high: 'High', low: 'Low', volume: 'Volume', oscillators: 'Oscillators' },
        oscillators: 'Oscillators',
    },
    tools: {
        menu: 'Advanced tools',
        names: { chart: 'Chart', practice: 'Practice', strategy: 'Strategy tester', plan: 'Risk planner', report: 'Risk report' },
        intro: {
            practice: 'Go through past prices one day at a time and buy and sell with pretend money.',
            strategy: "See what following one indicator's signals would have done on past prices, with costs, next to simply holding the stock.",
            plan: 'Decide how much you could lose on a trade before you make it.',
            report: 'How much this stock moves, how far it has fallen, and how it moves next to another stock.',
        },
        common: {
            notNumber: 'Type a number.',
            notPositive: 'Use a number above 0.',
            fee: 'Fee on each buy and each sale',
            feeHint: "Your broker's price list says what a [[fee|fee]] really is.",
            feeNegative: "A fee can't be below 0.",
            feeTooHigh: 'A fee must be under 100%.',
        },
        plan: {
            inputs: 'Your numbers',
            examples: 'The account, the 1% and the distance of the stop are only examples. Put in your own.',
            account: 'Money in your account',
            riskPct: 'Most you accept losing, as a share of the account',
            riskTooHigh: "You can't lose more than 100% of the account.",
            entry: 'Price you would buy at',
            entryHint: (price: string) => `The last close in the data is ${price}.`,
            stopMode: 'How to set the stop',
            byRange: 'From the daily range',
            byPrice: 'Type a price',
            stop: 'Stop price',
            stopHint: 'Where you would sell to end a loss.',
            noRange: 'The data lacks the daily highs and lows to work out a stop, so type one.',
            multiple: 'Daily ranges below the buy price',
            rangeHint: (range: string, stop: string) => `The [[average-true-range|average true range]] of the last 14 days is ${range}. The stop is ${stop}.`,
            stopNotBelow: 'The stop must be below the buy price.',
            tooWide: 'That puts the stop at zero or below. Use a smaller number.',
            target: 'Target price (optional)',
            targetHint: 'Where you would sell at a gain.',
            targetNotAbove: 'The target must be above the buy price.',
            answer: (n: number, shares: string, stop: string, loss: string) =>
                `${shares} ${n === 1 ? 'share' : 'shares'}: if you sell at the stop of ${stop}, you lose about ${loss}.`,
            answerShare: (pct: string, account: string) => `That is ${pct} of your ${account}, fees included.`,
            waiting: 'Fix the marked fields to see the answer.',
            tooSmallAccount: '0 shares: your account is smaller than the price of one share and its fee.',
            tooSmallRisk: '0 shares: one share sold at the stop would already lose more than you accept. Not buying is a sound answer.',
            worse: 'A [[stop-order|stop]] can fill at a worse price, for example when the price jumps past it overnight. Then you lose more than this.',
            picture: 'Stop, buy price and target',
            pictureLabel: (stop: string, entry: string, target: string | null) =>
                `Stop ${stop}, buy price ${entry}${target === null ? '' : `, target ${target}`}.`,
            stopName: 'Stop',
            entryName: 'Buy',
            targetName: 'Target',
            details: 'The details',
            shares: 'Whole shares',
            position: 'Cost of the shares',
            positionShare: (pct: string) => `${pct} of your account`,
            lossAtStop: 'Loss at the stop',
            lossSub: 'fees included',
            fees: 'Fees within that loss',
            feesSub: 'buying, then selling at the stop',
            gain: 'Gain at the target',
            gainSub: 'after fees',
            ratio: 'Gain for each 1 lost',
            ratioSub: 'says nothing about which is likelier',
            feesEatGain: 'At this target the fees take the whole gain.',
            limitedByAccount: 'Here the size of your account limits the shares, not the loss you accept: nearly all of it would go into one stock. See [[diversification|spreading your money]].',
        },
    },
    // Signal reasons are produced in English by utils/analysis.ts; this maps them for display.
    // Display only: CSV export and the matchers (describe.ts, App's PMO filter) keep the source strings.
    reasons: {
        'Price crossed above SMA': 'Price crossed above SMA 20',
        'Price crossed below SMA': 'Price crossed below SMA 20',
        'Price crossed above WMA': 'Price crossed above WMA 20',
        'Price crossed below WMA': 'Price crossed below WMA 20',
        'Price crossed above EMA': 'Price crossed above EMA 12',
        'Price crossed below EMA': 'Price crossed below EMA 12',
        'BB: Touched lower band, closed inside': 'Bollinger: touched the lower band, closed inside',
        'BB: Touched upper band, closed inside': 'Bollinger: touched the upper band, closed inside',
        'BB: Closed above upper band': 'Bollinger: closed above the upper band',
        'BB: Closed below lower band': 'Bollinger: closed below the lower band',
        'Envelope: Touched lower band, closed inside': 'Envelopes: touched the lower band, closed inside',
        'Envelope: Touched upper band, closed inside': 'Envelopes: touched the upper band, closed inside',
        'Envelope: Closed above upper band': 'Envelopes: closed above the upper band',
        'Envelope: Closed below lower band': 'Envelopes: closed below the lower band',
    } as Record<string, string>,
};

export type Dict = typeof en;
