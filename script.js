// 🔹 Replace with YOUR Firebase config
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT.firebaseio.com",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "XXXX",
  appId: "XXXX"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Database reference
const database = firebase.database();
const docRef = database.ref("document");

const editor = document.getElementById("editor");

// Update database when typing
editor.addEventListener("input", () => {
    docRef.set(editor.value);
});

// Listen for real-time updates
docRef.on("value", (snapshot) => {
    editor.value = snapshot.val() || "";
});