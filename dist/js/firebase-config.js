/**
 * 🏥 নিউ কচি ড্রাগস্ সেন্টার (New Kochi Drugs Centre)
 * ☁️ Google Firebase Firestore ক্লাউড ডাটাবেজ ইন্টিগ্রেশন
 * 
 * এই স্ক্রিপ্টটি কাস্টমারের মোবাইল থেকে দেওয়া অর্ডার সরাসরি 
 * আপনার দোকানের কম্পিউটার ও মোবাইলের অ্যাডমিন প্যানেলে রিয়েল-টাইমে সিঙ্ক করে।
 */

// নিউ কচি ড্রাগস্ সেন্টার - আসল গুগল ফায়ারবেস কনফিগারেশন
const DEFAULT_FIREBASE_CONFIG = {
  apiKey: "AIzaSyDYkHruRpo8fEAHSN0ftnQ2GvUUh-IAFEs",
  authDomain: "new-kochi-drugs.firebaseapp.com",
  projectId: "new-kochi-drugs",
  storageBucket: "new-kochi-drugs.firebasestorage.app",
  messagingSenderId: "650621946611",
  appId: "1:650621946611:web:c8c52235b1f07b438a0586",
  measurementId: "G-XNZ55VD7SE"
};

// গ্লোবাল ফায়ারবেস স্টেট
window.FIREBASE_STATE = {
  isConfigured: false,
  isConnected: false,
  statusMessage: "সংযোগ প্রস্তুতি চলছে...",
  db: null
};

// ফায়ারবেস প্রজেক্ট ইনিশিয়ালাইজেশন
function initializeFirebaseCloud() {
  try {
    if (typeof firebase === "undefined") {
      console.warn("⚠️ Firebase SDK লোড হয়নি। সাইট লোকাল মোডে (LocalStorage) সচল থাকবে।");
      window.FIREBASE_STATE.isConfigured = false;
      window.FIREBASE_STATE.isConnected = false;
      window.FIREBASE_STATE.statusMessage = "Firebase SDK লোড হয়নি (লোকাল মোড সক্রিয়)";
      return null;
    }

    // লোকাল স্টোরেজে সংরক্ষিত কাস্টম কনফিগ আছে কিনা চেক
    let activeConfig = DEFAULT_FIREBASE_CONFIG;
    const savedConfig = localStorage.getItem("nkdc_firebase_config");
    if (savedConfig) {
      try {
        const parsed = JSON.parse(savedConfig);
        if (parsed && parsed.projectId && !parsed.projectId.includes("Placeholder")) {
          activeConfig = parsed;
          window.FIREBASE_STATE.isConfigured = true;
        }
      } catch (err) {
        console.warn("সংরক্ষিত ফায়ারবেস কনফিগ পার্স করতে ব্যর্থ:", err);
      }
    }

    // যদি প্লেসহোল্ডার কনফিগ থাকে তবে সতর্কবার্তা দিন কিন্তু ক্র্যাশ করাবেন না
    if (activeConfig.apiKey.includes("Placeholder")) {
      window.FIREBASE_STATE.isConfigured = false;
      window.FIREBASE_STATE.isConnected = false;
      window.FIREBASE_STATE.statusMessage = "ফায়ারবেস কী (API Key) কনফিগার করার অপেক্ষায় (বর্তমানে অফলাইন লোকাল মোড সক্রিয়)";
      return null;
    }

    // ফায়ারবেস অ্যাপ প্রস্তুত করুন (ডুপ্লিকেট ইনিট রোধে)
    let app;
    if (!firebase.apps.length) {
      app = firebase.initializeApp(activeConfig);
    } else {
      app = firebase.app();
    }

    const db = firebase.firestore();
    window.FIREBASE_STATE.db = db;
    window.firebaseDB = db;
    window.FIREBASE_STATE.isConfigured = true;
    window.FIREBASE_STATE.isConnected = true;
    window.FIREBASE_STATE.statusMessage = "🟢 গুগল ফায়ারবেস ক্লাউড সফলভাবে সংযুক্ত!";
    console.log("✅ Google Firebase Firestore সফলভাবে সংযুক্ত হয়েছে!");

    return db;
  } catch (error) {
    console.warn("⚠️ ফায়ারবেস কানেকশনে সমস্যা:", error);
    window.FIREBASE_STATE.isConnected = false;
    window.FIREBASE_STATE.statusMessage = "সংযোগ ত্রুটি: " + (error.message || "অজানা ত্রুটি");
    return null;
  }
}

// ফায়ারবেস ডাটাবেজ অবজেক্ট স্বয়ংক্রিয়ভাবে লোড
if (typeof window !== "undefined") {
  window.initializeFirebaseCloud = initializeFirebaseCloud;
  // উইন্ডো লোড হওয়ার সাথে সাথে ইনিট চেষ্টা
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeFirebaseCloud);
  } else {
    initializeFirebaseCloud();
  }
}
