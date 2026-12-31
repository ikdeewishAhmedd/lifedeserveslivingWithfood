/* ===== YOUR INFO: change the text between the quotes ===== */
const SITE = {
 name: "Life Deserves Flavor",
  cover: "kitchen.jpg",
  welcome: "Dishes I love to cook, plate, and share.",
  me: "me.jpg",
  story: "Hi, I’m Ahmed! I was born in 2005 and grew up in Libya. I started cooking young—around 7 to 9 years old—because my older siblings were studying abroad and my mom was working, so I stepped in to cook for my twin brother. Two years ago I moved to Spain, where I finally got to cook more than ever and completely fell in love with the craft. I love how a single spice or fresh herb can transform an entire dish. I’m always eager to learn more, get real kitchen experience, and someday travel the world to taste different cuisines and cultures. Most of all, I love hosting and cooking for people. If you’re in Granada, Spain and want me to cook for you, just let me know!",
  work: "I’m open to private dinners, events, and collaborations in Granada. Send me a message.",

  emailUser: "ahr67677",
  emailDomain: "gmail.com",
  instagram: "lifedeservesliving"
};

/* ===== RECIPES =====
This array holds all your recipe objects.
To add one: copy a block from { to }, paste it at the end (separated by a comma), and edit it.
Put the photo in the "images" folder. One ingredient or step per line.
type must be: "Breakfast", "Lunch & dinner" or "Dessert" */
const RECIPES = [
  {
    name: "Steak with chimichurri and mustard",
    type: "Lunch & dinner",
    photo: "steak-mustard.jpg",
    allergens: "mustard (check labels for others)",
    ingredients: `
2 halal sirloin steaks
Salt, pepper, oil
1 bunch parsley
1 garlic clove
4 tbsp olive oil
1 tbsp lemon juice
Alcohol-free mustard and chives
`,
    steps: `
Blend or finely chop parsley, garlic, oil, lemon juice and salt.
Sear seasoned steaks in a very hot pan, 3–4 min a side.
Rest 5 min, slice, spoon over sauce and serve with mustard.
`
  },
  {
    name: "Sea bass with mushroom foam",
    type: "Lunch & dinner",
    photo: "sea-bass.jpg",
    allergens: "fish, dairy",
    ingredients: `
2 sea bass fillets, skin on
200 g mushrooms
200 ml milk
100 ml cream
30 g butter
Salt and oil
`,
    steps: `
Cook most of the mushrooms in butter, add milk and cream, simmer 10 min, blend and strain.
Crisp the fish skin side down 4 min, flip for 1 min.
Froth the warm sauce with a hand blender and spoon around fish and mushrooms.
`
  },
  {
    name: "Tortelloni in parmesan cream",
    type: "Lunch & dinner",
    photo: "tortelloni.jpg",
    allergens: "gluten, egg, dairy",
    ingredients: `
200 g flour and 2 eggs (pasta)
200 g ricotta
100 g cooked spinach
80 g parmesan
150 ml cream
Basil and radish
`,
    steps: `
Knead flour and eggs, rest 30 min, roll thin and cut squares.
Fill with ricotta, spinach and half the parmesan, then fold.
Warm cream with remaining parmesan. Boil pasta 3–4 min, serve on the sauce.
`
  },
  {
    name: "Green tagliatelle with burrata",
    type: "Lunch & dinner",
    photo: "green-tagliatelle.jpg",
    allergens: "gluten, dairy, nuts",
    ingredients: `
200 g spinach tagliatelle
3 tbsp pesto
150 ml cream
1 burrata
Cheese shavings and chives
`,
    steps: `
Boil the pasta and keep some water.
Warm cream and pesto gently, toss in the pasta.
Top with burrata, cheese and chives.
`
  },
  {
    name: "Pesto cream rigatoni",
    type: "Lunch & dinner",
    photo: "pesto-rigatoni.jpg",
    allergens: "gluten, dairy, nuts",
    ingredients: `
200 g rigatoni
3 tbsp pesto
150 ml cream
30 g parmesan
Chives
`,
    steps: `
Boil the pasta.
Warm cream and pesto.
Toss together and finish with parmesan and chives.
`
  },
  {
    name: "Clam ravioli",
    type: "Lunch & dinner",
    photo: "clam-ravioli.jpg",
    allergens: "gluten, egg, dairy, shellfish",
    ingredients: `
12 fresh ravioli
500 g clams
100 ml water with a squeeze of lemon
150 ml cream
1 garlic clove
Thyme
`,
    steps: `
Rinse clams. Discard broken ones and open ones that don't close when tapped.
Steam with garlic and the lemon water until open; discard any still closed.
Add cream to the strained juices, boil ravioli, and plate with clams and thyme.
`
  },
  {
    name: "Seared scallops with herb oil",
    type: "Lunch & dinner",
    photo: "scallops.jpg",
    allergens: "shellfish (molluscs), dairy",
    ingredients: `
8 scallops
100 ml cream
1 shallot
Parsley and olive oil
Butter, salt, microgreens
`,
    steps: `
Blend parsley with oil and strain.
Soften shallot, add cream and reduce a little.
Pat scallops dry, sear 1–2 min a side with butter until opaque, and serve on the cream with oil and greens.
`
  },
  {
    name: "Stuffed roasted eggplant",
    type: "Lunch & dinner",
    photo: "eggplant.jpg",
    allergens: "dairy",
    ingredients: `
1 eggplant
1 onion
3 garlic cloves
Parsley and dill
150 g yogurt
Olive oil and salt
`,
    steps: `
Halve, score, oil and roast at 200°C for 40 min.
Cook onion until golden and fry sliced garlic until crisp.
Fill with onion, garlic and herbs. Serve with seasoned yogurt.
`
  },
  {
    name: "Spicy cold kimchi noodles",
    type: "Lunch & dinner",
    photo: "kimchi-noodles.jpg",
    allergens: "gluten, sesame, soy (kimchi may contain fish or shellfish)",
    ingredients: `
200 g wheat noodles
150 g kimchi and 4 tbsp juice
500 ml cold halal stock
1 tbsp alcohol-free gochujang
1 tbsp rice vinegar
1 tsp sugar
Cucumber and sesame seeds
`,
    steps: `
Mix stock, kimchi juice, gochujang, vinegar and sugar, then chill.
Boil noodles and rinse in cold water.
Pour over the broth and top with kimchi, cucumber and sesame.
`
  },
  {
    name: "Creamy pumpkin soup",
    type: "Lunch & dinner",
    photo: "pumpkin-soup.jpg",
    allergens: "dairy",
    ingredients: `
600 g pumpkin
2 carrots
1 onion
700 ml halal or vegetable stock
50 ml cream
Basil
`,
    steps: `
Soften the onion, add pumpkin, carrot and stock.
Simmer 25 min and blend.
Swirl with cream and add basil.
`
  },
  {
    name: "Ribeye with crispy layered potatoes",
    type: "Lunch & dinner",
    photo: "ribeye-potatoes.jpg",
    allergens: "dairy (check stock and mayo labels)",
    ingredients: `
1 halal ribeye
800 g potatoes
60 g melted butter
40 g herb butter
100 ml halal beef stock
1 tsp tomato paste
Thyme and mayo
`,
    steps: `
Slice potatoes very thin, layer with butter and salt, bake at 160°C for 1.5 hours.
Chill under a weight overnight, cut and fry until crisp.
Sear the steak, rest and slice. Reduce stock with paste in the pan. Top with herb butter.
`
  },
  {
    name: "Ribeye with chimichurri",
    type: "Lunch & dinner",
    photo: "steak-chimichurri.jpg",
    allergens: "none expected (check labels)",
    ingredients: `
1 halal ribeye
Parsley and oregano
1 garlic clove
5 tbsp olive oil
1 tbsp lemon juice
Salt and chilli
`,
    steps: `
Chop the herbs and garlic, mix with oil, lemon juice, salt and chilli.
Sear the steak in a hot pan, 3–4 min a side.
Rest, slice and spoon over the sauce.
`
  },
  {
    name: "Raspberry jam brioche",
    type: "Breakfast",
    photo: "brioche.jpg",
    allergens: "gluten, egg, dairy",
    ingredients: `
250 g strong flour
2 eggs
40 ml milk
100 g butter
30 g sugar
7 g dry yeast
4 g salt
Raspberry jam and extra butter
`,
    steps: `
Knead everything except butter, then knead the butter in until smooth.
Rise 2 hours, shape 3 balls per mould, rise 1 hour.
Brush with egg, bake at 180°C for 18–20 min. Serve with jam mashed into butter.
`
  },
  {
    name: "Brioche French toast with banana",
    type: "Breakfast",
    photo: "french-toast.jpg",
    allergens: "gluten, egg, dairy",
    ingredients: `
2 thick brioche slices
2 eggs
100 ml milk
1 banana
1 peach
Sugar, butter, berries, custard
`,
    steps: `
Soak brioche in egg and milk.
Fry in butter until golden.
Sprinkle banana and peach with sugar and caramelise. Plate with custard and berries.
`
  },
  {
    name: "Lemon crème brûlée",
    type: "Dessert",
    photo: "creme-brulee.jpg",
    allergens: "egg, dairy",
    ingredients: `
300 ml cream
4 egg yolks
50 g sugar, plus extra for topping
Zest of 1 lemon
`,
    steps: `
Warm cream with zest, then whisk slowly into yolks and sugar.
Bake in ramekins in a water bath at 150°C for about 30 min until just wobbly.
Chill 4 hours, sprinkle sugar and torch.
`
  },
  {
    name: "Berry sponge squares",
    type: "Dessert",
    photo: "berry-cake.jpg",
    allergens: "gluten, egg, dairy",
    ingredients: `
3 eggs
100 g sugar
100 g flour
50 g melted butter
200 g custard
Raspberries and blackberries
`,
    steps: `
Whisk eggs and sugar until pale and thick.
Fold in flour and butter, bake in a lined tin at 170°C for 25 min.
Cool, cut and top with custard and berries.
`
  },
  {
    name: "Cheesecake with berries",
    type: "Dessert",
    photo: "cheesecake.jpg",
    allergens: "egg, dairy",
    ingredients: `
400 g cream cheese
100 g sugar
2 eggs
150 ml cream
Berries and custard
`,
    steps: `
Mix cheese and sugar, then eggs and cream.
Bake in a lined tin at 160°C for 35–40 min.
Chill overnight and serve with berries and custard.
`
  },
  {
    name: "Caramel peach puff tart",
    type: "Dessert",
    photo: "peach-tatin.jpg",
    allergens: "gluten, dairy (white chocolate may contain soy)",
    ingredients: `
1 sheet puff pastry
3 peaches
60 g sugar
20 g butter
Blueberries and white chocolate
`,
    steps: `
Cook sugar to amber, add butter and pour into moulds.
Add peach slices, cover with pastry and bake at 200°C for 25 min.
Flip carefully while warm and decorate.
`
  },
  {
    name: "Peach tartlets",
    type: "Dessert",
    photo: "peach-tart.jpg",
    allergens: "gluten, egg, dairy",
    ingredients: `
Sweet tart shells (check they contain egg and butter)
150 g pastry cream
2 peaches
1 tbsp apricot jam
`,
    steps: `
Fill baked shells with pastry cream.
Fan the peach slices on top.
Brush with warm jam.
`
  },
  {
    name: "Fig and blackberry tart",
    type: "Dessert",
    photo: "fig-tart.jpg",
    allergens: "gluten, egg, dairy",
    ingredients: `
Sweet tart shells
150 g pastry cream
3 figs
150 g blackberries
2 tbsp sugar
`,
    steps: `
Cook half the blackberries with sugar into a sauce.
Fill shells with pastry cream.
Top with figs, berries and sauce.
`
  },
  {
    name: "Creamy mushroom tagliatelle",
    type: "Lunch & dinner",
    photo: "mushroom-tagliatelle.jpg",
    allergens: "gluten, egg, dairy",
    ingredients: `
200 g egg tagliatelle
250 g mushrooms
1 shallot
1 garlic clove
150 ml cream
30 g butter
Parmesan and basil
`,
    steps: `
Brown the mushrooms in butter, then soften shallot and garlic.
Add cream and simmer 3 min.
Boil the pasta, toss in the sauce with a little pasta water.
Top with parmesan and basil.
`
  },
  {
    name: "Steak with berry sauce and crispy potato",
    type: "Lunch & dinner",
    photo: "steak-fries.jpg",
    allergens: "dairy (check stock label)",
    ingredients: `
2 halal steaks
2 potatoes
Oil for frying
1 shallot
150 ml unsweetened pomegranate juice
150 ml halal beef stock (check label)
20 g butter
Rosemary
`,
    steps: `
Cut potatoes into thin sticks, rinse, dry well and fry until crisp.
Sear the steaks 3–4 min a side and rest.
Soften shallot in the pan, add pomegranate juice and stock, reduce by half and whisk in butter.
Plate and pile the potato on top.
`
  },
  {
    name: "Caramel baked pears",
    type: "Dessert",
    photo: "caramel-pears.jpg",
    allergens: "gluten, egg, dairy",
    ingredients: `
2 pears
60 g sugar
50 ml cream
20 g butter
Cinnamon
Shortbread crumbs
Vanilla ice cream
Sugar tuile
`,
    steps: `
Halve and core the pears, dust with cinnamon and bake at 180°C for 25 min.
Cook sugar to amber, carefully add butter and cream.
Serve with caramel, crumbs, ice cream and tuile.
`
  },
  {
    name: "Figs with raspberry sauce",
    type: "Dessert",
    photo: "raspberry-figs.jpg",
    allergens: "dairy (skip the yogurt for dairy free)",
    ingredients: `
4 figs
200 g raspberries
2 tbsp sugar
Lemon juice
3 tbsp yogurt
Basil
`,
    steps: `
Simmer half the raspberries with sugar and lemon for 5 min, then cool.
Spoon yogurt and sauce into a bowl.
Arrange sliced figs, raspberries and basil.
`
  },
  {
    name: "Steak with beetroot and potato purée",
    type: "Lunch & dinner",
    photo: "steak-beetroot.jpg",
    allergens: "dairy",
    ingredients: `
2 halal steaks
500 g potatoes
50 g butter
100 ml milk
1 beetroot
Radishes and thyme
1 garlic clove
`,
    steps: `
Roast beetroot at 200°C for 1 hour, peel and cut.
Mash most of the potatoes with butter and warm milk. Slice and fry the rest.
Sear the steaks with garlic and thyme, rest and slice.
Plate and spoon the pan butter over.
`
  },
  {
    name: "Anchovy, caper and olive pizza",
    type: "Lunch & dinner",
    photo: "pizza.jpg",
    allergens: "gluten, dairy, fish",
    ingredients: `
500 g 00 flour
325 ml water
12 g salt
2 g dry yeast
200 g crushed tomatoes
200 g mozzarella
8 anchovy fillets
Capers, black olives, basil, olive oil
`,
    steps: `
Mix flour, water, yeast and salt, then knead 10 min.
Rest 2 hours, divide in 2 balls and rest 4–6 hours more.
Stretch by hand, leaving a thick rim.
Add tomato, mozzarella, anchovies, capers and olives.
Bake on a preheated stone or tray at the hottest setting for 7–10 min. Finish with basil and oil.
`
  },
  {
    name: "Apple tarte tatin",
    type: "Dessert",
    photo: "tarte-tatin.jpg",
    allergens: "gluten, dairy (check pastry label)",
    ingredients: `
1 sheet puff pastry
6 apples
120 g sugar
50 g butter
Cinnamon
Vanilla ice cream
`,
    steps: `
Peel and quarter the apples.
Make an amber caramel in an ovenproof pan and stir in the butter.
Pack in the apples and cook gently 15 min.
Cover with pastry, tuck in the edges and bake at 200°C for 30 min.
Cool 10 min, flip carefully and serve with ice cream.
`
  },
  {
    name: "Tiramisu",
    type: "Dessert",
    photo: "tiramisu.jpg",
    allergens: "gluten, egg, dairy",
    ingredients: `
250 g mascarpone
3 pasteurised eggs
70 g sugar
200 g ladyfingers
250 ml cooled strong coffee
Cocoa powder
`,
    steps: `
Whisk yolks with sugar until pale, then fold in mascarpone.
Whisk the whites to soft peaks and fold in.
Dip ladyfingers briefly in coffee and layer with the cream twice.
Chill at least 6 hours and dust with cocoa.
`
  }
];
