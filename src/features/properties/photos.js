const files = import.meta.glob('../../assets/properties/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

/** Each photo is saved at two widths. The browser picks one with `srcSet` and `sizes`. */
export function getPhotoSources(name) {
  const small = files[`../../assets/properties/${name}-480.webp`];
  const large = files[`../../assets/properties/${name}-960.webp`];
  return { src: large, srcSet: `${small} 480w, ${large} 960w` };
}
