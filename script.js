
const quotes = [
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        text: "Dream big and dare to fail.",
        author: "Norman Vaughan"
    },
    {
        text: "The secret of getting ahead is getting started.",
        author: "Mark Twain"
    },
    {
        text: "Success is the sum of small efforts repeated daily.",
        author: "Robert Collier"
    },
    {
        text: "Don't watch the clock; do what it does. Keep going.",
        author: "Sam Levenson"
    },
    {
        text: "Great things never come from comfort zones.",
        author: "Unknown"
    },
    {
        text: "Every day is a chance to learn something new.",
        author: "Unknown"
    },
    {
        text: "Your future depends on what you do today.",
        author: "Mahatma Gandhi"
    }
];

let currentQuote = null;

function generateQuote() {
    let newQuote;

    do {
        newQuote = quotes[Math.floor(Math.random() * quotes.length)];
    } while (quotes.length > 1 && newQuote === currentQuote);

    currentQuote = newQuote;

    document.getElementById("quote").textContent =
        '"' + currentQuote.text + '"';

    document.getElementById("author").textContent =
        "- " + currentQuote.author;

    document.getElementById("message").textContent = "";
}

function copyQuote() {
    if (!currentQuote) {
        document.getElementById("message").textContent =
            "Generate a quote first!";
        return;
    }

    const text = '"' + currentQuote.text + '" - ' + currentQuote.author;

    navigator.clipboard.writeText(text)
        .then(() => {
            document.getElementById("message").textContent =
                "Quote copied successfully!";
        })
        .catch(() => {
            document.getElementById("message").textContent =
                "Copy is unavailable in this browser.";
        });
}
