// إعدادات تطبيق الويب الخاص بشاشة الرضا
// مفتاح Firebase Web API ليس كلمة مرور. لا تضع هنا كلمات مرور أو مفاتيح خدمة خاصة.
const firebaseConfig = {
  apiKey: "AIzaSyA5zzaCX2YFpOQUXScaiK77R5vEvz45fHQ",
  authDomain: "elreda-store.firebaseapp.com",
  databaseURL: "https://elreda-store-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "elreda-store",
  storageBucket: "elreda-store.firebasestorage.app",
  messagingSenderId: "272456006887",
  appId: "1:272456006887:web:51c0a79581b85546c1f642",
  measurementId: "G-8QKTL6VERB"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
