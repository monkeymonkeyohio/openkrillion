// Independently assembled small seed bank. Live reference snapshots are fetched
// into D1 at runtime, not distributed as part of the MIT code license.
const a = (answer, tier, aliases = []) => ({ answer, tier, aliases });
export const DEMO = {
  dayNumber: 1, source: 'OpenKrillion sample bank',
  prompts: [
    { id: 'p1', text: 'Name a way to prepare potatoes', answers: [a('Mashed potatoes', 'plankton', ['mashed', 'mash']), a('French fries', 'plankton', ['fries', 'chips']), a('Baked potato', 'schooler', ['baked']), a('Gnocchi', 'rare'), a('Aligot', 'deepcut'), a('Pommes soufflées', 'krillion', ['pommes souffle'])] },
    { id: 'p2', text: 'Name an animal whose name is exactly four letters long', answers: [a('Lion', 'plankton'), a('Bear', 'plankton'), a('Wolf', 'schooler'), a('Ibex', 'rare'), a('Tahr', 'deepcut'), a('Mara', 'krillion')] },
    { id: 'p3', text: 'Name someone who has won an NBA Most Valuable Player award', answers: [a('Michael Jordan', 'plankton', ['jordan']), a('LeBron James', 'plankton', ['lebron']), a('Stephen Curry', 'schooler', ['steph curry']), a('Dirk Nowitzki', 'rare'), a('Dave Cowens', 'deepcut'), a('Bob Pettit', 'krillion')] },
    { id: 'p4', text: 'Name a chemical element whose symbol is one letter', answers: [a('Hydrogen', 'plankton', ['H']), a('Carbon', 'plankton', ['C']), a('Oxygen', 'plankton', ['O']), a('Sulfur', 'schooler', ['S', 'sulphur']), a('Boron', 'rare', ['B']), a('Tungsten', 'deepcut', ['W']), a('Yttrium', 'krillion', ['Y'])] },
    { id: 'p5', text: 'Name a type of station', answers: [a('Train station', 'plankton', ['railway station']), a('Police station', 'schooler'), a('Weather station', 'rare'), a('Tracking station', 'deepcut'), a('Ghost station', 'krillion')] },
    { id: 'p6', text: 'Name a country whose English name ends in the letter E', answers: [a('France', 'plankton'), a('Greece', 'plankton'), a('Chile', 'schooler'), a('Singapore', 'rare'), a('Belize', 'deepcut'), a('São Tomé and Príncipe', 'krillion', ['sao tome and principe'])] },
    { id: 'p7', text: 'Name a superhero team', answers: [a('Avengers', 'plankton', ['the avengers']), a('Justice League', 'schooler'), a('Teen Titans', 'rare'), a('Alpha Flight', 'deepcut'), a('Great Lakes Avengers', 'krillion')] },
  ],
    [
    { id: 'p22', text: 'Name a capital city in Europe', answers: [
      a('London', 'plankton'), a('Paris', 'plankton'), a('Rome', 'plankton'), a('Berlin', 'plankton'), a('Madrid', 'plankton'),
      a('Athens', 'schooler'), a('Dublin', 'schooler'), a('Amsterdam', 'schooler'),
      a('Lisbon', 'rare'), a('Prague', 'rare'), a('Vienna', 'rare'), a('Warsaw', 'rare'),
      a('Reykjavik', 'deepcut'), a('Tallinn', 'deepcut'), a('Ljubljana', 'deepcut'),
      a('Vaduz', 'krillion'), a('Chisinau', 'krillion', ['chișinău']), a('Podgorica', 'krillion')
    ] },
    { id: 'p23', text: 'Name a river longer than 1,000 miles', answers: [
      a('Nile', 'plankton', ['nile river']), a('Amazon', 'plankton', ['amazon river']), a('Mississippi', 'plankton', ['mississippi river']),
      a('Yangtze', 'schooler'), a('Danube', 'schooler'), a('Rio Grande', 'schooler'),
      a('Mekong', 'rare'), a('Congo', 'rare', ['congo river']), a('Volga', 'rare'), a('Missouri', 'rare', ['missouri river']),
      a('Zambezi', 'deepcut'), a('Yenisei', 'deepcut'), a('Orinoco', 'deepcut'),
      a('Lena', 'krillion', ['lena river']), a('Irrawaddy', 'krillion'), a('Mackenzie', 'krillion', ['mackenzie river'])
    ] },
    { id: 'p24', text: 'Name an island country', answers: [
      a('Japan', 'plankton'), a('United Kingdom', 'plankton', ['uk', 'great britain', 'britain']), a('Australia', 'plankton'), a('Cuba', 'plankton'),
      a('Iceland', 'schooler'), a('Ireland', 'schooler'), a('New Zealand', 'schooler'), a('Madagascar', 'schooler'),
      a('Philippines', 'rare'), a('Jamaica', 'rare'), a('Sri Lanka', 'rare'), a('Bahamas', 'rare', ['the bahamas']),
      a('Fiji', 'deepcut'), a('Malta', 'deepcut'), a('Seychelles', 'deepcut'),
      a('Nauru', 'krillion'), a('Tuvalu', 'krillion'), a('Comoros', 'krillion'), a('Kiribati', 'krillion')
    ] },
    { id: 'p25', text: 'Name a desert', answers: [
      a('Sahara', 'plankton', ['sahara desert']), a('Mojave', 'plankton', ['mojave desert']), a('Gobi', 'plankton', ['gobi desert']),
      a('Antarctica', 'schooler', ['antarctic desert']), a('Arabian', 'schooler', ['arabian desert']), a('Sonoran', 'schooler', ['sonoran desert']),
      a('Kalahari', 'rare', ['kalahari desert']), a('Atacama', 'rare', ['atacama desert']), a('Chihuahuan', 'rare'),
      a('Namib', 'deepcut', ['namib desert']), a('Patagonian', 'deepcut'), a('Great Basin', 'deepcut'),
      a('Taklamakan', 'krillion'), a('Karakum', 'krillion'), a('Dasht-e Kavir', 'krillion')
    ] },
    { id: 'p26', text: 'Name a language with over 50 million speakers', answers: [
      a('English', 'plankton'), a('Spanish', 'plankton'), a('Mandarin', 'plankton', ['chinese', 'mandarin chinese']), a('French', 'plankton'), a('Hindi', 'plankton'),
      a('Arabic', 'schooler'), a('Portuguese', 'schooler'), a('Russian', 'schooler'), a('Japanese', 'schooler'), a('German', 'schooler'),
      a('Korean', 'rare'), a('Italian', 'rare'), a('Vietnamese', 'rare'), a('Turkish', 'rare'),
      a('Bengali', 'deepcut'), a('Urdu', 'deepcut'), a('Swahili', 'deepcut'), a('Tagalog', 'deepcut', ['filipino']),
      a('Marathi', 'krillion'), a('Telugu', 'krillion'), a('Javanese', 'krillion'), a('Hausa', 'krillion')
    ] },
    { id: 'p27', text: 'Name a US state that touches the Pacific Ocean', answers: [
      a('California', 'plankton'), a('Oregon', 'plankton'), a('Washington', 'plankton'),
      a('Hawaii', 'schooler'), a('Alaska', 'schooler')
    ] },
    { id: 'p28', text: 'Name a mountain peak over 20,000 feet', answers: [
      a('Mount Everest', 'plankton', ['everest']), a('K2', 'plankton'),
      a('Denali', 'schooler', ['mount mckinley']), a('Mount Kilimanjaro', 'schooler', ['kilimanjaro']),
      a('Aconcagua', 'rare'), a('Kangchenjunga', 'rare'), a('Lhotse', 'rare'),
      a('Makalu', 'deepcut'), a('Annapurna', 'deepcut'), a('Cho Oyu', 'deepcut'),
      a('Nanga Parbat', 'krillion'), a('Manaslu', 'krillion'), a('Dhaulagiri', 'krillion'), a('Huascaran', 'krillion')
    ] },
  ],  [
    { id: 'p29', text: 'Name a type of cheese', answers: [
      a('Cheddar', 'plankton'), a('Mozzarella', 'plankton'), a('American', 'plankton', ['american cheese']), a('Parmesan', 'plankton', ['parmigiano reggiano']),
      a('Swiss', 'schooler'), a('Brie', 'schooler'), a('Gouda', 'schooler'), a('Feta', 'schooler'), a('Provolone', 'schooler'),
      a('Blue cheese', 'rare', ['bleu cheese', 'gorgonzola']), a('Camembert', 'rare'), a('Monterey Jack', 'rare'), a('Ricotta', 'rare'),
      a('Manchego', 'deepcut'), a('Gruyere', 'deepcut', ['gruyère']), a('Halloumi', 'deepcut'), a('Havarti', 'deepcut'),
      a('Comte', 'krillion', ['comté']), a('Roquefort', 'krillion'), a('Burrata', 'krillion'), a('Raclette', 'krillion')
    ] },
    { id: 'p30', text: 'Name a fruit that grows on a tree', answers: [
      a('Apple', 'plankton'), a('Orange', 'plankton'), a('Banana', 'plankton'), a('Peach', 'plankton'),
      a('Cherry', 'schooler'), a('Pear', 'schooler'), a('Lemon', 'schooler'), a('Mango', 'schooler'), a('Avocado', 'schooler'),
      a('Plum', 'rare'), a('Lime', 'rare'), a('Apricot', 'rare'), a('Fig', 'rare'), a('Coconut', 'rare'),
      a('Pomegranate', 'deepcut'), a('Persimmon', 'deepcut'), a('Papaya', 'deepcut'), a('Guava', 'deepcut'),
      a('Lychee', 'krillion'), a('Durian', 'krillion'), a('Jackfruit', 'krillion'), a('Quince', 'krillion'), a('Loquat', 'krillion')
    ] },
    { id: 'p31', text: 'Name a nocturnal animal', answers: [
      a('Owl', 'plankton'), a('Bat', 'plankton'), a('Raccoon', 'plankton'),
      a('Fox', 'schooler'), a('Wolf', 'schooler'), a('Mouse', 'schooler'), a('Cat', 'schooler'),
      a('Opossum', 'rare', ['possum']), a('Badger', 'rare'), a('Hedgehog', 'rare'), a('Coyote', 'rare'), a('Skunk', 'rare'),
      a('Armadillo', 'deepcut'), a('Sugar glider', 'deepcut'), a('Gecko', 'deepcut'), a('Firefly', 'deepcut'),
      a('Aye-aye', 'krillion', ['aye aye']), a('Tarsier', 'krillion'), a('Kinkajou', 'krillion'), a('Pangolin', 'krillion'), a('Kakapo', 'krillion')
    ] },
    { id: 'p32', text: 'Name a type of tree', answers: [
      a('Oak', 'plankton'), a('Pine', 'plankton'), a('Maple', 'plankton'), a('Palm', 'plankton', ['palm tree']),
      a('Birch', 'schooler'), a('Willow', 'schooler', ['weeping willow']), a('Redwood', 'schooler'), a('Apple tree', 'schooler'),
      a('Cedar', 'rare'), a('Spruce', 'rare'), a('Elm', 'rare'), a('Sycamore', 'rare'), a('Magnolia', 'rare'),
      a('Sequoia', 'deepcut'), a('Cypress', 'deepcut'), a('Eucalyptus', 'deepcut'), a('Aspen', 'deepcut'),
      a('Baobab', 'krillion'), a('Ginkgo', 'krillion'), a('Banyan', 'krillion'), a('Joshua tree', 'krillion'), a('Jacaranda', 'krillion')
    ] },
    { id: 'p33', text: 'Name a breakfast food', answers: [
      a('Eggs', 'plankton', ['scrambled eggs', 'fried eggs']), a('Pancakes', 'plankton'), a('Bacon', 'plankton'), a('Cereal', 'plankton'), a('Toast', 'plankton'),
      a('Waffles', 'schooler'), a('Oatmeal', 'schooler'), a('Sausage', 'schooler'), a('Bagel', 'schooler'), a('French toast', 'schooler'),
      a('Hash browns', 'rare'), a('Croissant', 'rare'), a('Yogurt', 'rare'), a('Omelet', 'rare', ['omelette']),
      a('Eggs Benedict', 'deepcut'), a('Crepes', 'deepcut', ['crêpes']), a('Grits', 'deepcut'), a('Biscuits and gravy', 'deepcut'),
      a('Shakshuka', 'krillion'), a('Chilaquiles', 'krillion'), a('Congee', 'krillion'), a('Frittata', 'krillion'), a('Huevos rancheros', 'krillion')
    ] },
    { id: 'p34', text: 'Name a bird that cannot fly', answers: [
      a('Penguin', 'plankton'), a('Ostrich', 'plankton'), a('Chicken', 'plankton'),
      a('Emu', 'schooler'), a('Kiwi', 'schooler'), a('Turkey', 'schooler'),
      a('Flamingo', 'tooclever'), a('Peacock', 'tooclever'),
      a('Cassowary', 'rare'), a('Dodo', 'rare'),
      a('Rhea', 'deepcut'), a('Kakapo', 'deepcut'),
      a('Takahe', 'krillion', ['takahē']), a('Weka', 'krillion'), a('Moa', 'krillion')
    ] },
    { id: 'p35', text: 'Name a type of nut or seed', answers: [
      a('Peanut', 'plankton', ['peanuts']), a('Almond', 'plankton', ['almonds']), a('Walnut', 'plankton', ['walnuts']), a('Cashew', 'plankton', ['cashews']),
      a('Pistachio', 'schooler', ['pistachios']), a('Pecan', 'schooler', ['pecans']), a('Sunflower seed', 'schooler', ['sunflower seeds']), a('Hazelnut', 'schooler'),
      a('Macadamia', 'rare', ['macadamia nut']), a('Chestnut', 'rare'), a('Pumpkin seed', 'rare', ['pepita']), a('Sesame seed', 'rare'),
      a('Brazil nut', 'deepcut'), a('Pine nut', 'deepcut', ['pine nuts']), a('Chia seed', 'deepcut'), a('Flax seed', 'deepcut', ['flaxseed']),
      a('Kola nut', 'krillion'), a('Betel nut', 'krillion'), a('Pili nut', 'krillion'), a('Candlenut', 'krillion'), a('Tiger nut', 'krillion')
    ] },
  ],
  [
    { id: 'p36', text: 'Name a Nintendo video game franchise', answers: [
      a('Mario', 'plankton', ['super mario']), a('Pokemon', 'plankton', ['pokémon']), a('The Legend of Zelda', 'plankton', ['zelda']),
      a('Super Smash Bros', 'schooler', ['smash bros']), a('Mario Kart', 'schooler'), a('Animal Crossing', 'schooler'), a('Donkey Kong', 'schooler'),
      a('Kirby', 'rare'), a('Metroid', 'rare'), a('Splatoon', 'rare'), a('Pikmin', 'rare'),
      a('Fire Emblem', 'deepcut'), a('Star Fox', 'deepcut'), a('Xenoblade Chronicles', 'deepcut', ['xenoblade']), a('EarthBound', 'deepcut', ['mother']),
      a('F-Zero', 'krillion'), a('Golden Sun', 'krillion'), a('Kid Icarus', 'krillion'), a('Advance Wars', 'krillion'), a('Chibi-Robo', 'krillion')
    ] },
    { id: 'p37', text: 'Name a Pixar movie', answers: [
      a('Toy Story', 'plankton'), a('Finding Nemo', 'plankton'), a('Cars', 'plankton'), a('The Incredibles', 'plankton', ['incredibles']),
      a('Monsters, Inc.', 'schooler', ['monsters inc']), a('Up', 'schooler'), a('Inside Out', 'schooler'), a('Coco', 'schooler'), a('Ratatouille', 'schooler'),
      a('WALL-E', 'rare', ['wall e', 'walle']), a('Brave', 'rare'), a('Soul', 'rare'), a('A Bugs Life', 'rare', ['a bug\'s life']),
      a('Luca', 'deepcut'), a('Turning Red', 'deepcut'), a('Onward', 'deepcut'), a('Elemental', 'deepcut'),
      a('The Good Dinosaur', 'krillion'), a('Lightyear', 'krillion'), a('Finding Dory', 'krillion')
    ] },
    { id: 'p38', text: 'Name a musical genre', answers: [
      a('Pop', 'plankton'), a('Rock', 'plankton'), a('Hip hop', 'plankton', ['rap']), a('Country', 'plankton'), a('Jazz', 'plankton'),
      a('Classical', 'schooler'), a('R&B', 'schooler', ['rnb']), a('Electronic', 'schooler', ['edm']), a('Metal', 'schooler', ['heavy metal']), a('Reggae', 'schooler'),
      a('Blues', 'rare'), a('Folk', 'rare'), a('Punk', 'rare', ['punk rock']), a('Soul', 'rare'), a('Disco', 'rare'),
      a('Funk', 'deepcut'), a('Bluegrass', 'deepcut'), a('Ska', 'deepcut'), a('Grunge', 'deepcut'), a('Bossa nova', 'deepcut'),
      a('Shoegaze', 'krillion'), a('Zydeco', 'krillion'), a('Synthwave', 'krillion'), a('Afrobeat', 'krillion'), a('Math rock', 'krillion')
    ] },
    { id: 'p39', text: 'Name a card game', answers: [
      a('Poker', 'plankton'), a('Uno', 'plankton'), a('Blackjack', 'plankton', ['21']), a('Go Fish', 'plankton'), a('Solitaire', 'plankton'),
      a('War', 'schooler'), a('Crazy Eights', 'schooler'), a('Old Maid', 'schooler'), a('Hearts', 'schooler'), a('Spades', 'schooler'),
      a('Rummy', 'rare', ['gin rummy']), a('Bridge', 'rare'), a('Texas Holdem', 'rare', ['texas hold\'em']), a('Magic: The Gathering', 'rare', ['magic', 'mtg']),
      a('Euchre', 'deepcut'), a('Cribbage', 'deepcut'), a('Canasta', 'deepcut'), a('Baccarat', 'deepcut'),
      a('Pinochle', 'krillion'), a('Hanafuda', 'krillion'), a('Skat', 'krillion'), a('Exploding Kittens', 'krillion'), a('Dominion', 'krillion')
    ] },
    { id: 'p40', text: 'Name a Disney princess', answers: [
      a('Cinderella', 'plankton'), a('Snow White', 'plankton'), a('Ariel', 'plankton'), a('Belle', 'plankton'), a('Elsa', 'plankton'),
      a('Rapunzel', 'schooler'), a('Jasmine', 'schooler'), a('Mulan', 'schooler'), a('Moana', 'schooler'), a('Aurora', 'schooler', ['sleeping beauty']),
      a('Tiana', 'rare'), a('Pocahontas', 'rare'), a('Merida', 'rare'), a('Anna', 'rare'),
      a('Raya', 'deepcut'), a('Kida', 'deepcut'), a('Megara', 'deepcut', ['meg']),
      a('Eilonwy', 'krillion', ['princess eilonwy']), a('Giselle', 'krillion'), a('Vanellope', 'krillion')
    ] },
    { id: 'p41', text: 'Name a superhero whose secret identity is a journalist or photographer', answers: [
      a('Superman', 'plankton', ['clark kent']), a('Spider-Man', 'plankton', ['spiderman', 'peter parker']),
      a('Supergirl', 'schooler', ['kara danvers']),
      a('The Question', 'rare', ['vic sage']),
      a('Creeper', 'deepcut', ['jack ryder']),
      a('Urich', 'krillion', ['ben urich'])
    ] },
    { id: 'p42', text: 'Name a band with a color in its name', answers: [
      a('Pink Floyd', 'plankton'), a('Green Day', 'plankton'), a('Red Hot Chili Peppers', 'plankton'), a('Black Sabbath', 'plankton'),
      a('The White Stripes', 'schooler', ['white stripes']), a('Maroon 5', 'schooler'), a('Deep Purple', 'schooler'), a('Black Eyed Peas', 'schooler'),
      a('Blue Oyster Cult', 'rare', ['blue öyster cult']), a('Yellowcard', 'rare'), a('Goldfinger', 'rare'), a('Counting Crows', 'tooclever'),
      a('King Crimson', 'deepcut'), a('Moody Blues', 'deepcut', ['the moody blues']), a('Silverchair', 'deepcut'),
      a('Porcupine Tree', 'tooclever'), a('Whitesnake', 'krillion'), a('Blue October', 'krillion'), a('Black Flag', 'krillion')
    ] },
  ],
  [
    { id: 'p43', text: 'Name a constellation', answers: [
      a('Orion', 'plankton'), a('Big Dipper', 'plankton', ['ursa major']), a('Little Dipper', 'plankton', ['ursa minor']),
      a('Leo', 'schooler'), a('Scorpius', 'schooler', ['scorpio']), a('Taurus', 'schooler'), a('Gemini', 'schooler'), a('Aries', 'schooler'),
      a('Cassiopeia', 'rare'), a('Andromeda', 'rare'), a('Pegasus', 'rare'), a('Aquarius', 'rare'), a('Pisces', 'rare'),
      a('Cygnus', 'deepcut'), a('Draco', 'deepcut'), a('Lyra', 'deepcut'), a('Centaurus', 'deepcut'),
      a('Ophiuchus', 'krillion'), a('Bootes', 'krillion', ['boötes']), a('Canis Major', 'krillion'), a('Carina', 'krillion'), a('Crux', 'krillion', ['southern cross'])
    ] },
    { id: 'p44', text: 'Name a unit of measurement for length or distance', answers: [
      a('Inch', 'plankton', ['inches']), a('Foot', 'plankton', ['feet']), a('Meter', 'plankton', ['meters', 'metre']), a('Mile', 'plankton', ['miles']), a('Centimeter', 'plankton', ['cm']),
      a('Yard', 'schooler', ['yards']), a('Kilometer', 'schooler', ['km']), a('Millimeter', 'schooler', ['mm']),
      a('Light year', 'rare', ['light-year']), a('Nautical mile', 'rare'), a('Nanometer', 'rare'),
      a('Fathom', 'deepcut'), a('Furlong', 'deepcut'), a('League', 'deepcut'), a('Astronomical unit', 'deepcut', ['au']),
      a('Parsec', 'krillion'), a('Angstrom', 'krillion', ['ångström']), a('Cubit', 'krillion'), a('Planck length', 'krillion')
    ] },
    { id: 'p45', text: 'Name a tool you would find in a toolbox', answers: [
      a('Hammer', 'plankton'), a('Screwdriver', 'plankton'), a('Wrench', 'plankton'), a('Pliers', 'plankton'), a('Tape measure', 'plankton'),
      a('Saw', 'schooler', ['handsaw']), a('Drill', 'schooler', ['power drill']), a('Level', 'schooler'), a('Allen wrench', 'schooler', ['hex key']),
      a('Socket wrench', 'rare', ['ratchet']), a('Chisel', 'rare'), a('Utility knife', 'rare', ['box cutter']), a('Clamps', 'rare', ['clamp']),
      a('Crowbar', 'deepcut', ['pry bar']), a('Wire stripper', 'deepcut', ['wire strippers']), a('Stud finder', 'deepcut'), a('Mallet', 'deepcut', ['rubber mallet']),
      a('Calipers', 'krillion', ['vernier caliper']), a('Awl', 'krillion'), a('Plumb bob', 'krillion'), a('Spokeshave', 'krillion'), a('Center punch', 'krillion')
    ] },
    { id: 'p46', text: 'Name a sport played with a ball', answers: [
      a('Soccer', 'plankton', ['football']), a('Basketball', 'plankton'), a('Baseball', 'plankton'), a('American football', 'plankton'), a('Tennis', 'plankton'),
      a('Golf', 'schooler'), a('Volleyball', 'schooler'), a('Bowling', 'schooler'), a('Rugby', 'schooler'), a('Cricket', 'schooler'),
      a('Ping pong', 'rare', ['table tennis']), a('Dodgeball', 'rare'), a('Softball', 'rare'), a('Water polo', 'rare'),
      a('Handball', 'deepcut'), a('Lacrosse', 'deepcut'), a('Squash', 'deepcut'), a('Racquetball', 'deepcut'),
      a('Bocce', 'krillion', ['bocce ball']), a('Croquet', 'krillion'), a('Jai alai', 'krillion'), a('Sepak takraw', 'krillion'), a('Hurling', 'krillion')
    ] },
    { id: 'p47', text: 'Name a color that is NOT in the standard rainbow (ROYGBIV)', answers: [
      a('Pink', 'plankton'), a('Black', 'plankton'), a('White', 'plankton'), a('Brown', 'plankton'), a('Gray', 'plankton', ['grey']),
      a('Gold', 'schooler'), a('Silver', 'schooler'), a('Tan', 'schooler'), a('Beige', 'schooler'),
      a('Turquoise', 'rare'), a('Teal', 'rare'), a('Magenta', 'rare'), a('Maroon', 'rare'), a('Lavender', 'rare'),
      a('Coral', 'deepcut'), a('Crimson', 'deepcut'), a('Olive', 'deepcut'), a('Cyan', 'deepcut'), a('Burgundy', 'deepcut'),
      a('Chartreuse', 'krillion'), a('Vermilion', 'krillion'), a('Cerulean', 'krillion'), a('Ochre', 'krillion'), a('Periwinkle', 'krillion')
    ] },
    { id: 'p48', text: 'Name a famous scientist', answers: [
      a('Albert Einstein', 'plankton', ['einstein']), a('Isaac Newton', 'plankton', ['newton']), a('Marie Curie', 'plankton', ['curie']),
      a('Charles Darwin', 'schooler', ['darwin']), a('Nikola Tesla', 'schooler', ['tesla']), a('Galileo Galilei', 'schooler', ['galileo']), a('Stephen Hawking', 'schooler', ['hawking']),
      a('Thomas Edison', 'rare', ['edison']), a('Louis Pasteur', 'rare', ['pasteur']), a('Rosalind Franklin', 'rare'), a('Carl Sagan', 'rare'),
      a('Richard Feynman', 'deepcut', ['feynman']), a('Gregor Mendel', 'deepcut', ['mendel']), a('Ada Lovelace', 'deepcut'), a('Alan Turing', 'deepcut', ['turing']),
      a('Michael Faraday', 'krillion', ['faraday']), a('Niels Bohr', 'krillion', ['bohr']), a('Dmitri Mendeleev', 'krillion', ['mendeleev']), a('Lise Meitner', 'krillion')
    ] },
    { id: 'p49', text: 'Name a shape with four sides', answers: [
      a('Square', 'plankton'), a('Rectangle', 'plankton'), a('Diamond', 'plankton'),
      a('Trapezoid', 'schooler'), a('Rhombus', 'schooler'), a('Parallelogram', 'schooler'),
      a('Kite', 'rare'), a('Quadrilateral', 'rare'),
      a('Quadrangle', 'deepcut'), a('Tetragon', 'deepcut'),
      a('Cyclic quadrilateral', 'krillion'), a('Deltoid', 'krillion'), a('Lozenge', 'krillion')
    ] },
  ],
};
