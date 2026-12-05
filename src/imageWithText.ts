import 'dotenv/config';
import { v2 as cloudinary } from 'cloudinary';

const {
    CLOUDINARY_URL,
    CLOUDINARY_CLOUD_NAME,
    CLOUDINARY_BG_ID = 'light_1', // Public ID of your 1080x1350 background in Cloudinary
} = process.env;

export class ImageWithText {

    constructor() {
    }

    public buildCloudinaryUrl(title: string, content: string, caption: string): Promise<string> {

        const encode = (str: string) => encodeURIComponent(str)
        //Merriweather  Roboto Mono Cinzel
        return Promise.resolve(cloudinary.url(CLOUDINARY_BG_ID, {
            CLOUDINARY_URL: CLOUDINARY_URL,
            cloud_name: CLOUDINARY_CLOUD_NAME,
            secure: true,
            transformation: [
                {
                    overlay: { font_family: 'Merriweather', font_size: 55, font_weight: 'bold', letter_spacing: 1, text: encode(title) },
                    color: '#070707',
                    gravity: 'north',
                    width: 950,
                    y: 100,
                },
                {
                    overlay: { font_family: 'Roboto Mono', font_size: 60, text_align: 'center', letter_spacing: 1, font_style: 'italic', text: encode(content) },
                    color: '#020202',
                    width: 950,
                    crop: 'fit',
                    gravity: 'north', //'center',
                    y: 300
                },
                {
                    overlay: { font_family: 'Cinzel', font_size: 50, text_align: 'center', font_weight: 'normal', text: encode(caption) },
                    color: '#070707',
                    gravity: 'south_east',
                    width: 900,
                    crop: 'fit',
                    x: 100,
                    y: 100,
                },
            ],
        }))
    }
}

//Example usage
// run(){
//     const imgWithText = new ImageWithText();
//     console.log(imgWithText.buildCloudinaryUrl("A day on Venus is longer than its year!","Venus takes 243 Earth days to rotate once, but only 225 Earth days to orbit the Sun.","Imagine celebrating your birthday before your first day is even over! Would you live on Venus?"));
// }








//publishSingleImage()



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






