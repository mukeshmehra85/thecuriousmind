import { PostToInstagram } from './postToInstagram.js';
import { getNextPendingQuote, moveToPostedTable, listQuotes } from './supabase/index.js';
export async function main() {
    const postToIG = new PostToInstagram();
    const quoteData = await getNextPendingQuote();
    if (!quoteData) {
        console.error('No valid quote data found.');
        return;
    }
    const hashTags = quoteData.hashtags.join(' ').includes('#') ? quoteData.hashtags.join(' ') : quoteData.hashtags.join(' #');
    console.log('Quote fetched', quoteData);
    postToIG.publishSingleImage(quoteData.url, `Follow to see more content like this! ${hashTags}`, quoteData.title)
        .then((result) => {
            console.log('Image published to Instagram:', result);
            // After successful posting, move the quote to posted table
            moveToPostedTable(quoteData.id);
        })
        .catch((error) => {
            console.error('Error publishing image to Instagram:', error);
        });
}

// async function updateQuoteStatus(id: string) {
//     updateQuote(id, { status: "posted" })
//         .then((approvalResult) => {
//             console.log('Quote status updated in Database:', approvalResult);
//         })
//         .catch((error) => {
//             console.error('Error updating quote in Database:', error);
//         });
// }

async function moveQuoteToPostedTable(id: string) {
    moveToPostedTable(id);
}

async function moveAllPostedquotes() {
    const allPostedQuotes = await listQuotes({ status: "posted" })
    for (let quote of allPostedQuotes) {
        moveQuoteToPostedTable(quote.id);
    }
    console.log(allPostedQuotes)
}
//moveAllPostedquotes();
// moveQuoteToPostedTable("09b5f630-9969-4b1f-a6cc-a040b06e11c7").catch((error) => {
//     console.error('Error in main execution:', error);
//     process.exitCode = 1;
// });
// updateQuoteStatus("00eee846-0490-4030-b717-c1625d6b3215").catch((error) => {
//     console.error('Error in main execution:', error);
//     process.exitCode = 1;
// });

main().catch((error) => {
    console.error('Error in main execution:', error);
    process.exitCode = 1;
});
