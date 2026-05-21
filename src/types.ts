export type ServiceProps = {
  id: string;
  name: string;
  description: string;
  price?: string;
  duration?: string;
  category: 'Hair' | 'Spa' | 'Academy';
};

export type GalleryImageProps = {
  id: string;
  url: string;
  alt: string;
  span?: boolean;
};
