// Quick script to check if invite code JOSE9249 exists and check connections
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, query, where, getDocs, doc, getDoc } from 'firebase/firestore';

// Firebase config from your project
const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function checkConnection() {
  try {
    console.log('🔍 Checking invite code: JOSE9249\n');

    // Check if invite code exists
    const inviteDoc = await getDoc(doc(db, 'inviteCodes', 'JOSE9249'));

    if (inviteDoc.exists()) {
      const inviteData = inviteDoc.data();
      console.log('✅ Invite Code Found:');
      console.log('  - Created by:', inviteData.userId || inviteData.createdBy);
      console.log('  - User Type:', inviteData.userType);
      console.log('  - Created At:', inviteData.createdAt);
      console.log('');

      const coachId = inviteData.userId || inviteData.createdBy;

      // Get coach details
      const coachDoc = await getDoc(doc(db, 'users', coachId));
      if (coachDoc.exists()) {
        const coachData = coachDoc.data();
        console.log('👤 Coach Details:');
        console.log('  - Name:', coachData.name);
        console.log('  - Email:', coachData.email);
        console.log('  - Connected Athletes:', coachData.connectedAthletes || []);
        console.log('');
      }

      // Check all connections for this coach
      const connectionsQuery = query(
        collection(db, 'connections'),
        where('coachId', '==', coachId)
      );

      const connectionsSnapshot = await getDocs(connectionsQuery);

      if (connectionsSnapshot.empty) {
        console.log('⚠️  No connections found for this coach');
      } else {
        console.log(`✅ Found ${connectionsSnapshot.size} connection(s):\n`);
        connectionsSnapshot.forEach((doc) => {
          const conn = doc.data();
          console.log('  Connection ID:', doc.id);
          console.log('  - Athlete ID:', conn.athleteId);
          console.log('  - Connected At:', conn.connectedAt);
          console.log('  - Status:', conn.status);
          console.log('  - Permissions:', JSON.stringify(conn.permissions, null, 4));
          console.log('');
        });
      }
    } else {
      console.log('❌ Invite code JOSE9249 not found in database');
    }
  } catch (error) {
    console.error('❌ Error:', error.message);
  }

  process.exit(0);
}

checkConnection();
