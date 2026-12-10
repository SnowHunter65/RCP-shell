import express from "express";

const app = express();

app.set("view engine", "ejs");

const PORT = process.env.PORT || 3000;

function websiteUpdate(req, res, next) {
    res.locals.announcement =
        "This is my first update on the website.";

    next();
}

app.use(websiteUpdate);

app.use((req, res, next) => {
    console.log(`[Random Color Wheel]${req.method} ${req.path}`);
    next();
});

app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));

app.get("/api/record", (req, res) => {
    res.json(record);
});



function escapeHTML(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

app.get("/contact", (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport"
                  content="width=device-width, initial-scale=1.0">
            <title>Contact</title>
            <link rel="stylesheet" href="/css/styles.css">
        </head>
        <body>
            <main>
                <section>
                    <h1>Contact the Help Team</h1>

                    <p>
                        Tell us what is wrong/improvements
                        to our website.
                    </p>

                    <form action="/contact" method="POST">
                        <p>
                            <label for="name">Your Name</label><br>
                            <input type="text"
                                   id="name"
                                   name="name"
                                   required>
                        </p>

                        <p>
                            <label for="category">
                                Request Category
                            </label><br>

                            <select id="category"
                                    name="category"
                                    required>
                                <option value="">
                                    Select a category
                                </option>
                                <option value="General Statement">
                                    General Statement
                                </option>
                                <option value="Service Request">
                                    Service Request
                                </option>
                                <option value="Other">
                                    Other
                                </option>
                            </select>
                        </p>

                        <p>
                            <label for="message">
                                Your Message
                            </label><br>

                            <textarea id="message"
                                      name="message"
                                      rows="5"
                                      required></textarea>
                        </p>

                        <button type="submit">
                            Submit Request
                        </button>
                    </form>
                </section>
            </main>
        </body>
        </html>
    `);
});

app.post("/contact", (req, res) => {
    const name = req.body.name;
    const category = req.body.category;
    const message = req.body.message;

    if (
        typeof name !== "string" ||
        typeof category !== "string" ||
        typeof message !== "string" ||
        !name.trim() ||
        !category.trim() ||
        !message.trim()
    ) {
        return res.status(400).send(
            "Please complete all required fields."
        );
    }

    console.log("RCP has received your request!");
    console.log("Category:", category);

    res.send(`
        <h1>Request Received</h1>

        <p>Thank you, ${escapeHTML(name)}!</p>

        <p>
            Your ${escapeHTML(category)}
            request has been received.
        </p>

        <p>
            A member of our team
            will review your request.
        </p>

        <a href="/contact">Submit another request</a>
    `);
});

const record = [
    {
        id: 1,
        spin_number: "Spin Number 1",
        color: "Green",
        hex: "#008000",
        guessed_correct: "Yes"
    },
    {
        id: 2,
        spin_number: "Spin Number 2",
        color: "Teal",
        hex: "#008080",
        guessed_correct: "No"
    },
    {
        id: 3,
        spin_number: "Spin Number 3",
        color: "Purple",
        hex: "#800080",
        guessed_correct: "No"
    },
    {
        id: 4,
        spin_number: "Spin Number 4",
        color: "Gray",
        hex: "#696969ff",
        guessed_correct: "No"
    },
    {
        id: 5,
        spin_number: "Spin Number 5",
        color: "Red",
        hex: "#af0707ff",
        guessed_correct: "No"
    }
];

app.get("/record", (req, res) => {
    res.render("record" , {
        pageTitle: "Records",
        welcomeMessage:
            "Here are your records",
        
        record: record,

        activePage: "record"
    });
});

app.get("/", (req, res) => {
    res.render("home", {
        pageTitle: "Welcome To My Random Color Wheel",
        welcomeMessage:
            "Don't have to much fun!",

        activePage: "home"
    });
});


app.get("/about", (req, res) => {
    res.render("about", {
        pageTitle: "About My Random Color Wheel",
        welcomeMessage:
            "Have fun spinning for random colors!",
        activePage: "about"
    });
});


app.get("/spin", (req, res) => {
    res.render("spin", {
        pageTitle: "SPIN that WHEEL!",
        welcomeMessage:
            "Click the wheel to spin."
    });
});



app.listen(PORT, (req,  res) => {
  console.log(`Random Color Picker is running at http://localhost:${PORT}`);
});


//app.get("/test-error", (req, res, next) => {
//    next(new Error("Test error"));
//});
//testing

app.use((req, res) => {
    res.status(404).render("404", {
        pageTitle: "Page Not Found"
    });
});

app.use((err, req, res, next) => {
    console.error("[Application Error]", err);

    if (res.headersSent) {
        return next(err);
    }

    res.status(500).render("500", {
        pageTitle: "Something Went Wrong"
    });
});
