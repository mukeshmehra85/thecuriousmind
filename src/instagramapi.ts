import 'dotenv/config';
const API_VERSION = 'v27.0';
// Use 'https://facebook.com' if authenticating via Facebook Login instead of Instagram Login
const BASE_URL = `https://facebook.com/${API_VERSION}`;

const IG_USER_ID = process.env.IG_USER_ID;
const ACCESS_TOKEN = process.env.IG_ACCESS_TOKEN;

if (!IG_USER_ID || !ACCESS_TOKEN) {
    throw new Error('Missing IG_USER_ID or IG_ACCESS_TOKEN in environment variables.');
}

interface ContainerResponse {
    id: string;
}

interface StatusResponse {
    id: string;
    status_code: 'EXPIRED' | 'ERROR' | 'FINISHED' | 'IN_PROGRESS' | 'PUBLISHED';
}

interface PublishResponse {
    id: string;
}

/**
 * Helper for Instagram Graph API POST requests
 */
async function postGraph<T>(endpoint: string, payload: Record<string, string>): Promise<T> {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${ACCESS_TOKEN}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
    });

    const data = await response.json();
    if (!response.ok) {
        throw new Error(`Instagram API Error: ${JSON.stringify(data)}`);
    }
    return data as T;
}

/**
 * Step 1: Create a Media Container
 */
async function createMediaContainer(options: {
    imageUrl?: string;
    videoUrl?: string;
    caption: string;
}): Promise<string> {
    const payload: Record<string, string> = {
        caption: options.caption,
    };

    if (options.videoUrl) {
        payload.media_type = 'REELS';
        payload.video_url = options.videoUrl;
    } else if (options.imageUrl) {
        payload.image_url = options.imageUrl;
    } else {
        throw new Error('Either imageUrl or videoUrl must be provided.');
    }

    const res = await postGraph<ContainerResponse>(`/${IG_USER_ID}/media`, payload);
    return res.id;
}

/**
 * Step 2: Poll until the container finishes processing
 */
async function waitForProcessing(containerId: string, maxAttempts = 10): Promise<void> {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        const url = `${BASE_URL}/${containerId}?fields=status_code&access_token=${ACCESS_TOKEN}`;
        const response = await fetch(url);
        const data = (await response.json()) as StatusResponse;

        console.log(`Attempt ${attempt}: Container status is ${data.status_code}`);

        if (data.status_code === 'FINISHED') {
            return;
        }

        if (data.status_code === 'ERROR' || data.status_code === 'EXPIRED') {
            throw new Error(`Media processing failed with status: ${data.status_code}`);
        }

        // Wait 5 seconds before checking again
        await new Promise((resolve) => setTimeout(resolve, 5000));
    }

    throw new Error('Timed out waiting for Instagram to process media.');
}

/**
 * Step 3: Publish the processed container
 */
async function publishContainer(containerId: string): Promise<string> {
    const res = await postGraph<PublishResponse>(`/${IG_USER_ID}/media_publish`, {
        creation_id: containerId,
    });
    return res.id;
}

/**
 * Main execution flow
 */
async function main() {
    try {
        const imageURL = "https://res.cloudinary.com/y5joy12o/image/upload/co_rgb:f38969,g_north,l_text:Montserrat_50_bold_letter_spacing_2:Why%2520is%2520it%2520easier%2520to%2520give%2520advice%2520than%2520to%2520follow%2520it%253F,w_860,y_180/c_fit,co_rgb:D6B875,g_center,l_text:Roboto%20Mono_55_italic_center_letter_spacing_4:Seeing%2520someone%2520else's%2520situation%2520from%2520a%2520distance%2520can%2520make%2520it%2520easier%2520to%2520identify%2520options.%2520When%2520it's%2520our%2520own%2520problem%252C%2520emotions%2520and%2520personal%2520stakes%2520can%2520cloud%2520our%2520judgement.,w_860/co_rgb:ffffff,g_south_east,l_text:Montserrat_48_bold:Are%2520you%2520better%2520at%2520solving%2520other%2520people's%2520problems%2520or%2520your%2520own%253F,w_860,x_100,y_100/template_2?_a=BAMAROZY0"

        console.log('1. Creating media container...');
        const containerId = await createMediaContainer({
            imageUrl: imageURL,
            caption: 'Hello from the Instagram Graph API using TypeScript! 🚀',
        });
        console.log(`Container created: ${containerId}`);

        console.log('2. Waiting for media processing...');
        await waitForProcessing(containerId);

        console.log('3. Publishing post...');
        const publishedPostId = await publishContainer(containerId);
        console.log(`Success! Published Post ID: ${publishedPostId}`);
    } catch (error) {
        console.error('Failed to publish to Instagram:', error);
    }
}

main();
