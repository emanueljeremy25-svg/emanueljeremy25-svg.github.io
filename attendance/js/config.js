const firebaseConfig = {
  apiKey: "AIzaSyAWnGWGonzF-ZEMn8NGQ3r3plexOdAw0FU",
  authDomain: "attendance-79cf4.firebaseapp.com",
  databaseURL: "https://attendance-79cf4-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "attendance-79cf4",
  storageBucket: "attendance-79cf4.firebasestorage.app",
  messagingSenderId: "35982535018",
  appId: "1:35982535018:web:8a20fb478c7d8cdf1b1d13",
  measurementId: "G-0QCMJGJVCH"
};
// Initialize Firebase
firebase.initializeApp(firebaseConfig);

const auth = firebase.auth()

console.log ('connected to firebase')

function logout(){
  //body...
  firebase.auth().signOut().then(function (){
    window.location.href = "index.html"
  }).catch((error) => {
    alert("Error while you try to logout")
  })
}