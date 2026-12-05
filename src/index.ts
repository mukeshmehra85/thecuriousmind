import { ImageWithText } from './imageWithText.js';
import { PostToInstagram } from './postToInstagram.js';
import { getSingleQuote } from './firebase/connect.js';
import { approveQuote } from './firebase/connect.js';
import type { GeneratedContent } from './types/content/types.js';

export async function main() {
    const imgWithText = new ImageWithText();
    const postToIG = new PostToInstagram();
    const quoteData = await getSingleQuote() as GeneratedContent | null;

    if (!quoteData) {
        console.error('No valid quote data found.');
        return;
    }

    const imgURL = await imgWithText.buildCloudinaryUrl(quoteData.title, quoteData.content, quoteData.caption);
    console.log('Generated Image URL:', imgURL);
    postToIG.publishSingleImage(imgURL, `Follow to see more content like this! ${quoteData.hashtags.join(' ')}`, quoteData.title)
        .then((result) => {
            console.log('Image published to Instagram:', result);
            // After successful posting, approve the quote in Firebase
            approveQuote(quoteData.id)
                .then((approvalResult) => {
                    console.log('Quote approved in Firebase:', approvalResult);
                })
                .catch((error) => {
                    console.error('Error approving quote in Firebase:', error);
                });
        })
        .catch((error) => {
            console.error('Error publishing image to Instagram:', error);
        });
}
main().catch((error) => {
    console.error('Error in main execution:', error);
});