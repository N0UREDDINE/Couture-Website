const Jimp = require('jimp');
const path = require('path');

async function main() {
  const imgPath = path.resolve('./public/images/logo.png');
  const img = await Jimp.read(imgPath);
  
  img.scan(0, 0, img.bitmap.width, img.bitmap.height, function(x, y, idx) {
    const r = this.bitmap.data[idx];
    const g = this.bitmap.data[idx+1];
    const b = this.bitmap.data[idx+2];
    
    // Calculate brightness
    const avg = (r + g + b) / 3;
    
    // If it's mostly white, make it transparent
    if (avg > 240) {
      this.bitmap.data[idx + 3] = 0;
    } else if (avg > 150) {
      // Soften the edges (anti-aliasing)
      // Map avg from 150-240 to alpha 255-0
      const alpha = 255 - ((avg - 150) * (255 / 90));
      this.bitmap.data[idx + 3] = alpha;
      
      // we also want to push the edge color towards the gold color (approx 197, 160, 89)
      // so we don't get white halos
      if (avg > 200) {
        this.bitmap.data[idx] = 197;
        this.bitmap.data[idx+1] = 160;
        this.bitmap.data[idx+2] = 89;
      }
    }
  });

  await img.writeAsync(imgPath);
  console.log('Logo background removed successfully!');
}

main().catch(console.error);
