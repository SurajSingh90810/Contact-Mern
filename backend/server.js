const express = require("express")
const mongoose = require("mongoose")
const Contact = require("./contact.model")
const bodyParser = require("body-parser")
const app = express()
const cors = require("cors")
app.use(bodyParser.json())
app.use(cors({
    origin: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}))

app.get("/", (req, res) => {
    res.json({ message: "This is home Routes" })
})

app.get("/get-contact", async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: contacts.length,
            data: contacts
        });
    } catch (error) {
        console.error("Error fetching contacts:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
});
app.post("/", async (req, res) => {
    const { name, gmail, phone } = req.body;

    try {
        const existingContact = await Contact.findOne({ gmail: gmail });

        if (existingContact) {
            return res.status(400).json({ message: "Contact Already Exist" });
        }
        const contact = await Contact.create({ name, gmail, phone });
        return res.status(201).json(contact);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
});

app.put("/edit/:id", async (req, res) => {
    const id = req.params.id
    const updateData = req.body
    try {

        let data = await Contact.findByIdAndUpdate(id, updateData, { new: true })
        res.json({ message: "User Contact has been Updated", data })
    } catch (error) {
        console.log(error);
    }

})


app.delete("/delete/:id", async (req, res) => {
    const id = req.params.id
    try {

        let contact = Contact.findById(id)
        if (!contact) return res.json({ message: "Contact not exist" })
        await contact.deleteOne()
        res.json({ message: "Conteact is Deleted" })
    } catch (error) {
        console.log(error);
    }
})




mongoose.connect("mongodb://localhost:27017/contact")
    .then(() => {
        console.log('MongoDB connected successfully');
    })
    .catch((err) => {
        console.error('MongoDB connection error:', err);
    });







app.listen(2000, () => {
    console.log("Server is Connected to 2000");
})