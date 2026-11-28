import { v2 as cloudinary } from 'cloudinary';

import publishSingleImage from posttoinstagram;
interface Post {
    hook: string,
    body: string,
    footer: string
}

const {
    CLOUDINARY_URL = "cloudinary://867249415118857:ZS0N7-YcKJG7SvIEhopkfHjBD3E@y5joy12o",
    CLOUDINARY_CLOUD_NAME = "y5joy12o",
    CLOUDINARY_BG_ID = 'template_2', // Public ID of your 1080x1350 background in Cloudinary
    IG_USER_ID = 'daily.thecuriousmind',
    IG_ACCESS_TOKEN = "490a0762ac2819528e4a36604dcdcb59",
    IG_HANDLE = '@daily.thecuriousmind',
    //   GH_PAT,
    //   GITHUB_REPOSITORY, // Automatically provided by GitHub Actions (format: "owner/repo")
} = process.env;

function buildCloudinaryUrl(post: Post) {
    const { hook, body, footer } = post;

    const encode = (str: string) => encodeURIComponent(str)
    //.replace(/%2C/ig, '%252C').replace(/%2F/ig, '%252F');

    return cloudinary.url(CLOUDINARY_BG_ID, {
        CLOUDINARY_URL: CLOUDINARY_URL,
        cloud_name: CLOUDINARY_CLOUD_NAME,
        secure: true,
        transformation: [
            // { width: 1080, height: 1350, crop: 'fill' },
            {
                overlay: { font_family: 'Montserrat', font_size: 50, font_weight: 'bold', letter_spacing: 2, text: encode(hook) },
                color: '#f38969',
                gravity: 'north',
                width: 860,
                y: 180,
            },
            {
                overlay: { font_family: 'Roboto Mono', font_size: 55, text_align: 'center', letter_spacing: 4, font_style: 'italic', text: encode(body) },
                color: '#D6B875',
                width: 860,
                crop: 'fit',
                gravity: 'center',
            },
            {
                overlay: { font_family: 'Montserrat', font_size: 48, font_weight: 'bold', text: encode(footer) },
                color: '#ffffff',
                gravity: 'south_east',
                width: 860,
                x: 100,
                y: 100,
            },
        ],
    })
}



publishSingleImage()



/*
const GRAPH_BASE_URL = 'https://instagram.com';
async function publishToInstagram(imageUrl: string, caption: string) {
    console.log('Creating Instagram media container...');
    const createRes = await fetch(`${GRAPH_BASE_URL}/${IG_USER_ID}/media`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${IG_ACCESS_TOKEN}` },
        body: JSON.stringify({ image_url: imageUrl, caption }),
    });

    const createData = await createRes.json();
    if (!createRes.ok) throw new Error(`Container creation failed: ${JSON.stringify(createData)}`);

    const containerId = createData.id;
    let status = 'IN_PROGRESS';
    let attempts = 0;

    while (status !== 'FINISHED' && attempts < 10) {
        await sleep(3000);
        attempts++;
        const statusRes = await fetch(`${GRAPH_BASE_URL}/${containerId}?fields=status_code`, {
            headers: { Authorization: `Bearer ${IG_ACCESS_TOKEN}` },
        });
        const statusData = await statusRes.json();
        status = statusData.status_code;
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

    console.log(`Post published successfully! Media ID: ${publishData.id}`);
}
*/

/*
https://res.cloudinary.com/y5joy12o/image/upload/co_rgb:f38969,g_north,l_text:Montserrat_50_bold_letter_spacing_2:Why%2520is%2520it%2520easier%2520to%2520give%2520advice%2520than%2520to%2520follow%2520it%253F,w_860,y_180/c_fit,co_rgb:D6B875,g_center,l_text:Roboto%20Mono_55_italic_center_letter_spacing_4:Seeing%2520someone%2520else's%2520situation%2520from%2520a%2520distance%2520can%2520make%2520it%2520easier%2520to%2520identify%2520options.%2520When%2520it's%2520our%2520own%2520problem%252C%2520emotions%2520and%2520personal%2520stakes%2520can%2520cloud%2520our%2520judgement.,w_860/co_rgb:ffffff,g_south_east,l_text:Montserrat_48_bold:Are%2520you%2520better%2520at%2520solving%2520other%2520people's%2520problems%2520or%2520your%2520own%253F,w_860,x_100,y_100/template_2?_a=BAMAROZY0
*/






const post: Post = {
    hook: "Why is it easier to give advice than to follow it?",
    body: "Seeing someone else's situation from a distance can make it easier to identify options. When it's our own problem, emotions and personal stakes can cloud our judgement.",
    footer: "Are you better at solving other people's problems or your own?"
}
//console.log(buildCloudinaryUrl(post))