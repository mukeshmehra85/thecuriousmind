import 'dotenv/config';
interface InstagramApiResponse {
    id?: string;
    status_code?: 'EXPIRED' | 'ERROR' | 'FINISHED' | 'IN_PROGRESS' | 'PUBLISHED';
    error?: {
        message: string;
        type: string;
        code: number;
    };
}
const {
    IG_USER_ID = process.env.IG_APP_ID,
    IG_ACCESS_TOKEN = "EAAjbi0NjcqoBTMTyYjgI5wqYpU7MA137G63vKygYeGPF12XQZBm4hUyrk0NedtY1gcZBAXvZBZCaTeTTIV1PhU9nRZAcA6mNM25f8zwCqF0CZCdZBayZAuktbvSmORaxpkTtKPtNh6h2RMAcoLcHWf7OMdqqAdHZCuEgV1j22ZCMQZBMcBIWD5AY5EkdKukZBYsGidWHxqxjizt5Mb2bOZAOaXhAaKTy3ivrx67agatZBRX4jkVchy6ZB0DiAZDZD",
    igUserId = IG_USER_ID as string,
} = process.env;
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const GRAPH_VERSION = 'v27.0';
const BASE_URL = `https://graph.facebook.com`;
export class PostToInstagram {
    constructor() {

    }
    public async publishSingleImage(imageUrl: string, caption: string, altText?: string): Promise<string> {
        const headers = {
            Authorization: `Bearer ${IG_ACCESS_TOKEN}`,
            'Content-Type': 'application/json',
        };

        // Step 1: Create the media container
        const graphURL = `${BASE_URL}/${GRAPH_VERSION}/${igUserId}/media`
        console.log(graphURL)
        const createRes = await fetch(graphURL, {
            method: 'POST',
            headers,
            body: JSON.stringify({
                image_url: imageUrl,
                caption,
                ...(altText && { alt_text: altText }),
            }),
        });

        const createData = (await createRes.json()) as InstagramApiResponse;
        if (!createRes.ok || !createData.id) {
            throw new Error(`Container creation failed: ${JSON.stringify(createData.error || createData)}`);
        }

        const containerId = createData.id;

        // Step 2: Poll container status until Meta finishes downloading/processing
        let isReady = false;
        for (let attempt = 0; attempt < 10; attempt++) {
            const statusRes = await fetch(`${BASE_URL}/${containerId}?fields=status_code`, {
                method: 'GET',
                headers: { Authorization: `Bearer ${IG_ACCESS_TOKEN}` },
            });

            const statusData = (await statusRes.json()) as InstagramApiResponse;

            if (statusData.status_code === 'FINISHED') {
                isReady = true;
                break;
            }

            if (statusData.status_code === 'ERROR' || statusData.status_code === 'EXPIRED') {
                throw new Error(`Media processing failed with status: ${statusData.status_code}`);
            }

            await sleep(3000); // Wait 3 seconds before checking again
        }

        if (!isReady) {
            throw new Error('Timed out waiting for Instagram to process the image container.');
        }

        // Step 3: Publish the container
        const publishRes = await fetch(`${BASE_URL}/${igUserId}/media_publish`, {
            method: 'POST',
            headers,
            body: JSON.stringify({
                creation_id: containerId,
            }),
        });

        const publishData = (await publishRes.json()) as InstagramApiResponse;
        if (!publishRes.ok || !publishData.id) {
            throw new Error(`Publish failed: ${JSON.stringify(publishData.error || publishData)}`);
        }

        return publishData.id; // Returns the live Instagram Media ID
    }
}



