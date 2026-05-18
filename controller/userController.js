const users = require("../models/userModel");
const jwt = require('jsonwebtoken');

// register controller 
exports.registerController = async (req, res) => {
    console.log("inside register controller")
    const { username, email, password } = req.body;
    console.log(username, email, password)

    // logic 
    try {
        // check the user is already exists 
        const existingUser = await users.findOne({ email: email })
        console.log(existingUser)
        if (existingUser) {
            res.status(401).json(`user already exists, please login`)
        } else {
            const newUser = new users({
                username: username,
                email,
                password
            })
            await newUser.save()
            res.status(200).json(newUser)
        }
    } catch (error) {
        res.status(500).json(error)
    }

}



// login controller 
exports.loginController = async (req, res) => {
    console.log("inside login controller")

    const { email, password } = req.body;
    console.log(email, password)

    try {
        const existingUser = await users.findOne({ email })
        console.log(existingUser);
        if (existingUser) {
            if (existingUser.password == password) {

                const token = jwt.sign({ userMail: existingUser.email, role: existingUser.role }, process.env.jwtsecretkey)
                console.log(token)
                res.status(200).json({ existingUser, token })

            } else {
                res.status(401).json('Invalid credintials...')
            }
        } else {
            res.status(401).json('user not found... please register!!!')
        }
    } catch (error) {
        res.status(500).json(error)
    }

}

// update user profile 
exports.updateuserProfileController = async (req, res) => {
    console.log('inside update user profle controller');
    const { username, password, bio, profileImage } = req.body
    const userMail = req.payload
    const profileImg = req.file ? req.file.filename : profileImage
    console.log(username, password, bio, profileImage, userMail);

    try {
        const updateUser = await users.findOneAndUpdate({ email: userMail }, { username, password, profileImg, bio }, { new: true })
        await updateUser.save()
        res.status(200).json(updateUser)
    } catch (error) {
        res.status(500).json(error)

    }
}

// update amdin profile 
exports.updateAdminProfileController = async (req, res) => {
    console.log('inside update admin profle controller');
    const { username, password, profileImage } = req.body
    const userMail = req.payload
    const profileImg = req.file ? req.file.filename : profileImage
    console.log(username, password, profileImage, userMail);

    try {
        const updateAdmin = await users.findOneAndUpdate({ email: userMail }, { username, password, profileImg }, { new: true })
        res.status(200).json(updateAdmin)
    } catch (error) {
        res.status(500).json(error)

    }
}

// get all users - admin 
exports.getAllUsersController = async (req, res) => {
    console.log('inside get all user controller')
    const userMail = req.payload
    try {
        const allUsers = await users.find({ email: { $ne: userMail } })
        res.status(200).json(allUsers)
    } catch (error) {
        res.status(500).json(error)
    }
}

// google login 
exports.googleLoginController = async (req, res) => {
    console.log('insde google login controller')
    const { username, password, email, profileImg } = req.body
    console.log(username, password, email, profileImg)
    // res.status(200).json('req recieved')

    try {
        const existingUser = await users.findOne({ email })
        if (existingUser) {
            const token = jwt.sign({ userMail: existingUser.email, role: existingUser.role }, process.env.jwtsecretkey)
            console.log(token)
            res.status(200).json({user: existingUser, token })
        } else {
            const newUser = new users({
                username: username,
                email,
                password,
                profileImg
            })
            await newUser.save()
            const token = jwt.sign({ userMail: newUser.email, role: newUser.role }, process.env.jwtsecretkey)
            console.log(token)
            res.status(200).json({user: newUser, token })
        }
    } catch (error) {
        res.status(500).json(error)
    }
}