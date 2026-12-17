import { Suspense } from "react"; import Catalog from "@/components/products/Catalog";
export const metadata={title:"Electronics"}; export default function Page(){return <Suspense><Catalog department="Electronics"/></Suspense>}