// Example usage:
/*async function run() {
    const IG_USER_ID = process.env.IG_APP_ID;
    const IG_ACCESS_TOKEN = process.env.IG_ACCES_TOKEN//"EAAjbi0NjcqoBTG0iASpGO3UG9FziQbykHOlxueTNlDdfFRYdtmtjbd06sqygPTwgZC56HkKwjjcdz7nRCmqmDQ8dOI7l5sENUO5QVn9yf8lu06PPhSAam1gXsEncZBtSPPD2WS5a3GgHZC61cSVafF7cyHQ38iwg5ZALSw7xrmsAHQ8LJBtV4uMZCt3sVZAsECb5PE5wkWOTCPdF5WnTdcasQZBaejq7HqfciUdf6iK593MeY7zdAZDZD
    const igUserId = IG_USER_ID as string;
    const accessToken = IG_ACCESS_TOKEN as string;
    const imageURL = "https://res.cloudinary.com/y5joy12o/image/upload/co_rgb:f38969,g_north,l_text:Montserrat_50_bold_letter_spacing_2:Why%2520is%2520it%2520easier%2520to%2520give%2520advice%2520than%2520to%2520follow%2520it%253F,w_860,y_180/c_fit,co_rgb:D6B875,g_center,l_text:Roboto%20Mono_55_italic_center_letter_spacing_4:Seeing%2520someone%2520else's%2520situation%2520from%2520a%2520distance%2520can%2520make%2520it%2520easier%2520to%2520identify%2520options.%2520When%2520it's%2520our%2520own%2520problem%252C%2520emotions%2520and%2520personal%2520stakes%2520can%2520cloud%2520our%2520judgement.,w_860/co_rgb:ffffff,g_south_east,l_text:Montserrat_48_bold:Are%2520you%2520better%2520at%2520solving%2520other%2520people's%2520problems%2520or%2520your%2520own%253F,w_860,x_100,y_100/template_2?_a=BAMAROZY0"
    try {
        const postToIG = new PostToInstagram();
        const mediaId = await postToIG.publishSingleImage(
            igUserId,
            accessToken,
            imageURL,
            'Posted automatically via TypeScript! 🚀 #coding',
            'Descriptive alt text for accessibility'
        );
        console.log('Successfully published! Media ID:', mediaId);
    } catch (err) {
        console.error(err);
    }
}

//run();*/


















/*async function publishToInstagram(imageUrl: string, caption: string) {
    console.log('Creating Instagram media container...');
    const createRes = await fetch(`${GRAPH_BASE_URL}/${IG_USER_ID}/media`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${IG_ACCESS_TOKEN}` },
        body: JSON.stringify({ image_url: imageUrl, caption }),
    });

    const createData = await createRes.json();
    if (!createRes.ok) throw new Error(`Container creation failed: ${JSON.stringify(createData)}`);

    const containerId = (createData as { id: string }).id;
    console.log('Created container...',containerId);
    let status = 'IN_PROGRESS';
    let attempts = 0;

    while (status !== 'FINISHED' && attempts < 10) {
        await sleep(3000);
        attempts++;
        const statusRes = await fetch(`${GRAPH_BASE_URL}/${containerId}?fields=status_code`, {
            headers: { Authorization: `Bearer ${IG_ACCESS_TOKEN}` },
        });
        const statusData = await statusRes.json();
        status = (statusData as { status_code: string }).status_code;
        console.log(`Polling attempt #${attempts}: ${status}`);

        if (status === 'ERROR' || status === 'EXPIRED') {
            throw new Error(`Container processing error: ${JSON.stringify(statusData)}`);
        }
    }

    if (status !== 'FINISHED') throw new Error('Timed out waiting for container processing.');

    console.log('Publishing container live...');
    const publishRes = await fetch(`${GRAPH_BASE_URL}/${IG_USER_ID}/media_publish`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${IG_ACCESS_TOKEN}` },
        body: JSON.stringify({ creation_id: containerId }),
    });

    const publishData = await publishRes.json();
    if (!publishRes.ok) throw new Error(`Publish failed: ${JSON.stringify(publishData)}`);

    console.log(`Post published successfully! Media ID: ${publishData}`);
}
const imageURL = "https://res.cloudinary.com/y5joy12o/image/upload/co_rgb:f38969,g_north,l_text:Montserrat_50_bold_letter_spacing_2:Why%2520is%2520it%2520easier%2520to%2520give%2520advice%2520than%2520to%2520follow%2520it%253F,w_860,y_180/c_fit,co_rgb:D6B875,g_center,l_text:Roboto%20Mono_55_italic_center_letter_spacing_4:Seeing%2520someone%2520else's%2520situation%2520from%2520a%2520distance%2520can%2520make%2520it%2520easier%2520to%2520identify%2520options.%2520When%2520it's%2520our%2520own%2520problem%252C%2520emotions%2520and%2520personal%2520stakes%2520can%2520cloud%2520our%2520judgement.,w_860/co_rgb:ffffff,g_south_east,l_text:Montserrat_48_bold:Are%2520you%2520better%2520at%2520solving%2520other%2520people's%2520problems%2520or%2520your%2520own%253F,w_860,x_100,y_100/template_2?_a=BAMAROZY0"
publishToInstagram(imageURL, "Hello World!")*/