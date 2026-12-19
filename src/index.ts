import { PostToInstagram } from './postToInstagram.js';
import { updateQuote, listQuotes } from './supabase/index.js';
export async function main() {
    const postToIG = new PostToInstagram();
    const quotes = await listQuotes({ status: 'pending', limit: 1 });
    const quoteData = quotes.length > 0 ? quotes[0] : null;
    if (!quoteData) {
        console.error('No valid quote data found.');
        return;
    }
    console.log('Quote fetched', quoteData);
    postToIG.publishSingleImage(quoteData.url, `Follow to see more content like this! ${quoteData.hashtags.join(' ')}`, quoteData.title)
        .then((result) => {
            console.log('Image published to Instagram:', result);
            // After successful posting, approve the quote in Firebase
            updateQuoteStatus(quoteData.id);
        })
        .catch((error) => {
            console.error('Error publishing image to Instagram:', error);
        });
}

async function updateQuoteStatus(id: string) {
    updateQuote(id, { status: "posted" })
        .then((approvalResult) => {
            console.log('Quote status updated in Database:', approvalResult);
        })
        .catch((error) => {
            console.error('Error updating quote in Database:', error);
        });
}
// updateQuoteStatus("00eee846-0490-4030-b717-c1625d6b3215").catch((error) => {
//     console.error('Error in main execution:', error);
//     process.exitCode = 1;
// });

main().catch((error) => {
    console.error('Error in main execution:', error);
    process.exitCode = 1;
});