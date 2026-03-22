import admin from "../firebaseAdmin.js";

const db = admin.firestore();

const Meeting = {
    doc: (id) => db.collection("meetings").doc(id),
    collection: () => db.collection("meetings")
};

export { Meeting };