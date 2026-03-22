import httpStatus from "http-status";
import { User } from "../models/user.model.js";
import bcrypt, { hash } from "bcrypt"

import crypto from "crypto"
import { Meeting } from "../models/meeting.model.js";
const login = async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: "Please Provide" })
    }

    try {
        const userSnapshot = await User.collection().where("username", "==", username).get();
        if (userSnapshot.empty) {
            return res.status(httpStatus.NOT_FOUND).json({ message: "User Not Found" })
        }

        const userData = userSnapshot.docs[0].data();
        const userDoc = userSnapshot.docs[0];
        let isPasswordCorrect = await bcrypt.compare(password, userData.password)

        if (isPasswordCorrect) {
            let token = crypto.randomBytes(20).toString("hex");

            await userDoc.ref.update({ token: token });
            return res.status(httpStatus.OK).json({ token: token })
        } else {
            return res.status(httpStatus.UNAUTHORIZED).json({ message: "Invalid Username or password" })
        }

    } catch (e) {
        return res.status(500).json({ message: `Something went wrong ${e}` })
    }
}


const register = async (req, res) => {
    const { name, username, password } = req.body;

    try {
        const existingUserSnapshot = await User.collection().where("username", "==", username).get();
        if (!existingUserSnapshot.empty) {
            return res.status(httpStatus.FOUND).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.collection().add({
            name,
            username,
            password: hashedPassword,
            createdAt: new Date()
        });

        res.status(httpStatus.CREATED).json({ message: "User Registered" })

    } catch (e) {
        res.status(500).json({ message: `Something went wrong ${e}` })
    }
}


const getUserHistory = async (req, res) => {
    const { token } = req.query;

    try {
        const userSnapshot = await User.collection().where("token", "==", token).get();
        if (userSnapshot.empty) {
            return res.status(httpStatus.NOT_FOUND).json({ message: "User not found" });
        }
        
        const userData = userSnapshot.docs[0].data();
        const meetingsSnapshot = await Meeting.collection()
            .where("user_id", "==", userData.username)
            .orderBy("date", "desc")
            .get();

        const meetings = meetingsSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
        
        res.json(meetings)
    } catch (e) {
        res.status(500).json({ message: `Something went wrong ${e}` })
    }
}

const addToHistory = async (req, res) => {
    const { token, meeting_code } = req.body;

    try {
        const userSnapshot = await User.collection().where("token", "==", token).get();
        if (userSnapshot.empty) {
            return res.status(httpStatus.NOT_FOUND).json({ message: "User not found" });
        }

        const userData = userSnapshot.docs[0].data();

        await Meeting.collection().add({
            user_id: userData.username,
            meetingCode: meeting_code,
            date: new Date()
        });

        res.status(httpStatus.CREATED).json({ message: "Added code to history" })
    } catch (e) {
        res.status(500).json({ message: `Something went wrong ${e}` })
    }
}


const createMeeting = async (req, res) => {
    try {
        const meetingId = crypto.randomBytes(4).toString("hex").toUpperCase();
        res.status(httpStatus.OK).json({ meetingId })
    } catch (e) {
        res.status(500).json({ message: `Something went wrong ${e}` })
    }
}


export { login, register, getUserHistory, addToHistory, createMeeting }