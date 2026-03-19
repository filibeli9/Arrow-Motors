
const imageNames = Array.from({ length: 36}, (_, index) => `${index + 1}.jpg`);

export const images = imageNames.map(name => ({
  src: `/gallerypage-images/${name}`,
  alt: `Gallery Image ${name.replace(/\.[^/.]+$/, "")}`
}));
