import './Gallery.css';

const Gallery = () => {
  // Using placeholder fashion/lifestyle images
  const galleryImages = [
    '/images/emerald_jellaba.png',
    '/images/ivory_caftan.png',
    '/images/navy_velvet.png',
    '/images/rose_jellaba.png',
    '/images/gold_caftan.png'
  ];

  return (
    <div className="gallery-page">
      <div className="page-header">
        <div className="container text-center">
          <h1>Lookbook</h1>
          <p className="text-muted">A glimpse into the world of Maison Caftan.</p>
        </div>
      </div>

      <div className="container section pt-0">
        <div className="masonry-grid">
          {galleryImages.map((src, index) => (
             <div className="masonry-item" key={index}>
               <img src={src} alt={`Lookbook ${index + 1}`} loading="lazy" />
               <div className="masonry-overlay">
                 <a href="https://www.instagram.com/zineb_bouzekri_couture/" target="_blank" rel="noopener noreferrer">@zineb_bouzekri_couture</a>
               </div>
             </div>
          ))}
        </div>
        
        <div className="text-center mt-xl">
           <a href="https://www.instagram.com/zineb_bouzekri_couture/" target="_blank" rel="noopener noreferrer" className="btn btn-outline masonry-follow-btn">
             Follow Us on Instagram
           </a>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
