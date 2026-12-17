import { Product } from "@/types";

const imgs = {
  sofa: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1400&q=85",
  chair: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1400&q=85",
  table: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=1400&q=85",
  bed: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=85",
  office: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1400&q=85",
  tv: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=1400&q=85",
  fridge: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=1400&q=85",
  cooker: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1400&q=85",
  ac: "https://images.unsplash.com/photo-1631545806609-5d1428f5d0a6?auto=format&fit=crop&w=1400&q=85",
  appliance: "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=1400&q=85"
};

const raw: Array<[string,string,string,string,number,string,Product["stock"],number,string]> = [
  ["Luxury Three-Seater Sofa","Furniture","Living Room","Smooth Living",685000,"sofa","In Stock",7,"Hardwood frame · stain-resistant fabric"],
  ["Modern L-Shaped Sectional","Furniture","Living Room","Smooth Living",1120000,"sofa","Preorder",4,"Modular form · deep foam cushions"],
  ["Aria Accent Chair","Furniture","Living Room","Smooth Living",245000,"chair","In Stock",12,"Bouclé upholstery · oak legs"],
  ["Oakline TV Console","Furniture","Living Room","Woodcraft",320000,"table","In Stock",8,"Natural oak veneer · cable management"],
  ["Sculpted Coffee Table","Furniture","Living Room","Woodcraft",185000,"table","In Stock",10,"Solid wood · matte walnut finish"],
  ["Executive Office Desk","Furniture","Office Furniture","Workform",395000,"office","In Stock",6,"180 cm wide · lockable drawers"],
  ["Ergonomic Mesh Office Chair","Furniture","Office Furniture","Workform",275000,"chair","In Stock",16,"Lumbar support · adjustable arms"],
  ["Aster Six-Seater Dining Set","Furniture","Dining & Kitchen","Woodcraft",795000,"table","Preorder",3,"Ash wood · six upholstered seats"],
  ["Upholstered King Bed Frame","Furniture","Bedroom","Smooth Living",620000,"bed","In Stock",5,"King size · performance linen"],
  ["Haven Queen Bed Frame","Furniture","Bedroom","Smooth Living",485000,"bed","Restocking",0,"Queen size · winged headboard"],
  ["Four-Door Walnut Wardrobe","Furniture","Bedroom","Woodcraft",730000,"bed","In Stock",4,"Four doors · soft-close hinges"],
  ["CloudRest Orthopaedic Mattress","Furniture","Bedroom","CloudRest",340000,"bed","In Stock",15,"12-inch hybrid · medium firm"],
  ["Marble-Top Side Table","Furniture","Living Room","Woodcraft",145000,"table","In Stock",13,"Sintered stone · brass-tone base"],
  ["Compact Writing Desk","Furniture","Office Furniture","Workform",210000,"office","In Stock",11,"120 cm wide · cable port"],
  ["Hisense 55-inch 4K Smart TV","Electronics","Televisions & Audio","Hisense",495000,"tv","In Stock",18,"4K UHD · Dolby Vision · VIDAA"],
  ["Samsung 65-inch Crystal UHD TV","Electronics","Televisions & Audio","Samsung",920000,"tv","In Stock",7,"4K UHD · HDR10+ · Tizen"],
  ["LG 50-inch AI ThinQ Smart TV","Electronics","Televisions & Audio","LG",565000,"tv","In Stock",9,"4K UHD · webOS · AI Sound"],
  ["Hisense 320L Double Door Fridge","Electronics","Refrigerators & Freezers","Hisense",620000,"fridge","In Stock",10,"No frost · inverter compressor"],
  ["Nexus 250L Refrigerator","Electronics","Refrigerators & Freezers","Nexus",385000,"fridge","In Stock",14,"Low energy · large freezer"],
  ["Haier Thermocool 200L Freezer","Electronics","Refrigerators & Freezers","Haier Thermocool",520000,"fridge","Restocking",0,"Chest freezer · 100-hour retention"],
  ["Maxi 60cm Gas Cooker","Electronics","Kitchen & Home Appliances","Maxi",465000,"cooker","In Stock",13,"4 burners · gas oven · grill"],
  ["Scanfrost 8kg Front Load Washer","Electronics","Kitchen & Home Appliances","Scanfrost",535000,"appliance","In Stock",8,"8 kg · inverter · 15 programs"],
  ["Midea 1.5HP Split Air Conditioner","Electronics","Air Conditioners & Cooling","Midea",445000,"ac","In Stock",20,"1.5 HP · copper condenser"],
  ["LG 2HP Dual Inverter AC","Electronics","Air Conditioners & Cooling","LG",835000,"ac","Preorder",5,"2 HP · dual inverter · Wi-Fi"],
  ["Sumec Firman 3.3kVA Generator","Electronics","Power & Protection","Sumec Firman",485000,"appliance","In Stock",12,"3.3 kVA · key start · petrol"],
  ["Rite-Tek 2000VA Stabilizer","Electronics","Power & Protection","Rite-Tek",89500,"appliance","In Stock",24,"2000 VA · delay protection"],
  ["Polystar 25L Digital Microwave","Electronics","Kitchen & Home Appliances","Polystar",148000,"appliance","In Stock",18,"25 L · digital timer · grill"],
  ["Skyrun 500W Power Blender","Electronics","Kitchen & Home Appliances","Skyrun",67500,"appliance","In Stock",30,"500 W · 1.5 L jar"],
  ["Samsung 2.1ch Wireless Soundbar","Electronics","Televisions & Audio","Samsung",295000,"tv","In Stock",11,"Wireless subwoofer · Bluetooth"],
  ["Midea 90L Compact Refrigerator","Electronics","Refrigerators & Freezers","Midea",225000,"fridge","Out of Stock",0,"Compact form · reversible door"],
  ["Hisense 43-inch Smart TV","Electronics","Televisions & Audio","Hisense",315000,"tv","In Stock",16,"Full HD · VIDAA · Wi-Fi"],
  ["Nexus 1HP Split Air Conditioner","Electronics","Air Conditioners & Cooling","Nexus",345000,"ac","In Stock",10,"1 HP · turbo mode · R410A"]
];

export const products: Product[] = raw.map((p, i) => ({
  id: i + 1, slug: p[0].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""), name: p[0],
  department: p[1] as Product["department"], category: p[2], brand: p[3], price: p[4], compareAt: i % 5 === 0 ? Math.round(p[4] * 1.14) : undefined,
  image: imgs[p[5] as keyof typeof imgs], images: [imgs[p[5] as keyof typeof imgs]], stock: p[6], quantity: p[7],
  description: `${p[0]} brings considered design and dependable performance to modern Nigerian homes. Selected for quality, comfort and everyday ease.`,
  specs: Object.fromEntries(p[8].split(" · ").map((x, n) => [n === 0 ? "Highlight" : `Feature ${n + 1}`, x])),
  warranty: p[1] === "Electronics" ? "Manufacturer warranty summary available on request." : "Craftsmanship coverage details available on request.",
  delivery: p[1] === "Furniture" ? "Delivery estimate confirmed based on size and destination." : "Lagos 2–5 business days; outside Lagos 5–8 business days.",
  featured: i % 4 === 0 || i === 14 || i === 17, isNew: i % 6 === 1
}));

export const brands = [...new Set(products.map(p => p.brand))];
export const categories = [...new Set(products.map(p => p.category))];
export const getProduct = (slug: string) => products.find(p => p.slug === slug);

