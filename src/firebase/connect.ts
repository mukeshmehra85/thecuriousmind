import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import * as fs from 'fs';
import * as path from 'path';
import type { GeneratedContent } from '../types/content/types.js';
// import.meta.dirname;
// 1. Initialize Firebase Admin
const serviceAccount = JSON.parse(
    fs.readFileSync(path.resolve(import.meta.dirname, '../../thecuriousmind-db-firebase-adminsdk-fbsvc-12100e1ed6.json'), 'utf8')
);

initializeApp({
    credential: cert(serviceAccount),
});

const db = getFirestore();

export async function getSingleQuote(): Promise<GeneratedContent | null> {
    try {
        console.log('getSingleQuote');
        // Query the 'quotes' collection for documents with 'pending' status
        const querySnapshot = await db.collection('quotes')
            .where('status', '==', 'pending')
            .limit(1)
            .get();

        // Check if at least one document was found
        if (!querySnapshot.empty) {
            const firstDoc = querySnapshot.docs[0];
            // console.log('found.', firstDoc);
            if (firstDoc && firstDoc.exists) {
                // console.log(`Document ID: ${firstDoc.id}`);
                //console.log('Data:', firstDoc.data());
                return { ...firstDoc.data(), id: firstDoc.id } as GeneratedContent;
            }
        } else {
            console.log('No pending quotes found.');
            return null; // or throw an error, or return a default value, depending on your needs
        }
    } catch (error) {
        console.error('Error fetching pending quote:', error);
        return null;
    }
    return null; // This line is redundant but ensures a return type of Promise<GeneratedContent | null>
}

export async function approveQuote(documentId: string): Promise<boolean> {
    try {
        // Get a reference to the specific document using its ID
        const docRef = db.collection('quotes').doc(documentId);

        // Perform the update
        await docRef.update({
            status: 'approved',
            approvedAt: new Date().toDateString() // Highly recommended to record when it was updated
        });

        console.log(`Document ${documentId} successfully updated!`);
        return true;
    } catch (error) {
        // Note: The .update() method fails if the document does not exist in the database
        console.error('Error updating document:', error);
        return false;
    }
}

// Example usage
approveQuote('4NmODdKdw2Jzg5MQFG2I').catch((error) => {
    console.error('Error in approveQuote:', error);
});


/*getSingleQuote().catch((error) => {
    console.error('Error in getSingleQuote:', error);
});*/
// Execute
//publishToFirestore(records, 'quotes');
