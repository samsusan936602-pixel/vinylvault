#!/usr/bin/env python3
"""VinylVault product catalog generator with deterministic local asset paths."""
import json, os

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_JSON = os.path.join(BASE, "public", "data", "products.json")

def get_imgs(product_id, n=3):
    return [f"/images/products/{product_id}-{number}.webp" for number in range(1, n + 1)]

P = [
("Premium Walnut Record Crate","storage","storage-boxes",89.99,129.99,"best","Solid Walnut Wood","80-100 records",'15" x 13" x 11"',"9 lbs","Wood Finish",["Walnut","Oak","Black"]),
("Handcrafted Vinyl Storage Box","storage","storage-boxes",119.99,159.99,"sale","Birch Plywood + Walnut Veneer","100 records",'14" x 14" x 14"',"12 lbs","Color",["Natural","Dark Walnut","Espresso"]),
("Modular Record Organizer","storage","storage-boxes",149.99,None,None,"MDF + Wood Veneer","120 records",'16" x 15" x 13"',"15 lbs","Size",["50 LP","100 LP","150 LP"]),
("Stackable Vinyl Storage Cube","storage","storage-boxes",69.99,89.99,None,"MDF + Matte Finish","60 records",'13" x 13" x 13"',"7 lbs","Color",["Black","Walnut","White"]),
("Retro Record Carrier Case","storage","storage-boxes",59.99,79.99,"new","Wood + Faux Leather Wrap","30 records",'14" x 8" x 11"',"5 lbs","Color",["Cognac","Black","Tan"]),
("Deluxe Vinyl Record Cabinet","storage","shelves",279.99,349.99,"best","Solid Pine + Metal Hardware","200 records",'36" x 16" x 30"',"45 lbs","Finish",["Natural Pine","Dark Walnut","Charcoal"]),
("Wall-Mounted Record Shelf","storage","shelves",129.99,169.99,None,"Solid Oak","80 records",'36" x 6" x 14"',"18 lbs","",[]),
("Industrial Pipe Record Shelf","storage","shelves",189.99,229.99,"new","Steel Pipe + Pine Wood","100 records",'40" x 8" x 15"',"22 lbs","Pipe Finish",["Black","Galvanized","Antique Brass"]),
("Modular Grid Storage Wall","storage","shelves",249.99,299.99,None,"Powder-Coated Steel","150 records",'48" x 12" x 36"',"30 lbs","Configuration",["2-Tier","3-Tier","4-Tier"]),
("Floating Vinyl Display Ledge","storage","shelves",79.99,99.99,None,"Walnut Wood","40 records",'24" x 5" x 12"',"8 lbs","",[]),
("A-Z Alphabetical Record Dividers","storage","dividers",24.99,34.99,"best","Acrylic","26 dividers",'12.5" x 12.5"',"2 lbs","Style",["Clear","Gold Lettering","Black Text"]),
("Genre Record Dividers Set","storage","dividers",29.99,39.99,None,"Wood + Laser Engraving","20 dividers",'12.5" x 12.5"',"3 lbs","",[]),
("Premium Metal Record Dividers","storage","dividers",39.99,49.99,"new","Brushed Aluminum","36 dividers",'13" x 13"',"4 lbs","",[]),
("Collection Label Tabs","storage","dividers",14.99,19.99,None,"Cardstock + Plastic","50 tabs",'4" x 2"',"0.5 lbs","",[]),
("Flip-Through Record Stand Divider","storage","dividers",34.99,44.99,None,"Wood + Metal","10 dividers",'14" x 14"',"3 lbs","",[]),
("Double-Wide Record Storage Trunk","storage","storage-boxes",199.99,259.99,"sale","Solid Wood + Metal Corners","150 records",'28" x 15" x 14"',"28 lbs","Finish",["Walnut","Oak","Black"]),
("Compact Desktop Record Holder","storage","storage-boxes",44.99,59.99,None,"Bamboo","25 records",'10" x 7" x 9"',"3 lbs","",[]),
("Chest-Style Vinyl Archive Box","storage","storage-boxes",99.99,129.99,None,"Cedar Wood","70 records",'16" x 12" x 10"',"10 lbs","",[]),
("Minimalist Steel Record Rack","storage","shelves",109.99,139.99,"new","Powder-Coated Steel","90 records",'18" x 14" x 24"',"14 lbs","Color",["Matte Black","White","Gold"]),
("Ladder-Style Record Display Shelf","storage","shelves",159.99,199.99,None,"Oak + Brass Hardware","60 records",'24" x 18" x 60"',"20 lbs","",[]),
("Vinyl Cleaning Starter Kit","cleaning","cleaning-kits",49.99,79.99,"best","Multi-component Kit","Full cleaning system",'12" x 8" x 4"',"2 lbs","Kit Size",["Standard","Deluxe","Pro"]),
("Complete Record Care Kit Pro","cleaning","cleaning-kits",79.99,99.99,"sale","Professional Grade","200+ cleanings",'14" x 10" x 5"',"3 lbs","",[]),
("Carbon Fiber Anti-Static Record Brush","cleaning","brushes",19.99,29.99,"best","Carbon Fiber Bristles","Lifetime use",'6" x 1.5"',"0.2 lbs","Style",["Standard","Deluxe","Mini"]),
("Velvet Record Cleaning Brush","cleaning","brushes",24.99,34.99,None,"Velvet Pad + Aluminum Handle","Lifetime use",'7" x 2"',"0.3 lbs","",[]),
("Anti-Static Carbon Brush Pro","cleaning","brushes",34.99,44.99,"new","Premium Carbon Fiber","Lifetime use",'8" x 2"',"0.4 lbs","Color",["Black","Silver"]),
("Stylus Cleaning Brush","cleaning","stylus-care",12.99,19.99,None,"Goat Hair Bristles","Lifetime use",'3" x 0.5"',"0.05 lbs","",[]),
("Stylus Care Kit with Solution","cleaning","stylus-care",22.99,29.99,"best","Brush + Cleaning Fluid","100+ applications",'4" x 2" x 1"',"0.2 lbs","",[]),
("Magic Stylus Cleaner Gel","cleaning","stylus-care",16.99,24.99,"new","High-Density Gel","6 months daily use",'2" x 2" x 0.8"',"0.1 lbs","",[]),
("Record Cleaning Fluid Concentrate","cleaning","cleaning-kits",18.99,25.99,None,"Alcohol-Free Solution","500ml",'8" x 3" x 3"',"1 lb","Size",["250ml","500ml","1 Liter"]),
("Microfiber Record Cleaning Cloths (3-Pack)","cleaning","brushes",14.99,21.99,None,"Ultra-Fine Microfiber","3 cloths",'12" x 12"',"0.3 lbs","",[]),
("Spin-Clean Record Washer System","cleaning","cleaning-kits",79.99,99.99,"best","Plastic Basin + Velvet Pads","Manual bath system",'14" x 8" x 6"',"4 lbs","Color",["Black","Red","Clear"]),
("Anti-Static Vinyl Cleaning Spray","cleaning","brushes",15.99,22.99,None,"Surfactant-Free Formula","8 oz bottle",'6" x 3" x 2"',"0.6 lbs","",[]),
("Record Cleaning Brush with Handle","cleaning","brushes",27.99,37.99,"new","Goat Hair + Wood Handle","Lifetime use",'9" x 3"',"0.3 lbs","",[]),
("Cotton Record Sleeves Dust Covers","cleaning","cleaning-kits",19.99,29.99,None,"Cotton + Anti-Static Lining","10 pack",'12.5" x 12.5"',"0.5 lbs","",[]),
("Professional Stylus Force Gauge","cleaning","stylus-care",34.99,49.99,"sale","Digital Scale","0.01g - 200g",'3" x 1.5" x 0.5"',"0.2 lbs","",[]),
("Record Cleaning Sponge Kit","cleaning","brushes",16.99,23.99,None,"Anti-Static Sponge","5 sponges",'6" x 4"',"0.2 lbs","",[]),
("Ultimate Vinyl Deep Cleaning Set","cleaning","cleaning-kits",89.99,119.99,"best","Complete System","Full restoration kit",'16" x 12" x 6"',"5 lbs","Kit Type",["Basic","Advanced","Professional"]),
("Anti-Static Gun for Records","cleaning","brushes",29.99,39.99,"new","Plastic + Piezo Electric","50,000 uses",'5" x 3" x 1"',"0.3 lbs","",[]),
("Turntable Dust Cover","cleaning","cleaning-kits",39.99,54.99,None,"Acrylic","Universal fit",'17" x 14" x 6"',"1.5 lbs","",[]),
("Record Inner Sleeve Replacement Pack","cleaning","cleaning-kits",21.99,31.99,"sale","Rice Paper + Anti-Static","50 sleeves",'12.5" x 12.5"',"2 lbs","",[]),
("Acrylic Album Display Stand","display","stands",34.99,49.99,"best",'3/8" Clear Acrylic',"1-3 albums",'8" x 4" x 6"',"1 lb","Size",["Single","Double","Triple"]),
("Walnut Wood Album Display Stand","display","stands",44.99,59.99,None,"Solid Walnut","1-4 albums",'10" x 5" x 7"',"1.5 lbs","Finish",["Walnut","Oak","Black"]),
("Floating Album Cover Frame","display","frames",49.99,69.99,"best","Wood Frame + Acrylic Face","1 LP cover",'13" x 13" x 1.5"',"2 lbs","Frame Color",["Black","Walnut","White","Gold"]),
("Wall-Mounted Record Display Frame","display","frames",59.99,79.99,None,"Aluminum Frame + Glass","1 LP cover",'13" x 13" x 2"',"3 lbs","",[]),
("Flip-Through Album Display Stand","display","stands",69.99,89.99,"new","Wood + Metal Rods","8-12 albums",'14" x 8" x 10"',"4 lbs","Wood",["Walnut","Oak","Black"]),
("Triple Album Wall Display Shelf","display","stands",79.99,99.99,None,"Solid Oak","3 albums",'40" x 4" x 13"',"6 lbs","",[]),
("Vinyl Record Clock (Non-Playing)","display","stands",54.99,74.99,"new","Recycled Vinyl + Clock Mechanism","Wall clock",'12" diameter',"1 lb","Design",["Minimal","Numbers","Geometric"]),
("Gold-Trimmed Album Frame","display","frames",69.99,89.99,"sale","Wood + Gold Leaf Trim","1 LP cover",'13" x 13" x 1.5"',"2.5 lbs","",[]),
("Desktop Now Playing Stand","display","stands",29.99,39.99,"best","Acrylic","1 LP",'7" x 4" x 5"',"0.5 lbs","Color",["Clear","Black","Gold"]),
("Gallery Wall Album Frame Set (3-Pack)","display","frames",129.99,169.99,"sale","Wood Frames","3 LP covers",'3 x 13" x 13"',"7 lbs","Finish",["Black","Walnut","Mixed"]),
("Record Coat: Display Sleeve Protector","display","frames",24.99,34.99,None,"Clear PVC","5 protectors",'12.5" x 12.5"',"0.3 lbs","",[]),
("Acrylic Easel Stand for Albums","display","stands",19.99,27.99,None,'3/16" Acrylic',"1 album",'8" x 3" x 6"',"0.5 lbs","",[]),
("Wooden LP Cradle Display","display","stands",39.99,52.99,"new","Cherry Wood","1 LP",'9" x 4" x 7"',"1 lb","",[]),
("Magnetic Floating Record Frame","display","frames",79.99,99.99,"new","Acrylic + Magnets","1 LP cover",'13" x 13" x 1"',"2 lbs","",[]),
("Vinyl Record Wall Display Rail","display","stands",89.99,119.99,None,"Aluminum Rail","6 albums",'48" x 3" x 12"',"5 lbs","Length",["24 inch","36 inch","48 inch"]),
("Hexagonal Honeycomb Display Shelf","display","stands",59.99,79.99,None,"MDF + Matte Finish","3 LPs",'20" x 18" x 5"',"4 lbs","Color",["White","Black","Walnut"]),
("Minimalist Steel Album Stand","display","stands",27.99,37.99,None,"Powder-Coated Steel Wire","1-2 albums",'8" x 3" x 5"',"0.5 lbs","Color",["Black","Gold","Silver"]),
("Collector's Shadow Box Frame","display","frames",89.99,119.99,"sale","Deep Wood Frame + Glass","1 LP + sleeve",'14" x 14" x 2"',"4 lbs","Finish",["Black","Walnut","Natural"]),
("Rotating Album Display Base","display","stands",44.99,59.99,"new","Wood + Steel Bearing","1 LP",'8" diameter x 2"',"1.5 lbs","",[]),
("Multi-Album Floor Display Easel","display","stands",99.99,129.99,None,"Solid Wood + Brass","5 albums",'18" x 14" x 48"',"12 lbs","",[]),
("Anti-Vibration Turntable Pads","turntable","setup",29.99,39.99,"best","Isolation Silicone","Set of 4 pads",'2" diameter x 0.8"',"0.3 lbs","Color",["Black","Grey","Blue"]),
("Cork Turntable Mat","turntable","setup",19.99,27.99,None,"Natural Cork","Universal fit",'11.5" diameter x 0.15"',"0.2 lbs","",[]),
("Rubber Turntable Mat Premium","turntable","setup",24.99,32.99,None,"High-Density Rubber","Universal fit",'11.5" diameter x 0.2"',"0.4 lbs","",[]),
("Record Weight Stabilizer","turntable","setup",39.99,54.99,"best","Stainless Steel + Felt Base","Universal spindle",'2.5" diameter x 1"',"1 lb","Finish",["Silver","Black","Gold"]),
("Aluminum Record Weight Clamp","turntable","setup",49.99,69.99,"new","CNC Aluminum","Universal spindle",'3" diameter x 1.2"',"0.8 lbs","Color",["Silver","Black","Gunmetal"]),
("Felt Turntable Slipmat","turntable","setup",14.99,21.99,None,"Wool Felt","Universal 12\"",'11.5" diameter',"0.15 lbs","Color",["Black","Grey","Cream","Gold"]),
("Turntable Isolation Platform","turntable","setup",119.99,149.99,"sale","MDF + Sorbothane Feet","Up to 25 lbs",'15" x 13" x 1.5"',"6 lbs","Finish",["Black","Walnut"]),
("Cable Management Clips (12-Pack)","turntable","cable-org",12.99,18.99,None,"Silicone","12 clips",'2" x 1" each',"0.2 lbs","Color",["Black","White","Mixed"]),
("Audio Cable Organizer Wrap","turntable","cable-org",15.99,22.99,None,"Velcro + Neoprene","6 wraps",'8" x 2" each',"0.3 lbs","",[]),
("Premium RCA Audio Cables","turntable","cable-org",34.99,49.99,"best","OFC Copper + Gold Plated","3ft pair",'36" length',"0.5 lbs","Length",["3ft","6ft","10ft"]),
("Headphone Stand Wooden","turntable","listening",34.99,44.99,None,"Walnut Wood","1 headphone",'6" x 4" x 10"',"1 lb","Wood",["Walnut","Oak","Black"]),
("Aluminum Headphone Stand","turntable","listening",29.99,39.99,"new","CNC Aluminum","1 headphone",'5" x 4" x 9"',"0.8 lbs","Color",["Silver","Black","Space Gray"]),
("Remote Control Holder","turntable","listening",19.99,27.99,None,"Leather + MDF","4 remotes",'7" x 4" x 5"',"0.5 lbs","Color",["Black","Brown","Tan"]),
("Turntable Bubble Level","turntable","setup",9.99,14.99,None,"Acrylic + Liquid","1 level",'2" diameter',"0.1 lbs","",[]),
("Anti-Static Turntable Mat","turntable","setup",27.99,37.99,"new","Carbon-Infused Rubber","Universal 12\"",'11.5" diameter',"0.3 lbs","",[]),
("Record Spindle Adapter Set","turntable","setup",11.99,16.99,None,"Aluminum","45 RPM adapters",'1.5" diameter',"0.1 lbs","Style",["Standard","Pop-Up","Spider"]),
("Cable Sleeve Management System","turntable","cable-org",17.99,24.99,None,"Neoprene","6ft sleeve",'72" x 4"',"0.4 lbs","Color",["Black","Grey"]),
("Turntable Dust Brush Set","turntable","setup",18.99,25.99,None,"Goat Hair + Microfiber","3 piece set","Various","0.3 lbs","",[]),
("Ground Wire Upgrade Kit","turntable","cable-org",14.99,21.99,None,"OFC Copper + Spade Lugs","Universal ground",'36" length',"0.2 lbs","",[]),
("Turntable Spirit Level Trio","turntable","setup",19.99,27.99,"sale","Aluminum Housing","3 levels",'2" each',"0.3 lbs","",[]),
("Speaker Stand Pair","listening-room","furniture",149.99,199.99,"best","MDF + Steel","Pair 50 lbs each",'12" x 12" x 28"',"24 lbs","Finish",["Black","Walnut","White"]),
("Ambient LED Strip for Shelf","listening-room","lighting",29.99,39.99,"new","LED + Remote","6.6ft strip",'78" length',"0.5 lbs","Color Temp",["Warm White","RGB","Tunable"]),
("Vintage Edison Bulb String Lights","listening-room","lighting",24.99,34.99,None,"Edison LED Bulbs","10 bulbs 12ft",'144" length',"1 lb","",[]),
("Record Stand with Storage","listening-room","furniture",199.99,259.99,"sale","Solid Pine + Metal","80 records + turntable",'20" x 16" x 32"',"35 lbs","Finish",["Natural","Dark Walnut","Black"]),
("Wall Art: Vinyl Groove Print","listening-room","organization",44.99,59.99,None,"Canvas Print",'24" x 36"','24" x 36"',"3 lbs","Size",["16x24","24x36","36x48"]),
("Cable Floor Cover Strip","listening-room","organization",19.99,27.99,None,"Rubber","6ft strip",'72" x 3"',"1 lb","",[]),
("Vinyl Record Coaster Set","listening-room","organization",18.99,25.99,"best","MDF + Cork Base","6 coasters",'4" diameter each',"0.8 lbs","Design",["Classic","Retro","Jazz"]),
("Display Spot Light for Albums","listening-room","lighting",39.99,49.99,"new","Aluminum + LED","Adjustable spotlight",'4" x 3" x 6"',"1 lb","",[]),
("Media Storage Tower","listening-room","furniture",129.99,169.99,None,"MDF + Veneer","120 records",'16" x 12" x 40"',"22 lbs","Color",["Walnut","Black","Espresso"]),
("Acoustic Wall Panel Set (4-Pack)","listening-room","organization",89.99,119.99,"sale","Polyester Felt","4 panels",'12" x 12" each',"3 lbs","Color",["Grey","Beige","Black","Terracotta"]),
("Vinyl Lover Gift Set","gifts","gift-sets",69.99,99.99,"best","Gift Boxed Set","Brush + Cloth + Stylus Care",'10" x 8" x 4"',"2 lbs","Box Color",["Black","Kraft","Gold"]),
("Record Collector Gift Box","gifts","gift-sets",89.99,119.99,"sale","Premium Gift Box","Storage + Cleaning + Display",'14" x 10" x 6"',"4 lbs","",[]),
("Starter Collector Gift Kit","gifts","gift-sets",49.99,69.99,"new","Gift Boxed","Brush + Dividers + Frame",'12" x 10" x 4"',"2.5 lbs","",[]),
("Audiophile Premium Gift Bundle","gifts","gift-sets",129.99,159.99,"best","Premium Collection","Full accessory kit",'16" x 12" x 8"',"6 lbs","Tier",["Standard","Premium","Deluxe"]),
("Holiday Vinyl Accessory Gift Pack","gifts","gift-sets",59.99,79.99,None,"Festive Gift Box","Cleaning kit + Stand",'12" x 10" x 5"',"3 lbs","",[]),
]

