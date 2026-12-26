// 演示数据。单独替换图片时给对应条目加 image: "public/文件名.png"。
const exhibits=[
 {name:"Space Shuttle",use:"Aerospace & models",desc:"Show a scale model in a flight pose. Send its wingspan, weight and intended viewing angle."},
 {name:"Christmas Tree",use:"Seasonal gifting",desc:"Plan a holiday window or gift collection. Include your target delivery date and packaging needs."},
 {name:"Running Shoe",use:"Footwear retail",desc:"Display a single shoe above a retail plinth. Include the shoe size, weight and preferred tilt."},
 {name:"Perfume Bottle",use:"Beauty & fragrance",desc:"Showcase a fragrance launch. Specify whether the bottle is empty, filled or a replica."}
];
const products=[
 {name:"Orbit Silver",type:"Round LED display",desc:"A circular base with a fine illuminated edge for counters and showrooms.",spec:"Ø 220 × 35 mm · Brushed silver finish · Blue light ring"},
 {name:"Slate Black",type:"Square display",desc:"A low-profile square base for retail shelves and branded fixtures.",spec:"200 × 200 × 38 mm · Graphite finish · White light strip"},
 {name:"Grove Walnut",type:"Wood finish display",desc:"A compact wood finish concept for gifting and lifestyle collections.",spec:"120 × 120 × 65 mm · Walnut finish · Gold tone disc"},
 {name:"Core Module",type:"OEM integration",desc:"A levitation module concept for integration into your own enclosure. Share a drawing of the available space.",spec:"100 × 100 × 30 mm · Open board · External supply"}
];
const steps=[
 ["01　Define the load","Specify the object weight, dimensions, center of gravity and preferred floating height."],
 ["02　Choose a finish","Select a shape, surface material, lighting color and logo placement."],
 ["03　Review a sample","Check balance, viewing angle, rotation and packaging before approving a production design."],
 ["04　Plan the order","Confirm quantity, destination, power plug, documentation and delivery schedule."]];
const faq=[
 ["How do I select a model?","Start with the weight of the object alone. Include a photo and base dimensions so the mounting hardware can be assessed separately."],
 ["Can I request a branded sample?","Include the artwork size and required finish in your inquiry. Sample cost, minimum quantity and lead time depend on the design."],
 ["Which documents are available?","Specify your market and model when requesting documentation. The display and its power adapter should be identified separately."],
 ["What happens when power is lost?","Ask for a power-off demonstration with the proposed mount and load before approving the sample."]];
if(typeof module!=='undefined') module.exports={products,exhibits,steps,faq};

const projectLabel='Custom project';
