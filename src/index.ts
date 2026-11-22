import { v2 as cloudinary } from 'cloudinary';
interface Post {
    hook: string,
    body: string,
    footer: string
}

const {
    CLOUDINARY_URL = "cloudinary://867249415118857:ZS0N7-YcKJG7SvIEhopkfHjBD3E@y5joy12o",
    CLOUDINARY_CLOUD_NAME = "y5joy12o",
    CLOUDINARY_BG_ID = 'template_2', // Public ID of your 1080x1350 background in Cloudinary
    //   IG_USER_ID,
    //   IG_ACCESS_TOKEN,
    //   IG_HANDLE = '@yourpagehandle',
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
                overlay: { font_family: 'Roboto Mono', font_size: 55, text_align: 'center', letter_spacing: 4,font_style: 'italic',  text: encode(body) },
                color: '#D6B875',
                width: 860,
                crop: 'fit',
                gravity: 'center',
            },
            {
                overlay: { font_family: 'Montserrat', font_size: 48, font_weight: 'bold',text: encode(footer) },
                color: '#ffffff',
                gravity: 'south_east',
                width: 860,
                x:100,
                y: 100,
            },
        ],
    })
}
const post: Post = {
    hook: "Why is it easier to give advice than to follow it?",
    body: "Seeing someone else's situation from a distance can make it easier to identify options. When it's our own problem, emotions and personal stakes can cloud our judgement.",
    footer: "Are you better at solving other people's problems or your own?"
}
console.log(buildCloudinaryUrl(post))