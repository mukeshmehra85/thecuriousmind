import { ImageWithText } from './imageWithText.js';
import { PostToInstagram } from './postToInstagram.js';

//const imgWithText = new ImageWithText();
//console.log(imgWithText.buildCloudinaryUrl("A day on Venus is longer than its year!", "Venus takes 243 Earth days to rotate once, but only 225 Earth days to orbit the Sun.", "Imagine celebrating your birthday before your first day is even over! Would you live on Venus?"));

const postToIG = new PostToInstagram();
const imgURL = "https://res.cloudinary.com/y5joy12o/image/upload/co_rgb:070707,g_north,l_text:Merriweather_55_bold_letter_spacing_1:A%2520day%2520on%2520Venus%2520is%2520longer%2520than%2520its%2520year!,w_900,y_180/c_fit,co_rgb:020202,g_center,l_text:Roboto%20Mono_70_italic_center_letter_spacing_1:Venus%2520takes%2520243%2520Earth%2520days%2520to%2520rotate%2520once%252C%2520but%2520only%2520225%2520Earth%2520days%2520to%2520orbit%2520the%2520Sun.,w_900/c_fit,co_rgb:070707,g_south_east,l_text:Cinzel_45_center:Imagine%2520celebrating%2520your%2520birthday%2520before%2520your%2520first%2520day%2520is%2520even%2520over!%2520Would%2520you%2520live%2520on%2520Venus%253F,w_860,x_100,y_100/light_1?_a=BAMAROZY0"
postToIG.publishSingleImage(imgURL, "Follow to see more content like this!")