PREF = {"storage":"ST","cleaning":"CL","display":"DP","turntable":"TT","listening-room":"LR","gifts":"GF"}

def gen_desc(name, cat):
    t = {"storage":"crafted from premium materials to keep your vinyl collection organized and protected",
         "cleaning":"delivers professional-grade vinyl care to keep your records sounding pristine",
         "display":"transforms your favorite album covers into stunning wall art and display pieces",
         "turntable":"enhances your turntable performance with precision engineering",
         "listening-room":"elevates your listening space with thoughtful design and premium materials",
         "gifts":"the perfect gift for any vinyl collector, beautifully packaged and curated"}
    return f"The {name} {t.get(cat,'is a premium vinyl accessory')}."

def main():
    products = []
    for idx, row in enumerate(P, 1):
        name,cat,sub,price,compare,badge,mat,cap,dim,wt,vname,vopts = row
        variants = [{"name":vname,"options":vopts}] if vname and vopts else []
        products.append({
            "id": f"VV-{idx:03d}",
            "sku": f"VV-{PREF.get(cat,'XX')}-{idx:03d}",
            "name": name,
            "category": cat,
            "subcategory": sub,
            "price": price,
            "comparePrice": compare,
            "description": gen_desc(name, cat),
            "longDescription": f"Crafted from {mat}, this {name} offers {cap} in a {dim} form factor. Every detail meets the demands of serious vinyl collectors.",
            "specs": {"material":mat,"capacity":cap,"dimensions":dim,"weight":wt},
            "variants": variants,
            "images": get_imgs(f"VV-{idx:03d}"),
            "sourceUrl": f"https://vinylvault.com/product/VV-{idx:03d}",
            "rating": round(4.5 + ((idx * 7) % 6) / 10, 1),
            "reviewCount": 24 + ((idx * 37) % 464),
            "badge": badge,
            "inStock": idx % 10 != 0,
        })
    with open(OUT_JSON, "w", encoding="utf-8") as f:
        json.dump(products, f, indent=2, ensure_ascii=False)
    all_imgs = [img for p in products for img in p["images"]]
    unique = len(set(all_imgs))
    print(f"Products: {len(products)}")
    print(f"Image refs: {len(all_imgs)}")
    print(f"Unique images: {unique}")
    print(f"Zero reuse: {unique == len(all_imgs)}")
    cats = {}
    for p in products: cats[p["category"]] = cats.get(p["category"],0)+1
    for c,n in sorted(cats.items()): print(f"  {c}: {n}")
    print(f"Wrote: {OUT_JSON}")

if __name__ == "__main__":
    main()
