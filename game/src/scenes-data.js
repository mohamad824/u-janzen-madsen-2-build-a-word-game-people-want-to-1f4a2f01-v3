/* Chromaword scene data: 5 chapters, 20 scenes, 120 paintable regions.
   Region tuple: [word, category, detailed clue, painted feedback, shape, x, y, scale, color] */
(function () {
  var C = (window.Chroma = window.Chroma || {});

  C.CHAPTERS = [
    { name: "Harbor", mood: "Dawn", sky: ["#f7c98b", "#f3e3c3"], hill: "#cbb79a", ground: "#a8b8a4", accent: "#e4572e", accent2: "#227c9d", bg: "harbor" },
    { name: "Forest", mood: "Noon", sky: ["#a8d8ea", "#e6f4d7"], hill: "#9db98a", ground: "#7fae6d", accent: "#e8a13a", accent2: "#3d7a44", bg: "forest" },
    { name: "Market", mood: "Midday", sky: ["#ffd9a0", "#fff1d6"], hill: "#d9b48a", ground: "#c9a06c", accent: "#c73e54", accent2: "#2e7d6b", bg: "market" },
    { name: "Observatory", mood: "Night", sky: ["#2b3a67", "#5d6fa8"], hill: "#46507a", ground: "#3a4166", accent: "#f2c14e", accent2: "#8fd0ff", bg: "observatory" },
    { name: "Festival", mood: "Dusk", sky: ["#7b5ea7", "#e88ca0"], hill: "#8a6a9e", ground: "#6d5585", accent: "#ffb347", accent2: "#ff6b9d", bg: "festival" }
  ];

  function R(t) {
    return { word: t[0], cat: t[1], clue: t[2], feedback: t[3], shape: t[4], x: t[5], y: t[6], s: t[7], color: t[8] };
  }
  function S(title, chapter, regions) {
    return { title: title, chapter: chapter, regions: regions.map(R) };
  }

  C.SCENES = [
    S("First Light Dock", 0, [
      ["SAIL", "On the water", "Canvas that catches the wind to move a boat.", "The sail fills with dawn gold and the boat leans into the breeze.", "boat", 120, 250, 1.1, "#e4572e"],
      ["LANTERN", "A light", "A caged flame carried or hung to light the dark.", "The lantern flares amber and lights the wet dock planks.", "lantern", 255, 120, 1.0, "#f2a541"],
      ["NET", "Fishing gear", "Knotted mesh used to catch fish.", "The net turns sea-green and drips with silver fish.", "net", 380, 300, 1.0, "#227c9d"],
      ["TIDE", "The sea", "The sea rising and falling twice a day.", "The tide rolls in turquoise and lifts every hull.", "wave", 520, 330, 1.1, "#17a2b8"],
      ["EEL", "A sea creature", "A long, slippery, snake-like fish.", "The eel flashes emerald and slips through the bright water.", "fish", 500, 200, 1.0, "#2e9e6b"],
      ["LIGHT", "A beam", "What a beacon throws across the water at night.", "The beacon light sweeps gold across the harbor mouth.", "beacon", 90, 110, 1.0, "#f7d154"]
    ]),
    S("Noon at the Quay", 0, [
      ["BOAT", "On the water", "A small vessel for crossing the harbor.", "The boat paints itself coral and bobs at its mooring.", "boat", 150, 280, 1.1, "#e4572e"],
      ["TIDE", "The sea", "The daily rise and fall of the sea.", "The tide turns bright teal and rocks the quay steps.", "wave", 330, 340, 1.1, "#17a2b8"],
      ["EEL", "A sea creature", "A ribbon-shaped fish that hides in rocks.", "The eel gleams green between the sunlit stones.", "fish", 470, 230, 1.0, "#2e9e6b"],
      ["LIGHT", "A beam", "Brightness that lets sailors see the shore.", "The light spills warm yellow over the noon water.", "beacon", 560, 110, 1.0, "#f7d154"],
      ["TENT", "A shelter", "A canvas shelter pitched for the night.", "The tent turns striped red and shades the fishers' lunch.", "tent", 240, 150, 1.0, "#c73e54"],
      ["TOWER", "A tall building", "A high structure that watches over the harbor.", "The tower rises brick-red above the busy quay.", "tower", 80, 120, 1.0, "#b5543c"]
    ]),
    S("Crab Cove", 0, [
      ["CRAB", "A sea creature", "A sideways walker with two big claws.", "The crab turns scarlet and waves both claws at the gulls.", "crab", 140, 320, 1.1, "#e23b3b"],
      ["BOAT", "On the water", "A little vessel tied up in the cove.", "The boat glows turquoise against the pale sand.", "boat", 300, 250, 1.1, "#227c9d"],
      ["TIDE", "The sea", "Water that creeps up the beach, then leaves.", "The tide foams white and blue over the cove rocks.", "wave", 470, 340, 1.1, "#17a2b8"],
      ["EEL", "A sea creature", "A slippery fish hiding under the pier.", "The eel shines jade in the shadow of the posts.", "fish", 540, 200, 1.0, "#2e9e6b"],
      ["LAMP", "A light", "A street light that glows at dusk.", "The lamp blooms orange and warms the cove path.", "lamp", 420, 110, 1.0, "#f2a541"],
      ["PIER", "By the water", "A wooden walkway reaching out over the sea.", "The pier turns warm brown and stretches into the light.", "pier", 180, 130, 1.1, "#a9744f"]
    ]),
    S("Storm Glass Bay", 0, [
      ["WAVE", "The sea", "A rolling wall of water pushed by wind.", "The wave rears up deep blue and curls white at the top.", "wave", 140, 320, 1.2, "#227c9d"],
      ["EEL", "A sea creature", "A long fish that swims like a ribbon.", "The eel darts silver-green through the storm light.", "fish", 300, 220, 1.0, "#2e9e6b"],
      ["LANTERN", "A light", "A hanging lamp with a flame inside glass.", "The lantern swings gold and steadies the dark bay.", "lantern", 430, 120, 1.0, "#f2a541"],
      ["NET", "Fishing gear", "Mesh that hauls the catch aboard.", "The net fills with color and a thrashing silver catch.", "net", 540, 300, 1.0, "#17a2b8"],
      ["TENT", "A shelter", "Canvas shelter for the shore crew.", "The tent glows teal and shelters the crew from spray.", "tent", 200, 130, 1.0, "#2e7d6b"],
      ["TOWER", "A tall building", "The watch tower above the bay.", "The tower stands rust-red against the clearing sky.", "tower", 70, 110, 1.0, "#b5543c"]
    ]),
    S("The Tall Pines", 1, [
      ["TREE", "In the forest", "A tall plant with a trunk and leafy top.", "The great tree bursts into green and shades the path.", "tree", 140, 200, 1.3, "#3d7a44"],
      ["ELM", "A tree", "A broad tree with toothed leaves.", "The elm spreads fresh green over the clearing.", "tree", 300, 170, 1.1, "#5da05a"],
      ["MOSS", "On the ground", "A soft green carpet on stones and trunks.", "The moss turns velvet green on every stone.", "moss", 420, 330, 1.1, "#4caf50"],
      ["STONE", "On the ground", "A hard lump of rock.", "The stone warms to granite rose in the noon sun.", "stone", 540, 320, 1.0, "#9b7b6f"],
      ["ELK", "A forest animal", "A great deer with wide antlers.", "The elk steps out chestnut-brown between the pines.", "deer", 230, 310, 1.1, "#a9744f"],
      ["KITE", "In the sky", "A light frame flown on a string.", "The kite soars scarlet above the tall pines.", "kite", 520, 100, 1.0, "#e23b3b"]
    ]),
    S("Fern Hollow", 1, [
      ["FERN", "A plant", "A feathery plant that loves damp shade.", "The fern unfurls bright green fronds in the hollow.", "fern", 130, 320, 1.1, "#2e9e6b"],
      ["NEST", "A bird's home", "Twigs woven into a cup for eggs.", "The nest warms brown and the eggs glow speckled blue.", "nest", 280, 140, 1.0, "#a9744f"],
      ["TREE", "In the forest", "The tall plant birds nest in.", "The tree fills with green and rustling leaves.", "tree", 430, 190, 1.2, "#3d7a44"],
      ["ELM", "A tree", "A shady tree with rough bark.", "The elm leafs out lime-green over the hollow.", "tree", 560, 160, 1.0, "#7bc47f"],
      ["MOSS", "On the ground", "Soft green growth on damp wood.", "The moss carpets the fallen log in emerald.", "moss", 380, 340, 1.1, "#4caf50"],
      ["STONE", "On the ground", "A smooth rock by the stream.", "The stone shines slate-blue beside the water.", "stone", 180, 180, 1.0, "#7d8aa0"]
    ]),
    S("Owlwood Clearing", 1, [
      ["OWL", "A night bird", "A round-eyed hunter that hoots after dark.", "The owl blinks amber and ruffles chestnut feathers.", "owl", 95, 130, 1.1, "#b07d4f"],
      ["LEAF", "Part of a plant", "The flat green part that catches sunlight.", "The leaf turns glossy green and trembles in the breeze.", "leaf", 130, 310, 1.1, "#43a047"],
      ["FERN", "A plant", "Feathery fronds that grow in the shade.", "The fern spreads emerald fans across the clearing floor.", "fern", 240, 210, 1.1, "#2e9e6b"],
      ["NEST", "A bird's home", "A woven cup holding speckled eggs.", "The nest glows warm brown with three blue eggs inside.", "nest", 400, 140, 1.0, "#a9744f"],
      ["TREE", "In the forest", "A tall trunk crowned with leaves.", "The tree bursts into green and shelters the whole clearing.", "tree", 532, 192, 1.15, "#3d7a44"],
      ["ELK", "A forest animal", "A mighty deer with branching antlers.", "The elk lifts its antlers, coat shining chestnut in the light.", "deer", 420, 336, 1.1, "#8d5a33"]
    ]),
    S("Mushroom Ring", 1, [
      ["MUSHROOM", "In the forest", "A fungus with a cap, some safe, some not.", "The mushroom pops scarlet with cream spots.", "mushroom", 140, 320, 1.1, "#e23b3b"],
      ["MOSS", "On the ground", "A soft green mat under the trees.", "The moss glows emerald inside the fairy ring.", "moss", 300, 340, 1.1, "#4caf50"],
      ["STONE", "On the ground", "A flat rock at the ring's center.", "The stone turns warm gray and holds the noon heat.", "stone", 450, 330, 1.0, "#8a8f98"],
      ["ELM", "A tree", "A broad-canopied forest tree.", "The elm spreads green shade over the ring.", "tree", 180, 180, 1.1, "#5da05a"],
      ["MOON", "In the sky", "The pale disc that lights the night forest.", "The moon rises silver and silvers every cap.", "moon", 540, 100, 1.0, "#f7d154"],
      ["NEST", "A bird's home", "A twig cup hidden in the branches.", "The nest warms brown and the chicks peek out.", "nest", 380, 150, 1.0, "#a9744f"]
    ]),
    S("Orchard Row", 2, [
      ["PLUM", "A fruit", "A small purple fruit with a stone inside.", "The plum deepens to royal purple on the branch.", "plum", 120, 160, 1.1, "#7b4fa6"],
      ["MELON", "A fruit", "A big round fruit with sweet juicy flesh.", "The melon stripes green and gold on the stall.", "melon", 260, 320, 1.1, "#66bb6a"],
      ["NUT", "A snack", "A hard-shelled seed you crack open.", "The nut turns chestnut-brown in its husk.", "nut", 400, 160, 1.0, "#a9744f"],
      ["TEA", "A drink", "A hot drink brewed from leaves.", "The tea steams amber in its little cup.", "cup", 520, 320, 1.0, "#e8a13a"],
      ["APPLE", "A fruit", "A crisp red fruit from an orchard tree.", "The apple shines scarlet in the market light.", "apple", 480, 140, 1.1, "#e23b3b"],
      ["EGG", "From a hen", "A shelled oval laid by a hen.", "The egg glows cream and gold in its basket.", "egg", 150, 330, 1.0, "#f7d154"]
    ]),
    S("Honey and Spice", 2, [
      ["HONEY", "From bees", "Golden sweetness made by bees.", "The honey jar glows amber in the sun.", "jar", 130, 180, 1.1, "#f2a541"],
      ["YAM", "A vegetable", "A sweet orange root you bake.", "The yam turns deep orange on the vegetable pile.", "yam", 270, 320, 1.0, "#e67e22"],
      ["MELON", "A fruit", "A heavy fruit you thump to test.", "The melon greens and stripes beside the scales.", "melon", 420, 330, 1.1, "#66bb6a"],
      ["NUT", "A snack", "A shelled kernel, good roasted.", "The nut browns and cracks open on the counter.", "nut", 540, 170, 1.0, "#a9744f"],
      ["TEA", "A drink", "Steeping leaves in hot water.", "The tea darkens to copper in the glass pot.", "cup", 200, 130, 1.0, "#c73e54"],
      ["APPLE", "A fruit", "Orchard fruit, red or green.", "The apple gleams ruby over the spice sacks.", "apple", 470, 120, 1.1, "#e23b3b"]
    ]),
    S("The Baker's Stall", 2, [
      ["BREAD", "Baked", "A loaf baked from flour and yeast.", "The bread crusts golden and smells of the oven.", "bread", 150, 300, 1.1, "#d9a05b"],
      ["DATE", "A fruit", "A sweet brown fruit from a palm.", "The dates turn mahogany in their woven tray.", "dates", 300, 160, 1.0, "#8d5a33"],
      ["EGG", "From a hen", "Bakers crack it into the batter.", "The egg yolk shines gold in the mixing bowl.", "egg", 430, 300, 1.0, "#f7d154"],
      ["GINGER", "A spice root", "A knobbly root with a warm bite.", "The ginger glows pale gold beside the flour.", "ginger", 540, 170, 1.0, "#e8c97a"],
      ["RICE", "A grain", "Small white grains boiled for supper.", "The rice steams white in its blue bowl.", "bowl", 200, 140, 1.0, "#7d8aa0"],
      ["EGGPLANT", "A vegetable", "A glossy purple vegetable, long and oval.", "The eggplant shines violet under the awning.", "plum", 500, 330, 1.1, "#6d3b8a"]
    ]),
    S("Sweet Tooth Corner", 2, [
      ["TART", "Baked sweet", "A small open pie with a sweet filling.", "The tart glazes ruby-red on the baker's tray.", "tart", 120, 320, 1.1, "#c73e54"],
      ["TEA", "A drink", "A hot leaf brew served with cake.", "The tea steams rose-gold in a patterned cup.", "cup", 260, 170, 1.0, "#e8a13a"],
      ["APPLE", "A fruit", "A red fruit baked into pies.", "The apple shines crimson beside the sugar jar.", "apple", 400, 330, 1.1, "#e23b3b"],
      ["EGG", "From a hen", "Whisked into custards and cakes.", "The egg turns sunny gold in the custard dish.", "egg", 520, 180, 1.0, "#f7d154"],
      ["GRAPE", "A fruit", "Small round fruits in a bunch.", "The grapes bloom purple on the vine frame.", "grape", 170, 140, 1.1, "#7b4fa6"],
      ["ELDER", "A berry bush", "Dark berries used for syrups and pies.", "The elderberries darken to near-black clusters.", "berries", 470, 320, 1.0, "#4a3b78"],
      ["RICE", "A grain", "Grains cooked into sweet pudding.", "The rice pudding steams cream-white with cinnamon.", "bowl", 330, 120, 1.0, "#9db8d2"]
    ]),
    S("First Star Watch", 3, [
      ["STAR", "In the sky", "A distant sun twinkling at night.", "The star flares gold above the observatory dome.", "star", 140, 110, 1.1, "#f2c14e"],
      ["ROCKET", "A spacecraft", "A tall craft that blasts into space.", "The rocket paints itself crimson and silver on the pad.", "rocket", 300, 210, 1.2, "#e23b3b"],
      ["RING", "Around a planet", "A circle of ice and rock around a giant planet.", "The ring shines icy blue around its planet.", "planet", 460, 140, 1.1, "#8fd0ff"],
      ["GLOBE", "A model Earth", "A round model of the world on a stand.", "The globe turns ocean-blue with green continents.", "globe", 150, 320, 1.0, "#227c9d"],
      ["ECLIPSE", "In the sky", "When one body shadows another in space.", "The eclipse crowns the moon with a ring of fire.", "eclipse", 540, 300, 1.1, "#f2a541"],
      ["EARTH", "Our planet", "The blue world we live on.", "Earth glows blue and green from the dark.", "earth", 380, 320, 1.1, "#2e9e6b"]
    ]),
    S("Moonrise Platform", 3, [
      ["MOON", "In the sky", "Earth's pale companion in the night.", "The moon rises silver over the platform rail.", "moon", 130, 110, 1.1, "#f7e8b0"],
      ["NOVA", "In the sky", "A star that suddenly flares bright.", "The nova bursts white-gold in the telescope field.", "nova", 280, 140, 1.1, "#ffd166"],
      ["ATLAS", "A book of maps", "A bound collection of sky charts.", "The atlas opens to a chart of golden constellations.", "atlas", 420, 320, 1.1, "#c73e54"],
      ["STAR", "In the sky", "A point of light from a faraway sun.", "The star sharpens to a diamond over the dome.", "star", 540, 120, 1.0, "#f2c14e"],
      ["RING", "Around a planet", "The band circling a gas giant.", "The ring glitters pale gold around its world.", "planet", 200, 300, 1.1, "#d9b48a"],
      ["GLOBE", "A model Earth", "A sphere showing oceans and lands.", "The globe spins blue beside the chart table.", "globe", 520, 320, 1.0, "#227c9d"]
    ]),
    S("Comet Chasers", 3, [
      ["ORBIT", "A path in space", "The curved path a body follows around another.", "The orbit draws itself as a glowing ellipse.", "orbit", 160, 160, 1.2, "#8fd0ff"],
      ["TITAN", "A moon", "Saturn's great orange moon.", "Titan glows hazy orange beside the rings.", "planet", 330, 120, 1.0, "#e8a13a"],
      ["NOVA", "In the sky", "A star flaring far brighter than usual.", "The nova flashes blue-white over the ridge.", "nova", 480, 150, 1.1, "#a8d8ea"],
      ["ATLAS", "A book of maps", "Charts that guide the comet chasers.", "The atlas flips open to a comet's traced path.", "atlas", 150, 320, 1.1, "#2e7d6b"],
      ["STAR", "In the sky", "A twinkling distant sun.", "The star burns steady gold for the watchers.", "star", 540, 320, 1.0, "#f2c14e"],
      ["ROCKET", "A spacecraft", "It carries instruments toward the comet.", "The rocket gleams white and red, ready to chase.", "rocket", 380, 280, 1.2, "#e8e8e8"]
    ]),
    S("The Great Dome", 3, [
      ["PLANET", "In the sky", "A world circling a star.", "The planet swells banded gold in the eyepiece.", "planet", 150, 140, 1.2, "#e8a13a"],
      ["TITAN", "A moon", "A giant moon with orange skies.", "Titan hazes amber at the planet's side.", "moon", 300, 110, 1.0, "#e67e22"],
      ["NEBULA", "In the sky", "A cloud of gas where stars are born.", "The nebula blooms violet and rose across the dome slit.", "nebula", 470, 150, 1.2, "#b388ff"],
      ["ATLAS", "A book of maps", "The dome's great book of sky charts.", "The atlas opens to the nebula's page in gold ink.", "atlas", 170, 320, 1.1, "#7b4fa6"],
      ["STAR", "In the sky", "A far sun's pinpoint of light.", "The star winks gold through the dome opening.", "star", 360, 320, 1.0, "#f2c14e"],
      ["ROCKET", "A spacecraft", "A craft bound for the outer dark.", "The rocket stands silver, lit by dome lamps.", "rocket", 540, 280, 1.2, "#dfe6ee"]
    ]),
    S("Kite Parade", 4, [
      ["KITE", "In the sky", "A paper flyer dancing on a string.", "The kite blazes coral over the parade route.", "kite", 140, 120, 1.1, "#ff6b6b"],
      ["EMBER", "From a fire", "A glowing coal in the brazier.", "The ember pulses orange and warms the crowd.", "ember", 300, 320, 1.0, "#ff8c42"],
      ["ROCKET", "A firework", "A firework that streaks upward and bursts.", "The rocket streaks gold and bursts over the square.", "rocket", 450, 150, 1.1, "#ffd166"],
      ["TENT", "A shelter", "A striped festival shelter.", "The tent stripes itself teal and cream.", "tent", 170, 300, 1.0, "#2ec4b6"],
      ["TORCH", "A flame on a stick", "A carried flame lighting the parade.", "The torch flames amber along the route.", "torch", 540, 300, 1.0, "#f2a541"],
      ["HARP", "An instrument", "Strings on a curved frame, plucked.", "The harp glitters gold as the music starts.", "harp", 380, 140, 1.0, "#f2c14e"]
    ]),
    S("Drummers' Square", 4, [
      ["DRUM", "An instrument", "A skin stretched over a shell, beaten.", "The drum thumps crimson under the drummer's hands.", "drum", 140, 300, 1.1, "#c73e54"],
      ["MASK", "For the face", "A painted cover worn for the festival.", "The mask grins violet and gold at the crowd.", "mask", 280, 140, 1.1, "#7b4fa6"],
      ["KITE", "In the sky", "A flyer above the square.", "The kite dances turquoise over the drummers.", "kite", 430, 110, 1.0, "#2ec4b6"],
      ["EMBER", "From a fire", "A coal glowing in the fire bowl.", "The ember breathes orange between drumbeats.", "ember", 540, 300, 1.0, "#ff8c42"],
      ["ROCKET", "A firework", "It climbs and blooms in sparks.", "The rocket blooms pink over the square.", "rocket", 200, 140, 1.0, "#ff6b9d"],
      ["TORCH", "A flame on a stick", "Carried flames ring the square.", "The torch flares gold at the square's edge.", "torch", 400, 320, 1.0, "#f2a541"]
    ]),
    S("Lantern Procession", 4, [
      ["PARADE", "A celebration", "A marching line of music and color.", "The parade banners unfurl rainbow-bright.", "banner", 160, 150, 1.2, "#ff6b9d"],
      ["EMBER", "From a fire", "A coal in the procession brazier.", "The ember glows scarlet as the line moves.", "ember", 320, 330, 1.0, "#ff8c42"],
      ["ROCKET", "A firework", "A bursting streak of festival light.", "The rocket flowers gold above the procession.", "rocket", 470, 130, 1.1, "#ffd166"],
      ["TORCH", "A flame on a stick", "It lights the marchers' path.", "The torch flames amber down the avenue.", "torch", 140, 320, 1.0, "#f2a541"],
      ["HARP", "An instrument", "Plucked strings on a golden frame.", "The harp sings gold at the procession's heart.", "harp", 540, 300, 1.0, "#f2c14e"],
      ["PIE", "Baked sweet", "A festival pastry shared on the march.", "The pie steams golden on the vendor's tray.", "pie", 390, 240, 1.0, "#d9a05b"]
    ]),
    S("The Final Fireworks", 4, [
      ["FIREWORK", "In the sky", "An exploding shell of colored sparks.", "The firework blooms crimson and gold over the finale.", "firework", 160, 120, 1.2, "#ff6b6b"],
      ["KITE", "In the sky", "A last flyer before the finale.", "The kite glows violet in the firework light.", "kite", 320, 140, 1.0, "#b388ff"],
      ["EMBER", "From a fire", "The last coal of the festival fires.", "The ember pulses orange in the closing hush.", "ember", 470, 320, 1.0, "#ff8c42"],
      ["ROCKET", "A firework", "The finale's highest streak.", "The rocket climbs silver and bursts white-gold.", "rocket", 540, 140, 1.1, "#ffd166"],
      ["TORCH", "A flame on a stick", "Flames that close the festival.", "The torch flames amber for the final bow.", "torch", 170, 320, 1.0, "#f2a541"],
      ["HARP", "An instrument", "The closing song's golden frame.", "The harp gleams as the last notes fade.", "harp", 350, 300, 1.0, "#f2c14e"]
    ])
  ];
})();
