import {MetadataRoute} from "next";export default function robots():MetadataRoute.Robots{return {rules:{userAgent:"*",allow:"/",disallow:"/admin"},sitemap:"https://smoothinnovation.com/sitemap.xml"}}
