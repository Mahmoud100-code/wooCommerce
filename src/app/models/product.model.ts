export interface ProductVariation {
  id: string;
  color?: string;
  colorHex?: string;
  size?: string;
  price: number;
  salePrice?: number;
  stock: number;
  sku: string;
  image?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  subCategory?: string;
  tags: string[];
  description: string;
  shortDescription: string;
  price: number;
  salePrice?: number;
  images: string[];
  rating: number;
  reviewCount: number;
  stock: number;
  sku: string;
  isFeatured: boolean;
  isBestSeller: boolean;
  isNew: boolean;
  weight?: number;
  dimensions?: { l: number; w: number; h: number };
  colors?: string[];
  sizes?: string[];
  variations?: ProductVariation[];
  specifications?: { [key: string]: string };
  relatedIds?: string[];
}
