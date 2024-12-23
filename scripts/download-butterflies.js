import fs from 'fs';
import https from 'https';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Créer le dossier public/butterflies s'il n'existe pas
const butterfliesDir = path.join(__dirname, '..', 'public', 'butterflies');
if (!fs.existsSync(butterfliesDir)) {
  fs.mkdirSync(butterfliesDir, { recursive: true });
}

const butterflyIds = [
  'c9e5da10eeaf8d1b2be7d81359d6e3dc',  // Premier papillon
  'f602c64d85223a5f1bd96ca9496dc213',  // Deuxième papillon
  'c9e5da10eeaf8d1b2be7d81359d6e3dc',  // Troisième papillon (même que le premier)
  'f602c64d85223a5f1bd96ca9496dc213'   // Quatrième papillon (même que le deuxième)
];

function downloadGif(id, index) {
  const url = `https://hayssam.my.canva.site/depolluons/video/${id}.gif`;
  const filePath = path.join(butterfliesDir, `butterfly${index + 1}.gif`);
  
  console.log(`Downloading butterfly ${index + 1} from ${url}`);
  
  const file = fs.createWriteStream(filePath);
  
  https.get(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'image/gif,image/webp,*/*',
      'Referer': 'https://hayssam.my.canva.site/depolluons',
      'Origin': 'https://hayssam.my.canva.site'
    }
  }, (response) => {
    if (response.statusCode === 200) {
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`Successfully downloaded butterfly${index + 1}.gif`);
      });
    } else {
      fs.unlink(filePath, () => {});
      console.error(`Failed to download butterfly ${index + 1}. Status code: ${response.statusCode}`);
      console.log('Response headers:', response.headers);
    }
  }).on('error', (err) => {
    fs.unlink(filePath, () => {});
    console.error(`Error downloading butterfly ${index + 1}:`, err.message);
  });
}

// Télécharger tous les GIFs
butterflyIds.forEach((id, index) => {
  downloadGif(id, index);
});
