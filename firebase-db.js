/**
 * CodeLearn Academy - Firebase Firestore Database Layer
 */
const firebaseConfig = {
  apiKey: 'AIzaSyAKzTRvmbUm149jg7oakYYLKOIPPiI3lOI',
  authDomain: 'courselearning-71e06.firebaseapp.com',
  projectId: 'courselearning-71e06',
  storageBucket: 'courselearning-71e06.firebasestorage.app',
  messagingSenderId: '98330099389',
  appId: '1:98330099389:web:1704e6929c036e8c1d41d4'
};

const FirebaseDB = (function () {
  let db = null;
  let ready = false;

  function init() {
    if (typeof firebase === 'undefined') {
      console.warn('Firebase SDK not loaded');
      return false;
    }
    if (!firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }
    db = firebase.firestore();
    ready = true;
    return true;
  }

  function isReady() {
    return ready && db !== null;
  }

  function emailToDocId(email) {
    return email.toLowerCase().trim().replace(/@/g, '_at_').replace(/\./g, '_dot_');
  }

  /** Save a course reservation */
  async function saveReservation(data) {
    if (!isReady()) throw new Error('Firebase not initialized');
    const payload = {
      name: data.name,
      email: data.email,
      phone: data.phone,
      courseId: data.courseId,
      date: data.date || new Date().toISOString(),
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    const ref = await db.collection('reservations').add(payload);
    return ref.id;
  }

  /** Fetch all reservations (newest first) */
  async function fetchReservations() {
    if (!isReady()) return [];
    const snap = await db.collection('reservations').orderBy('date', 'desc').get();
    return snap.docs.map(doc => {
      const d = doc.data();
      return {
        id: doc.id,
        firebaseId: doc.id,
        name: d.name,
        email: d.email,
        phone: d.phone,
        courseId: d.courseId,
        date: d.date || (d.createdAt?.toDate?.()?.toISOString?.() ?? new Date().toISOString())
      };
    });
  }

  /** Save a course review */
  async function saveReview(courseId, review) {
    if (!isReady()) throw new Error('Firebase not initialized');
    const payload = {
      courseId,
      user: review.user,
      rating: review.rating,
      text: review.text,
      date: review.date || new Date().toISOString(),
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    const ref = await db.collection('reviews').add(payload);
    return ref.id;
  }

  /** Fetch all reviews grouped by courseId */
  async function fetchAllReviews() {
    if (!isReady()) return {};
    const snap = await db.collection('reviews').orderBy('date', 'desc').get();
    const all = {};
    snap.docs.forEach(doc => {
      const d = doc.data();
      if (!all[d.courseId]) all[d.courseId] = [];
      all[d.courseId].push({
        user: d.user,
        rating: d.rating,
        text: d.text,
        date: d.date || (d.createdAt?.toDate?.()?.toISOString?.() ?? '')
      });
    });
    return all;
  }

  /** Save contact form message */
  async function saveContactMessage(data) {
    if (!isReady()) throw new Error('Firebase not initialized');
    const payload = {
      name: data.name,
      email: data.email,
      message: data.message,
      date: new Date().toISOString(),
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    const ref = await db.collection('contactMessages').add(payload);
    return ref.id;
  }

  /** Save user progress, wishlist, and related data keyed by email */
  async function saveUserData(email, data) {
    if (!isReady()) throw new Error('Firebase not initialized');
    const docId = emailToDocId(email);
    await db.collection('users').doc(docId).set({
      email: email.toLowerCase().trim(),
      progress: data.progress || {},
      completed: data.completed || [],
      wishlist: data.wishlist || [],
      recent: data.recent || [],
      viewedTabs: data.viewedTabs || {},
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
  }

  /** Load user data by email */
  async function fetchUserData(email) {
    if (!isReady()) return null;
    const docId = emailToDocId(email);
    const doc = await db.collection('users').doc(docId).get();
    if (!doc.exists) return null;
    return doc.data();
  }

  return {
    init,
    isReady,
    saveReservation,
    fetchReservations,
    saveReview,
    fetchAllReviews,
    saveContactMessage,
    saveUserData,
    fetchUserData,
    emailToDocId
  };
})();
