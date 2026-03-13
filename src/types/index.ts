export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  images: string[];
}

export type RootStackParamList = {
  Gallery: undefined;
  ProductDetail: { productId: string };
};
