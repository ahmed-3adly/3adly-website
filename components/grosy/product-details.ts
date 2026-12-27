import type { Lang } from "./catalog";

type Bilingual = Record<Lang, string>;
export type Allergen = "milk" | "gluten" | "soy" | "nuts" | "eggs" | "mustard" | "oats" | "sesame";
export type Storage = "chilled" | "dry" | "cool" | "fruitBowl" | "fridge";

/** Energy in kcal, the rest in grams, per 100 g (or 100 ml for drinks). Null when the source has no value. */
export interface Nutrition { kcal: number; fat: number | null; saturates: number | null; carbs: number | null; sugars: number | null; protein: number | null; salt: number | null }

export interface ProductDetails {
  about: Bilingual;
  storage: Storage;
  nutrition?: Nutrition;
  isDrink?: boolean;
  ingredients?: Bilingual;
  allergens?: Allergen[];
  origin?: Bilingual;
  /** Open Food Facts lists packs by barcode. USDA FoodData Central lists fresh food by its own number. */
  source: { barcode: string } | { usda: number };
}

function per100(kcal: number, fat: number | null, saturates: number | null, carbs: number | null, sugars: number | null, protein: number | null, salt: number | null): Nutrition {
  return { kcal, fat, saturates, carbs, sugars, protein, salt };
}

