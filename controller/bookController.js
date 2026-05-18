const books = require("../models/bookModel");
const stripe = require('stripe')
    ('sk_test_51TXkKPCOD4JZppDs9jMZLQdtYiMHGew0OF76nl1JIs0k7yc4rhrkQqJPWbSiOHEsjpicsCpGcsIn2MiGhM1O9rXu00yl44lamTx')

// add books 
exports.addBookController = async (req, res) => {
    console.log(`inside add book controller`)
    console.log(req.body)
    console.log(req.files)

    const { title, author, noOfPages, imagURL, price, discountPrice, abstract, publisher, language, isbn, category } = req.body;
    console.log(title, author, noOfPages, imagURL, price, discountPrice, abstract, publisher, language, isbn, category)

    const uploadImages = req.body;
    console.log(uploadImages)

    var uploadImg = [];
    req.files.map(item => uploadImg.push(item.filename))
    console.log(uploadImg)

    const userMail = req.payload;

    try {
        const existingBook = await books.findOne({ title, userMail })
        console.log(existingBook)

        if (existingBook) {
            res.status(401).json("you have already added this book")

        } else {
            const newBook = new books({
                title, author, noOfPages, imagURL, price, discountPrice, abstract, publisher, language, isbn, category, uploadImage: uploadImg, userMail
            })
            await newBook.save()
            res.status(200).json(newBook)
        }
    } catch (error) {
        res.status(500).json(error)
    }
}

// get home books 
exports.getHomeBookController = async (req, res) => {
    console.log('inside get home books controller')
    try {
        const homeBooks = await books.find().sort({ _id: -1 }).limit(3)
        res.status(200).json(homeBooks)
    } catch {
        res.status(500).json(error)
    }
}

// get all book for logged users 
exports.getAllBookController = async (req, res) => {
    console.log('inside get all books controller')
    const searchKey = req.query.search

    try {
        const allBooks = await books.find({ title: { $regex: searchKey, $options: "i" } })
        res.status(200).json(allBooks)
    } catch {
        res.status(500).json(error)
    }
}

// get all user added books
exports.getAllUserAddedBookController = async (req, res) => {
    console.log('inside get all user added books controller')
    const userMail = req.payload
    try {
        const allUserBooks = await books.find({ userMail })
        res.status(200).json(allUserBooks)
    } catch {
        res.status(500).json(error)
    }
}

// remove user added book 
exports.removeUserAddedBooks = async (req, res) => {
    console.log('inside remove user added book')
    console.log(req.params);
    const { id } = req.params

    try {
        const removeBook = await books.findByIdAndDelete({ _id: id })
        res.status(200).json('book deleted')
    } catch (error) {
        res.status(500).json(error)
    }

}

// get user bought book 
exports.getUserBoughtBook = async (req, res) => {
    console.log('inside user bought book')
    const userMail = req.payload

    try {
        const userBoughtBook = await books.find({ boughtBy: userMail })
        res.status(200).json(userBoughtBook)
    } catch (error) {
        res.status(500).json(error)
    }

}

// view book
exports.viewBookController = async (req, res) => {
    console.log('inside view book controller')
    const { id } = req.params

    try {
        const bookDetials = await books.findById({ _id: id })
        res.status(200).json(bookDetials)
    } catch (error) {
        res.status(500).json(error)
    }
}

// ------------admin -----------
// approve book 
exports.approveBookController = async (req, res) => {
    console.log('inside Approve book controller')
    const { id } = req.params

    try {
        const updateBook = await books.findByIdAndUpdate({ _id: id }, { status: "Approved" }, { new: true })
        res.status(200).json(updateBook)
    } catch (error) {
        res.status(500).json(error)
    }
}

// payment - user side 
exports.makePaymentController = async (req, res) => {
    console.log('inside make payment controller')

    const { _id, title, author, noOfPages, imagURL, price, discountPrice, abstract, publisher, language, isbn, category, uploadImages } = req.body
    const email = req.payload;
    console.log(email)

    try {
        const updateBookDetials = await books.findByIdAndUpdate({ _id }, { status: 'sold', boughtBy: email }, { new: true })

        const line_items = [{
            price_data: {
                currency: 'usd',
                product_data: {
                    name: title,
                    discription: `${author} | ${publisher}`,
                    // images: uploadImages,
                    metadata: {
                        title, author, noOfPages, imagURL, price, discountPrice, abstract, publisher, language, isbn, category, userMail, status: "sold", boughtBy: email
                    },
                },
                unit_amount: Math.round(discountPrice * 100)
            },
            quantity: 1
        }]

        // stripe checkout session
        const session = await stripe.checout.session.create({
            payment_method_types: ['card'],
            success_url: "http://localhost:5173/payment-success",
            cancel_url: "http://localhost:5173/payment-error",
            line_items,
            mode: "payment",
        })
        console.log("session", session)
        res.status(200).json({ checkoutSessionURL: session.url })
    } catch (error) {
        res.status(500).json(error)
    }
}