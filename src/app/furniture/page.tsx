import { Suspense } from "react"; import Catalog from "@/components/products/Catalog";
export const metadata={title:"Furniture"}; export default function Page(){return <Suspense><Catalog department="Furniture"/></Suspense>}
