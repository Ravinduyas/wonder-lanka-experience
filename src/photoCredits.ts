// Place photos from Wikimedia Commons (src/assets/places). Their licences require
// crediting the author and licence, which the footer does with this list.
export interface PhotoCredit {
  subject: string;
  author: string;
  licence: string;
  licenceUrl: string;
  file: string; // Wikimedia Commons file name
}

const FAL = { licence: 'Free Art License 1.3', licenceUrl: 'https://artlibre.org/licence/lal/en/' };
const BYSA3 = { licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' };
const BYSA4 = { licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };

export const photoCredits: PhotoCredit[] = [
  { subject: 'Sigiriya', author: 'Wrobell', ...BYSA3, file: 'Sigiriya_(141688197).jpeg' },
  { subject: 'Temple of the Tooth, Kandy', author: 'A.Savin', ...FAL, file: 'SL_Kandy_asv2020-01_img33_Sacred_Tooth_Temple.jpg' },
  { subject: 'Galle Fort lighthouse', author: 'A.Savin', ...FAL, file: 'SL_Galle_Fort_asv2020-01_img24.jpg' },
  { subject: 'Ruwanwelisaya, Anuradhapura', author: 'A.Savin', ...FAL, file: 'SL_Anuradhapura_asv2020-01_img11_Ruwanwelisaya_Stupa.jpg' },
  { subject: 'Mirissa beach', author: 'Ji-Elle', ...BYSA3, file: 'Mirissa-Plage_(3).jpg' },
  { subject: 'Sri Lankan tusker elephant', author: 'Sumudusoyza007', ...BYSA4, file: 'Tuskers_of_Sri_Lanka.jpg' },
  { subject: 'Sri Lankan leopard', author: 'Charles J. Sharp', ...BYSA4, file: 'Sri_Lankan_leopard_(Panthera_pardus_kotiya)_female_5.jpg' },
  { subject: 'Bentota beach', author: 'Vincent van Zeijst', ...BYSA3, file: 'Sri_Lanka,_Bentota,_beach_(2).JPG' },
  { subject: 'Tea plantation, Haputale', author: 'Adbar', ...BYSA3, file: 'Tea_plantation_Haputale.jpg' },
  { subject: 'Nuwara Eliya', author: 'Abdul malik77', ...BYSA4, file: 'NuwaraEliya_from_top.jpg' },
  { subject: 'Sri Lankan rice and curry', author: 'Lankan Foodie', ...BYSA4, file: 'Sri_Lankan_Rice_and_Curry.jpg' },
  { subject: 'Vatadage, Polonnaruwa', author: 'Lankapic', licence: 'CC BY 2.5', licenceUrl: 'https://creativecommons.org/licenses/by/2.5/', file: 'Vatadage.jpg' },
  { subject: 'Arugam Bay beach', author: 'Dennis Sylvester Hurd', licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', file: 'Beach_of_Arugam_Bay.jpg' },
];

export const commonsUrl = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`;