/** Nutrition, ingredients and allergens are copied from the source named on each product. Never estimate a missing value. */
export const PRODUCT_DETAILS: Record<string, ProductDetails> = {
  "nescafe-classic": {
    about: { en: "Instant coffee in a glass jar. Add hot water or milk and it is ready.", ar: "قهوة سريعة التحضير في عبوة زجاجية. أضف الماء الساخن أو الحليب وتصبح جاهزة." },
    storage: "dry", ingredients: { en: "100% soluble coffee.", ar: "قهوة سريعة الذوبان 100%." }, source: { barcode: "9556001118752" },
  },
  "nescafe-gold": {
    about: { en: "A smoother instant coffee in a large jar, for homes that drink it every day.", ar: "قهوة سريعة التحضير بطعم أنعم، في عبوة كبيرة تكفي الاستخدام اليومي." },
    storage: "dry", source: { barcode: "8801055709038" },
  },
  banana: {
    about: { en: "Sweet yellow bananas for breakfast, lunch boxes and smoothies.", ar: "موز أصفر حلو للفطور ووجبات المدرسة والعصائر." },
    storage: "fruitBowl", nutrition: per100(89, 0.3, 0.1, 22.8, 12.2, 1.1, 0), source: { usda: 173944 },
  },
  "almarai-laban": {
    about: { en: "Fresh laban made from cow’s milk, with vitamins A and D3. Serve it cold with rice and grills.", ar: "لبن طازج من حليب البقر مع فيتامين أ ود3. يُقدّم باردًا مع الأرز والمشاوي." },
    storage: "chilled", isDrink: true, nutrition: per100(42.8, 1.2, 0.7, 4.8, 4.8, 3.3, 0.13), ingredients: { en: "Fresh cow’s milk, culture, vitamin D3, vitamin A.", ar: "حليب بقر طازج، بادئ، فيتامين د3، فيتامين أ." }, allergens: ["milk"], source: { barcode: "6281007118231" },
  },
  nutella: {
    about: { en: "Hazelnut and cocoa spread in a small jar. Good on toast, pancakes and fruit.", ar: "كريمة البندق والكاكاو في عبوة صغيرة. لذيذة مع التوست والبان كيك والفواكه." },
    storage: "dry", nutrition: per100(542, 31, 11, 58, 56, 6.3, 0.1), ingredients: { en: "Sugar, palm oil, hazelnuts (13%), skimmed milk powder (8.7%), fat-reduced cocoa (7.4%), emulsifier (lecithins), flavouring.", ar: "سكر، زيت النخيل، بندق (13%)، حليب مجفف خالي الدسم (8.7%)، كاكاو قليل الدسم (7.4%)، مستحلب (ليسيثين)، منكهات." }, allergens: ["milk", "nuts", "soy", "oats"], source: { barcode: "7898024395232" },
  },
  tomato: {
    about: { en: "Ripe red tomatoes on the vine, for salads, sauces and sandwiches.", ar: "طماطم حمراء ناضجة على الغصن، للسلطات والصلصات والساندويتشات." },
    storage: "fruitBowl", nutrition: per100(18, 0.2, 0, 3.9, 2.6, 0.9, 0.01), source: { usda: 170457 },
  },
  coke: {
    about: { en: "The original taste in a 1 litre bottle, enough for the table.", ar: "الطعم الأصلي في زجاجة 1 لتر تكفي السفرة." },
    storage: "cool", isDrink: true, nutrition: per100(42, 0, 0, 10.6, 10.6, 0, 0), ingredients: { en: "Water, fructose-glucose syrup, carbon dioxide, colour (E150d), phosphoric acid, natural flavourings including caffeine.", ar: "ماء، شراب الفركتوز والجلوكوز، ثاني أكسيد الكربون، لون (E150d)، حمض الفوسفوريك، منكهات طبيعية تشمل الكافيين." }, source: { barcode: "5449000054227" },
  },
  kiri: {
    about: { en: "Soft cream cheese in 24 wrapped portions. Easy for lunch boxes and breakfast.", ar: "جبنة كريمية طرية في 24 قطعة مغلّفة. مناسبة للمدرسة والفطور." },
    storage: "chilled", nutrition: per100(303, 29, 19.5, 2, 2, 9, 1.3), ingredients: { en: "Pasteurised milk (53%), pasteurised cream (32%), water, milk minerals, milk proteins, lactic cultures, salt.", ar: "حليب مبستر (53%)، كريمة مبسترة (32%)، ماء، معادن الحليب، بروتينات الحليب، بادئات لبنية، ملح." }, allergens: ["milk"], origin: { en: "France", ar: "فرنسا" }, source: { barcode: "3073781131963" },
  },
  lipton: {
    about: { en: "Black tea in 120 bags. The everyday box for the whole house.", ar: "شاي أسود في 120 كيسًا. علبة الاستخدام اليومي لكل البيت." },
    storage: "dry", ingredients: { en: "Black tea from Kenya.", ar: "شاي أسود من كينيا." }, source: { barcode: "6221048702747" },
  },
  bread: {
    about: { en: "Sliced brown loaf for toast and sandwiches.", ar: "خبز أسمر مقطّع للتوست والساندويتشات." },
    storage: "dry", nutrition: per100(252, 3.5, 0.7, 42.7, 4.3, 12.4, 1.14), allergens: ["gluten"], source: { usda: 172688 },
  },
  eggs: {
    about: { en: "Six free range eggs, for breakfast and baking.", ar: "ست بيضات من دجاج حر، للفطور والخبز." },
    storage: "fridge", nutrition: per100(143, 9.5, 3.1, 0.7, 0.4, 12.6, 0.36), allergens: ["eggs"], source: { usda: 171287 },
  },
  pepsi: {
    about: { en: "Pepsi in a single can. Best served cold.", ar: "بيبسي في علبة واحدة. يُقدّم باردًا." },
    storage: "cool", isDrink: true, nutrition: per100(18, 0, 0, 4.5, 4.5, 0, 0), source: { barcode: "4062139017416" },
  },
  puck: {
    about: { en: "Spreadable cream cheese with black olives, in a tub that closes again.", ar: "جبنة كريمية قابلة للدهن بالزيتون الأسود، في علبة يمكن إعادة إغلاقها." },
    storage: "chilled", nutrition: per100(239, 23, 14, 3, 3, 4, 1.14), allergens: ["milk"], source: { barcode: "5711953139802" },
  },
  strawberry: {
    about: { en: "Fresh strawberries for snacks, yoghurt and desserts. Wash just before eating.", ar: "فراولة طازجة للوجبات الخفيفة والزبادي والحلويات. اغسلها قبل الأكل مباشرة." },
    storage: "fridge", nutrition: per100(32, 0.3, 0, 7.7, 4.9, 0.7, 0), source: { usda: 167762 },
  },
  kelloggs: {
    about: { en: "Whole grain wheat and rice flakes with chocolatey pieces. Serve with cold milk.", ar: "رقائق القمح الكامل والأرز مع قطع بطعم الشوكولاتة. تُقدّم مع الحليب البارد." },
    storage: "dry", nutrition: per100(405, 7.1, 6, 81, 31, 7.1, 1.49), ingredients: { en: "Whole grain wheat, rice, sugar, chocolatey chunks (sugar, palm kernel oil, cocoa, soy lecithin, vanilla extract), wheat bran, and 2% or less of salt, brown sugar syrup, malt flavour, natural flavours, BHT, vitamins and minerals.", ar: "قمح كامل، أرز، سكر، قطع بطعم الشوكولاتة (سكر، زيت نواة النخيل، كاكاو، ليسيثين الصويا، خلاصة الفانيليا)، نخالة القمح، و2% أو أقل من: ملح، شراب السكر البني، نكهة الشعير، منكهات طبيعية، BHT، فيتامينات ومعادن." }, allergens: ["gluten", "soy"], source: { barcode: "0038000143632" },
  },
  indomie: {
    about: { en: "Fried noodles with seasoning sachets. Boil, drain and mix.", ar: "نودلز مقلية مع أكياس التوابل. اسلقها ثم صفّها واخلطها." },
    storage: "dry", nutrition: per100(458.8, 21.2, null, 58.8, 5.9, 9.4, 2.68), ingredients: { en: "Wheat flour (62%), palm oil (20%), sugar, chilli, shallot, garlic, spices, sesame oil, onion, additives.", ar: "دقيق القمح (62%)، زيت النخيل (20%)، سكر، فلفل حار، كراث، ثوم، بهارات، زيت السمسم، بصل، مواد مضافة." }, allergens: ["gluten", "sesame"], source: { barcode: "8994963003876" },
  },
  "doritos-nacho": {
    about: { en: "Crunchy corn chips with nacho cheese flavour, in a single bag.", ar: "رقائق ذرة مقرمشة بنكهة جبنة الناتشو، في كيس فردي." },
    storage: "dry", nutrition: per100(529, 28.2, 3.5, 60, null, 7.1, 1.5), source: { barcode: "30061320" },
  },
  kitkat: {
    about: { en: "Crisp wafer fingers covered in milk chocolate. Made to share.", ar: "أصابع ويفر مقرمشة مغطاة بشوكولاتة الحليب. مناسبة للمشاركة." },
    storage: "cool", nutrition: per100(518, 25.7, 23, 63.8, 48.7, 8, null), ingredients: { en: "Sugar, milk solids, wheat flour, vegetable fats (contains sesame oil), cocoa solids (4.5%), emulsifier (soya lecithin), iodised salt.", ar: "سكر، مواد حليب صلبة، دقيق القمح، دهون نباتية (تحتوي على زيت السمسم)، مواد كاكاو صلبة (4.5%)، مستحلب (ليسيثين الصويا)، ملح مدعم باليود." }, allergens: ["gluten", "milk", "soy", "sesame"], source: { barcode: "8901058868036" },
  },
  orange: {
    about: { en: "Juicy oranges for eating or fresh juice.", ar: "برتقال غني بالعصير، للأكل أو العصير الطازج." },
    storage: "fruitBowl", nutrition: per100(47, 0.1, 0, 11.8, 9.4, 0.9, 0), source: { usda: 169097 },
  },
  "kdd-milk": {
    about: { en: "Full cream milk without lactose, in a small carton for one.", ar: "حليب كامل الدسم خالي من اللاكتوز، في عبوة صغيرة لشخص واحد." },
    storage: "cool", isDrink: true, allergens: ["milk"], source: { barcode: "6271002107927" },
  },
  lurpak: {
    about: { en: "Butter blended with rapeseed oil, so it spreads straight from the fridge.", ar: "زبدة ممزوجة بزيت بذور اللفت، لتُدهن مباشرة من الثلاجة." },
    storage: "chilled", nutrition: per100(707, 78, 40, 0.7, 0.7, 0.6, 1.1), ingredients: { en: "Milk, lactic culture, rapeseed oil, salt.", ar: "حليب، بادئ لبني، زيت بذور اللفت، ملح." }, allergens: ["milk"], origin: { en: "Denmark", ar: "الدنمارك" }, source: { barcode: "5740900403635" },
  },
  "red-bull": {
    about: { en: "Energy drink with caffeine and taurine. Not for children or anyone sensitive to caffeine.", ar: "مشروب طاقة يحتوي على الكافيين والتورين. غير مناسب للأطفال أو لمن لديهم حساسية من الكافيين." },
    storage: "cool", isDrink: true, nutrition: per100(46, 0, null, 11, 11, 0, 0.1), ingredients: { en: "Water, sucrose, glucose, citric acid, carbon dioxide, taurine (0.4%), acidity regulators, caffeine (0.03%), vitamins, flavourings, colours.", ar: "ماء، سكروز، جلوكوز، حمض الستريك، ثاني أكسيد الكربون، تورين (0.4%)، منظمات الحموضة، كافيين (0.03%)، فيتامينات، منكهات، ألوان." }, origin: { en: "Austria", ar: "النمسا" }, source: { barcode: "90433917" },
  },
  sprite: {
    about: { en: "Lemon and lime soft drink in a 1.5 litre bottle for sharing.", ar: "مشروب غازي بالليمون في زجاجة 1.5 لتر للمشاركة." },
    storage: "cool", isDrink: true, nutrition: per100(13, 0, 0, 3.1, 3.1, 0, 0.01), ingredients: { en: "Water, sugar or fructose-glucose syrup, carbon dioxide, citric acid, sodium citrate, sweeteners (acesulfame K, aspartame), sodium benzoate, natural lemon flavourings. Contains a source of phenylalanine.", ar: "ماء، سكر أو شراب الفركتوز والجلوكوز، ثاني أكسيد الكربون، حمض الستريك، سترات الصوديوم، محليات (أسيسلفام ك، أسبارتام)، بنزوات الصوديوم، منكهات ليمون طبيعية. يحتوي على مصدر للفينيل ألانين." }, source: { barcode: "5449000012203" },
  },
  evian: {
    about: { en: "Natural mineral water in a bottle with a sports cap.", ar: "مياه معدنية طبيعية في زجاجة بغطاء رياضي." },
    storage: "cool", isDrink: true, nutrition: per100(0, 0, 0, 0, 0, 0, 0), ingredients: { en: "Water.", ar: "ماء." }, source: { barcode: "3068320014067" },
  },
  "kiri-jar": {
    about: { en: "Creamy cheese spread in a glass jar, for breakfast and baking.", ar: "جبنة كريمية قابلة للدهن في عبوة زجاجية، للفطور والخبز." },
    storage: "chilled", nutrition: per100(275, 26, 18, 4, 2, 5, 0.98), ingredients: { en: "Cheese (cow’s milk, cream, lactic cultures, preservative E202, microbial rennet), water, cream (9%), stabilisers (E1422, E341, E452, E339), salt, acidity regulator (E330).", ar: "جبنة (حليب بقر، كريمة، بادئات لبنية، مادة حافظة E202، منفحة ميكروبية)، ماء، كريمة (9%)، مثبتات (E1422, E341, E452, E339)، ملح، منظم الحموضة (E330)." }, allergens: ["milk"], source: { barcode: "3073780976466" },
  },
  lavache: {
    about: { en: "Twelve soft cheese triangles in a round box.", ar: "اثنتا عشرة قطعة مثلثة من الجبنة الطرية في علبة دائرية." },
    storage: "chilled", nutrition: per100(218, 17.5, 11.5, 4.5, 4.5, 10.5, 1.7), ingredients: { en: "Rehydrated skimmed milk, cheeses, butter, milk minerals.", ar: "حليب خالي الدسم معاد تكوينه، أجبان، زبدة، معادن الحليب." }, allergens: ["milk"], source: { barcode: "3073781149838" },
  },
  tilda: {
    about: { en: "Seasoned basmati rice, already steamed. Heat and serve.", ar: "أرز بسمتي متبّل ومطهو على البخار. سخّنه وقدّمه." },
    storage: "dry", nutrition: per100(158, 3.3, 0.3, 23.5, 0.8, 2.2, 0.43), source: { barcode: "5011157994604" },
  },
  avocado: {
    about: { en: "Two avocados for toast, salads and guacamole. Ready when they feel slightly soft.", ar: "حبتا أفوكادو للتوست والسلطات والغواكامولي. تكون جاهزة عندما تصبح طرية قليلًا." },
    storage: "fruitBowl", nutrition: per100(160, 14.7, 2.1, 8.5, 0.7, 2, 0.02), source: { usda: 171705 },
  },
  heinz: {
    about: { en: "Tomato ketchup in a squeezy bottle that stands on its cap.", ar: "كاتشب الطماطم في عبوة قابلة للضغط تقف على غطائها." },
    storage: "dry", nutrition: per100(102, 0.1, 0.1, 23.2, 22.8, 1.2, null), ingredients: { en: "Tomato puree, vinegar, sugar, salt, mustard, egg, milk.", ar: "معجون الطماطم، خل، سكر، ملح، خردل، بيض، حليب." }, allergens: ["eggs", "milk", "mustard"], origin: { en: "Turkey", ar: "تركيا" }, source: { barcode: "8696362805364" },
  },
  president: {
    about: { en: "Unsalted butter for baking, cooking and bread.", ar: "زبدة غير مملحة للخبز والطبخ ومع الخبز." },
    storage: "chilled", nutrition: per100(714, 78.6, 57.1, 0, 0, 0, 0), ingredients: { en: "Pasteurised cream, cultures.", ar: "كريمة مبسترة، بادئات." }, allergens: ["milk"], source: { barcode: "0077901421425" },
  },
  oreo: {
    about: { en: "Cocoa biscuits with a vanilla cream filling, in a small pack.", ar: "بسكويت الكاكاو بحشوة كريمة الفانيليا، في عبوة صغيرة." },
    storage: "dry", nutrition: per100(528, 19, 5.2, 68, 38, 5.4, 0.74), ingredients: { en: "Enriched wheat flour, sugar, vegetable fat, vegetable oil, cocoa, high fructose corn syrup, iodised salt, baking soda, soy lecithin, artificial flavour.", ar: "دقيق قمح مدعم، سكر، دهن نباتي، زيت نباتي، كاكاو، شراب ذرة عالي الفركتوز، ملح مدعم باليود، صودا الخبز، ليسيثين الصويا، نكهة صناعية." }, allergens: ["gluten", "soy"], source: { barcode: "84100733" },
  },
  apple: {
    about: { en: "Crisp red apples for snacks and lunch boxes.", ar: "تفاح أحمر مقرمش للوجبات الخفيفة ووجبات المدرسة." },
    storage: "fridge", nutrition: per100(48, 0.1, 0, 12.8, 10.1, 0.3, 0), source: { usda: 171689 },
  },
  "7up": {
    about: { en: "Lemon and lime soft drink in a single can.", ar: "مشروب غازي بالليمون في علبة واحدة." },
    storage: "cool", isDrink: true, nutrition: per100(19, 0, 0, 4.6, 4.6, 0, 0.03), ingredients: { en: "Carbonated water, sugar, citric acid, malic acid, natural lemon and lime flavours, sodium citrate, sweetener (steviol glycosides).", ar: "ماء غازي، سكر، حمض الستريك، حمض الماليك، نكهات طبيعية من الليمون واللايم، سترات الصوديوم، محلٍّ (جليكوسيدات الستيفيول)." }, source: { barcode: "3168930159773" },
  },
  twinings: {
    about: { en: "Green tea with lemon peel, in 25 bags.", ar: "شاي أخضر مع قشر الليمون، في 25 كيسًا." },
    storage: "dry", ingredients: { en: "Green tea, natural lemon and other flavourings (12%), lemon peel (1%), lemon pieces (1%).", ar: "شاي أخضر، نكهة ليمون طبيعية ونكهات أخرى (12%)، قشر ليمون (1%)، قطع ليمون (1%)." }, source: { barcode: "0070177173302" },
  },
  "barilla-pasta": {
    about: { en: "Gluten free tagliatelle made from corn and rice flour.", ar: "تالياتيلي خالية من الغلوتين من دقيق الذرة والأرز." },
    storage: "dry", nutrition: per100(363, 1.5, 0.7, 79.6, 0.6, 6.9, 0), ingredients: { en: "White corn flour (60%), yellow corn flour (29.5%), brown rice flour (10%), water, emulsifier (mono- and diglycerides of fatty acids).", ar: "دقيق ذرة بيضاء (60%)، دقيق ذرة صفراء (29.5%)، دقيق أرز بني (10%)، ماء، مستحلب (أحاديات وثنائيات جليسريد الأحماض الدهنية)." }, source: { barcode: "8076809571586" },
  },
  carrot: {
    about: { en: "Crunchy carrots for snacks, salads and cooking.", ar: "جزر مقرمش للوجبات الخفيفة والسلطات والطبخ." },
    storage: "fridge", nutrition: per100(41, 0.2, 0, 9.6, 4.7, 0.9, 0.17), source: { usda: 170393 },
  },
  quaker: {
    about: { en: "Whole oat flakes for porridge, overnight oats and baking.", ar: "رقائق شوفان كاملة للعصيدة والشوفان البارد والخبز." },
    storage: "dry", nutrition: per100(395, 8, 1.5, 60, 1.1, 11, 0.01), ingredients: { en: "100% oats.", ar: "شوفان 100%." }, allergens: ["oats"], source: { barcode: "3168930009078" },
  },
  galaxy: {
    about: { en: "Smooth milk chocolate bar.", ar: "لوح شوكولاتة ناعمة بالحليب." },
    storage: "cool", nutrition: per100(539, 32.3, 20.1, 55.2, 54.7, 6.8, 0.19), ingredients: { en: "Sugar, milk solids, cocoa butter, cocoa solids, vegetable fats (sal, palm), humectant (422), emulsifiers (322, 476). May contain barley, wheat and tree nuts.", ar: "سكر، مواد حليب صلبة، زبدة الكاكاو، مواد كاكاو صلبة، دهون نباتية (سال، نخيل)، مادة مرطبة (422)، مستحلبات (322، 476). قد يحتوي على الشعير والقمح والمكسرات." }, allergens: ["milk", "soy"], source: { barcode: "8902433003707" },
  },
  volvic: {
    about: { en: "Natural mineral water in a small bottle that suits children’s bags.", ar: "مياه معدنية طبيعية في زجاجة صغيرة تناسب حقائب الأطفال." },
    storage: "cool", isDrink: true, source: { barcode: "42279877" },
  },
  "barilla-sauce": {
    about: { en: "Tomato sauce with basil. Heat it and stir through pasta.", ar: "صلصة طماطم بالريحان. سخّنها واخلطها مع المعكرونة." },
    storage: "dry", nutrition: per100(64, 2.6, 0.3, 7.6, 5.9, 1.6, 0.9), ingredients: { en: "Tomato pulp (71%), tomato concentrate (13.5%), onions, sunflower oil, basil (2%), sugar, salt, natural flavouring.", ar: "لب الطماطم (71%)، مركز الطماطم (13.5%)، بصل، زيت دوار الشمس، ريحان (2%)، سكر، ملح، نكهة طبيعية." }, source: { barcode: "8076809513722" },
  },
  "almarai-cream": {
    about: { en: "Full fat whipping cream for cakes, desserts and sauces.", ar: "كريمة خفق كاملة الدسم للكيك والحلويات والصلصات." },
    storage: "chilled", allergens: ["milk"], source: { barcode: "6281007031226" },
  },
  lemon: {
    about: { en: "Juicy lemons for salads, drinks and cooking.", ar: "ليمون غني بالعصير للسلطات والمشروبات والطبخ." },
    storage: "fridge", nutrition: per100(29, 0.3, 0, 9.3, 2.5, 1.1, 0.01), source: { usda: 167746 },
  },
  "coke-can": {
    about: { en: "The original taste in a single can. Best served cold.", ar: "الطعم الأصلي في علبة واحدة. يُقدّم باردًا." },
    storage: "cool", isDrink: true, nutrition: per100(42, 0, 0, 10.6, 10.6, 0, 0), ingredients: { en: "Carbonated water, sugar, colour (E150d), phosphoric acid, natural flavourings, caffeine flavouring.", ar: "ماء غازي، سكر، لون (E150d)، حمض الفوسفوريك، منكهات طبيعية، نكهة الكافيين." }, source: { barcode: "5449000214911" },
  },
  tabasco: {
    about: { en: "Hot red pepper sauce. A few drops are enough.", ar: "صلصة الفلفل الأحمر الحار. تكفي بضع قطرات." },
    storage: "dry", nutrition: per100(45, 0.7, 0.2, 1.6, 0, 1, 1.7), ingredients: { en: "Spirit vinegar, red chillies (19%), salt.", ar: "خل، فلفل أحمر حار (19%)، ملح." }, source: { barcode: "0011210002173" },
  },
};

export type Level = "low" | "medium" | "high";
export type LevelledNutrient = "fat" | "saturates" | "sugars" | "salt";
export const LEVELLED_NUTRIENTS: LevelledNutrient[] = ["fat", "saturates", "sugars", "salt"];

/** UK front-of-pack traffic light limits in grams: up to `low` is low, above `high` is high. */
const FOOD_LIMITS = { fat: { low: 3, high: 17.5 }, saturates: { low: 1.5, high: 5 }, sugars: { low: 5, high: 22.5 }, salt: { low: 0.3, high: 1.5 } };
const DRINK_LIMITS = { fat: { low: 1.5, high: 8.75 }, saturates: { low: 0.75, high: 2.5 }, sugars: { low: 2.5, high: 11.25 }, salt: { low: 0.3, high: 0.75 } };

export function getLevel(nutrient: LevelledNutrient, grams: number, isDrink = false): Level {
  const { low, high } = (isDrink ? DRINK_LIMITS : FOOD_LIMITS)[nutrient];
  if (grams <= low) return "low";
  return grams > high ? "high" : "medium";
}
