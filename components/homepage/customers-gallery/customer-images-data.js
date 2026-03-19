const imageNames = Array.from({ length: 25 }, (_, index) => `${index + 13}.jpg`);


export const customerImages = imageNames.map(name => ({
  src: `/gallerypage-images/${name}`,
  alt: `Gallery Image ${name.replace(/\.[^/.]+$/, "")}`
}));