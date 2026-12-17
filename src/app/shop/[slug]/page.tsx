import { notFound } from "next/navigation"; import { getProduct, products } from "@/data/products"; import ProductView from "./ProductView";
export function generateStaticParams(){return products.map(p=>({slug:p.slug}))}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params,p=getProduct(slug);if(!p)notFound();return <ProductView p={p}/>}

