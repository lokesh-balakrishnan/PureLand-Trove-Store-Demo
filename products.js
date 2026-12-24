// Edit this file to change products. Prices and unconfirmed weights are samples.
const PRODUCTS = [
 {id:'turmeric',name:'Turmeric Powder',cat:'spices',weight:'250 g',grams:250,price:149,was:175,badge:'Best seller',desc:'Bright, earthy turmeric powder for everyday cooking, pickles and warm milk.'},
 {id:'chilli',name:'Red Chilli Flakes',cat:'spices',weight:'100 g',grams:100,price:129,badge:'New',desc:'Coarse red chilli flakes with seeds, for tempering, marinades and finishing.'},
 {id:'ginger',name:'Ginger Powder',cat:'spices',weight:'200 g',grams:200,price:199,was:230,desc:'Dried and ground ginger for chai, curries and baking.'},
 {id:'jaggery',name:'Jaggery Cubes',cat:'sweet',weight:'1 kg',grams:1000,price:180,desc:'Sugarcane jaggery in easy-to-measure cubes for sweets and daily use.'},
 {id:'jaggery-powder',name:'Jaggery Powder',cat:'sweet',weight:'500 g',grams:500,price:120,was:140,badge:'Easy to use',desc:'Free-flowing jaggery powder that dissolves quickly in tea, coffee and batters.'},
 {id:'basmati',name:'Basmati Rice',cat:'rice',weight:'5 kg',grams:5000,price:749,badge:'New',desc:'Extra long grain basmati rice for biryani, pulao and everyday meals.'}
];
const COMBOS = [
 {id:'kitchen',name:'Kitchen Essentials',items:['turmeric','chilli'],off:10},
 {id:'sweet',name:'Jaggery Pair',items:['jaggery','jaggery-powder'],off:10}
];
const FREE_SHIP = 499, SHIP = 49;
