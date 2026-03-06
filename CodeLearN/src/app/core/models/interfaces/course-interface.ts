export interface Course {
  id: number | string;
  title: string;
  description: string;
  price: number;
  rating: number; 
  image: string;
  category: string; 
  level: string;    
  videoPreviewId: string;
}