import { doc, getDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';

export async function checkConnectionStatus(inviteCode: string) {
  try {
    console.log(`🔍 Checking invite code: ${inviteCode}\n`);

    // Check if invite code exists
    const inviteDoc = await getDoc(doc(db, 'inviteCodes', inviteCode));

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
        return {
          success: false,
          message: 'No connections found',
          coachId,
        };
      } else {
        console.log(`✅ Found ${connectionsSnapshot.size} connection(s):\n`);
        const connections: any[] = [];

        for (const docSnap of connectionsSnapshot.docs) {
          const conn = docSnap.data();
          console.log('  Connection ID:', docSnap.id);
          console.log('  - Athlete ID:', conn.athleteId);
          console.log('  - Connected At:', conn.connectedAt);
          console.log('  - Status:', conn.status);
          console.log('  - Permissions:', conn.permissions);

          // Get athlete details
          const athleteDoc = await getDoc(doc(db, 'users', conn.athleteId));
          if (athleteDoc.exists()) {
            const athleteData = athleteDoc.data();
            console.log('  - Athlete Name:', athleteData.name);
            console.log('  - Athlete Email:', athleteData.email);
          }
          console.log('');

          connections.push({
            id: docSnap.id,
            ...conn,
            athleteName: athleteDoc.exists() ? athleteDoc.data().name : 'Unknown',
          });
        }

        return {
          success: true,
          connections,
          coachId,
        };
      }
    } else {
      console.log('❌ Invite code not found in database');
      return {
        success: false,
        message: 'Invite code not found',
      };
    }
  } catch (error: any) {
    console.error('❌ Error:', error.message);
    return {
      success: false,
      message: error.message,
    };
  }
}
