import { v2 as cloudinary } from 'cloudinary';
//import sodium from 'libsodium-wrappers';
/*
const {
  CLOUDINARY_CLOUD_NAME,
  CLOUDINARY_BG_ID = 'https://res.cloudinary.com/y5joy12o/image/upload/v1795288708/Untitled_Design.png', // Public ID of your 1080x1350 background in Cloudinary
  IG_USER_ID,
  IG_ACCESS_TOKEN,
  IG_HANDLE = '@yourpagehandle',
  GH_PAT,
  GITHUB_REPOSITORY, // Automatically provided by GitHub Actions (format: "owner/repo")
} = process.env;
*/
const imagePath="https://res.cloudinary.com/y5joy12o/image/upload/v1795288708/Untitled_Design.png"
const bannerUrl = cloudinary.url(imagePath, {
  transformation: [
   // { width: 1280, height: 720, crop: 'fill', gravity: 'auto' },
    {
      overlay: { font_family: 'Arial', font_size: 64, font_weight: 'bold', text: 'Hello World' },
      color: 'white',
      gravity: 'south_east',
      x: 24,
      y: 24
    },
    { fetch_format: 'auto', quality: 'auto' }
  ],
  secure: true
});
console.log(bannerUrl);

/*function buildCloudinaryUrl({ hook, body, footer }) {
  const encode = (str: string | number | boolean) => encodeURIComponent(str).replace(/%2C/g, '%252C').replace(/%2F/g, '%252F');

  return cloudinary.url(CLOUDINARY_BG_ID, {
    secure: true,
    transformation: [
      { width: 1080, height: 1350, crop: 'fill' },
      {
        overlay: { font_family: 'Montserrat', font_size: 42, font_weight: 'bold', text: encode(hook) },
        color: '#FFD700',
        gravity: 'north',
        y: 180,
      },
      {
        overlay: { font_family: 'Roboto', font_size: 54, text_align: 'center', text: encode(body) },
        color: '#FFFFFF',
        width: 860,
        crop: 'fit',
        gravity: 'center',
      },
      {
        overlay: { font_family: 'Montserrat', font_size: 32, text: encode(footer) },
        color: '#A0A0A0',
        gravity: 'south',
        y: 160,
      },
    ],
  });
}*/