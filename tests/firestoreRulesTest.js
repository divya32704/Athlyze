// Simple Firestore security rules tests using @firebase/rules-unit-testing
// Run after installing the dependency:
// npm install --save-dev @firebase/rules-unit-testing
// Then run: node tests/firestoreRulesTest.js

const fs = require('fs');
const path = require('path');
const {
    initializeTestEnvironment,
    assertSucceeds,
    assertFails,
} = require('@firebase/rules-unit-testing');
const { collection, query, where, getDocs, addDoc } = require('firebase/firestore');

(async () => {
    const rules = fs.readFileSync(path.resolve(__dirname, '..', 'firestore.rules'), 'utf8');

    const testEnv = await initializeTestEnvironment({
        projectId: 'athlyze-test',
        firestore: { rules },
    });

    try {
        // Seed user documents (write with admin privileges)
        await testEnv.withSecurityRulesDisabled(async (admin) => {
            const db = admin.firestore();
            await db.collection('users').doc('adminUser').set({ uid: 'adminUser', userType: 'admin' });
            await db.collection('users').doc('coach1').set({ uid: 'coach1', userType: 'coach' });
            await db.collection('users').doc('other').set({ uid: 'other', userType: 'athlete' });

            // Seed an invite code created by coach1
            await db.collection('inviteCodes').add({ code: 'ABC123', createdBy: 'coach1', isActive: true, createdAt: Date.now(), maxUses: 1, usedCount: 0, expiresAt: Date.now() + 86400000 });
        });

        // Contexts
        const coachCtx = testEnv.authenticatedContext({ uid: 'coach1' });
        const coachDb = coachCtx.firestore();

        const adminCtx = testEnv.authenticatedContext({ uid: 'adminUser' });
        const adminDb = adminCtx.firestore();

        const otherCtx = testEnv.authenticatedContext({ uid: 'other' });
        const otherDb = otherCtx.firestore();

        // Tests
        console.log('Test: coach can list their own codes (where createdBy==uid)');
        await assertSucceeds(getDocs(query(collection(coachDb, 'inviteCodes'), where('createdBy', '==', 'coach1'))));

        console.log('Test: coach cannot list all codes (no where)');
        await assertFails(getDocs(query(collection(coachDb, 'inviteCodes'))));

        console.log('Test: admin can list all codes');
        await assertSucceeds(getDocs(query(collection(adminDb, 'inviteCodes'))));

        console.log('Test: other (athlete) cannot list coach1 codes');
        await assertFails(getDocs(query(collection(otherDb, 'inviteCodes'), where('createdBy', '==', 'coach1'))));

        console.log('Test: coach can create code with createdBy == uid');
        await assertSucceeds(addDoc(collection(coachDb, 'inviteCodes'), { code: 'NEW1', createdBy: 'coach1', isActive: true, createdAt: Date.now(), maxUses: 1, usedCount: 0, expiresAt: Date.now() + 86400000 }));

        console.log('Test: athlete cannot create invite code (not coach/admin)');
        await assertFails(addDoc(collection(otherDb, 'inviteCodes'), { code: 'BAD1', createdBy: 'other', isActive: true, createdAt: Date.now(), maxUses: 1, usedCount: 0, expiresAt: Date.now() + 86400000 }));

        console.log('\nAll tests executed (see above for pass/fail assertions).');
    } catch (err) {
        console.error('Error running tests:', err);
    } finally {
        await testEnv.cleanup();
    }
})();
