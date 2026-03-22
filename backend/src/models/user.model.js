import admin from "../firebaseAdmin.js";

const db = admin.firestore();

const User = {
    doc: (uid) => db.collection("users").doc(uid),
    collection: () => db.collection("users")
};

export { User };