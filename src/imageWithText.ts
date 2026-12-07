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
        console.log(CLOUDINARY_BG_ID, CLOUDINARY_URL, CLOUDINARY_CLOUD_NAME);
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