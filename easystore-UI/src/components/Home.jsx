import { useLoaderData } from 'react-router-dom';
import apiClient from "../api/apiClient";
import PageHeading from "./PageHeading";
import ProductListings from "./ProductListings";
export default function Home() {
  const products= useLoaderData()
  return (
    <div className="max-w-[1152px] mx-auto px-6 py-8">
      <PageHeading title="Explore Eazy Stickers!">
        Add a touch of creativity to your space with our wide range of fun and
        unique stickers. Perfect for any occasion!
      </PageHeading>
      <ProductListings products={products} />
    </div>
  );
}

export async function productsLoader(){
  try {
    
    const response = await apiClient.get("/products");
    return response.data;
  } catch (error) {
    throw new Response(error.message || "Failed to load Products.Please try again later...");
    {status:error.status || 500}
  }
  
}