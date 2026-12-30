// Track walks for TrackMap: the longer story behind a place, opened from an answer.
// One per place (names from PLACES), shared by every question there.
//   figures  four [label, value] pairs
//   sectors  three stories: the place, the circuit (or the people), the moments. Each is [title, paragraph, paragraph, ...]
//   talk     one line worth repeating to a mate (optional)
// Every claim was checked against a source on 30 December 2026.
const WALKS={
"Silverstone": {
"figures": [
[
"First F1 race",
"1950"
],
[
"Length",
"5.891 km"
],
[
"Corners",
"18"
],
[
"Most F1 wins",
"Lewis Hamilton, 9"
]
],
"sectors": [
[
"The place",
"The circuit sits right on the border between Northamptonshire and Buckinghamshire, so a lap takes in both counties.",
"It started as a wartime airfield. From 1943 to 1946 this was RAF Silverstone, where crews trained on Wellington bombers. After the war Britain had no big race track left, but it had plenty of empty airfields."
],
[
"The circuit",
"The first race here wasn't official. In September 1947 some drivers raced round the airfield, and one of them, Maurice Geoghegan, hit a sheep. It's been known as the Mutton Grand Prix ever since.",
"A year later about 100,000 people came to see the first proper Grand Prix. Then in 1950 Silverstone held the first ever World Championship race, with King George VI watching.",
"The corner names tell you what used to be here. The Wellington Straight was one of the runways, and Hangar Straight ran past two big hangars. Abbey and Luffield come from an old abbey nearby.",
"Becketts and Chapel are named after a chapel to Saint Thomas Becket. It was knocked down in 1943 to make room for the airfield."
],
[
"The moments",
"Lewis Hamilton has won here nine times, a record for any driver at a single circuit. In 2008 he did it in the rain, by more than a minute.",
"In 2020 he nearly lost one at the very end. His front tyre burst with half a lap to go, and he limped home on three wheels. He still beat Max Verstappen by nearly six seconds.",
"The ninth, in 2024, was his first win anywhere for 56 races.",
"Carlos Sainz had waited even longer. He took his first pole and his first win here in 2022, at his 150th start. That was the race when Zhou Guanyu's car was flipped upside down at the first corner and ended up behind the tyre wall. He wasn't badly hurt."
]
],
"talk": "Lewis Hamilton won the 2020 British Grand Prix on three wheels."
},
"Vienna": {
"figures": [
[
"Toto Wolff born",
"1972"
],
[
"People",
"2 million"
],
[
"River",
"Danube"
],
[
"F1 champion",
"Niki Lauda"
]
],
"sectors": [
[
"The place",
"Vienna is the capital of Austria, with about two million people. The Danube runs through it.",
"One of its best-known sights is a giant Ferris wheel, nearly 65 metres tall. It was built in 1897, to celebrate the emperor's 50 years on the throne. You can see it in the James Bond film The Living Daylights."
],
[
"The people",
"Toto is short for Torger. He grew up here and went to a French school, and he wanted to be a racing driver. He says he saw Alex Wurz drive and realised he'd never be that good. He still won his class in the Nürburgring 24 Hours in 1994.",
"He made his money by investing in internet companies instead. In 2009 he bought into the Williams F1 team.",
"That same year he went after a lap record at the Nürburgring, and a tyre burst at about 300 km/h. He couldn't smell or taste anything for six months. A driver called Susie Stoddart rang to see how he was. They got married two years later.",
"Niki Lauda was born in Vienna too, in 1949. His family were rich, and they didn't want him to race. His grandfather even got a bank to turn down his loan. So Niki went to another bank, and used his life insurance to back it."
],
[
"The moments",
"Lauda won three world titles. In 1976 he was badly burned in a crash, and he was racing again six weeks later. He also started his own airlines, and sometimes flew the planes himself.",
"The two of them ended up at Mercedes together. Lauda became the chairman in 2012, and he helped persuade Lewis Hamilton to join. Wolff arrived in January 2013.",
"From 2014 the team won eight constructors' titles in a row. Lauda was there for the first five. He died in 2019, and he's buried in Vienna."
]
],
"talk": "Niki Lauda's grandfather got the bank to turn down his racing loan, so he went to another bank."
},
"Zandvoort": {
"figures": [
[
"Opened",
"1948"
],
[
"Length",
"4.259 km"
],
[
"Corners",
"14"
],
[
"Last F1 winner",
"Lando Norris, 2026"
]
],
"sectors": [
[
"The place",
"Zandvoort is a beach town on the North Sea, about half an hour by train from Amsterdam. Around 17,000 people live here.",
"It was a fishing village before the tourists came. In the Second World War the Germans cleared most people out and pulled down much of the seafront to build defences. There are still hundreds of old bunkers in the area."
],
[
"The circuit",
"The track runs through the sand dunes behind the beach. The mayor had a clever trick for getting it built. During the war he got the Germans to build a long straight road, supposedly for parades. It became the main straight, and rubble from the ruined hotels went underneath the track.",
"The first race was in August 1948, and F1 came in 1952.",
"The first corner is called Tarzan. The story goes that a local man with that nickname would only give up his vegetable garden if they named the corner after him.",
"Two corners are steeply banked. The Hugenholtz corner tilts at 19 degrees and the last corner at 18, which is twice as steep as the banking F1 used at Indianapolis."
],
[
"The moments",
"James Hunt took his first Grand Prix win here in 1975, in a car from the tiny Hesketh team. It was the only race they ever won.",
"Ten years later Niki Lauda won the last one, just 0.2 seconds ahead of his team-mate, Alain Prost. It was the final win of his career too. The circuit went bankrupt, and part of the land became holiday homes and a golf course.",
"F1 stayed away for 36 years. When it came back in 2021, Max Verstappen won three home races in a row.",
"Lando Norris and Oscar Piastri won the next two. Norris won again in 2026, and then the race dropped off the calendar."
]
],
"talk": "The mayor of Zandvoort got the Germans to build him a road in the war, and it became the main straight."
},
"Circuit Gilles Villeneuve": {
"figures": [
[
"Opened",
"1978"
],
[
"Length",
"4.361 km"
],
[
"Corners",
"14"
],
[
"First F1 winner",
"Gilles Villeneuve"
]
],
"sectors": [
[
"The place",
"In 1960 this island didn't exist. Montreal built it in the St Lawrence River for Expo 67, a world's fair that counted more than 50 million visits in six months.",
"You'll often hear that it's made of rock dug out for the city's metro. Canada's History magazine calls that an urban legend, and says metro rock is only about a tenth of it. Much of the rest was dredged from the river or brought in by lorry, day and night.",
"Some of the fair is still here. The French pavilion is now Montreal's casino, on the same island as the track."
],
[
"The circuit",
"The track was put together in 1978, mostly by joining up roads the island already had. A long stretch of the lap runs beside the rowing lake built for the 1976 Olympics.",
"The first race was that October, in about 5°C. It's thought to be the coldest Grand Prix ever held. Gilles Villeneuve, a local who had made his name racing snowmobiles, won it. It was his first win, and the first by any Canadian.",
"In 1999 the wall at the last chicane caught three world champions in one race: Damon Hill, Michael Schumacher and Gilles's son Jacques. It has been the Wall of Champions ever since."
],
[
"The moments",
"Lewis Hamilton took his first pole here in 2007, then his first win. The safety car came out four times. Robert Kubica had a huge crash and missed the next race, and his stand-in was a teenager called Sebastian Vettel.",
"Jenson Button's win in 2011 took four hours, four minutes and 39 seconds, including a two-hour wait for the rain. He was last after 37 laps. He took the lead on the final lap, when Vettel ran wide.",
"The island also has groundhogs, and they don't look before they cross. Anthony Davidson hit one in 2007, Romain Grosjean in 2018 and Hamilton in 2025."
]
],
"talk": "The longest race in F1 history was won by the driver who was running last at more than half distance."
},
"Istanbul Park": {
"figures": [
[
"First F1 race",
"2005"
],
[
"Length",
"5.338 km"
],
[
"Corners",
"14"
],
[
"First F1 winner",
"Kimi Räikkönen"
]
],
"sectors": [
[
"The place",
"Istanbul is a city on two continents. The Bosphorus runs through the middle, with Europe on one side and Asia on the other. More than 15 million people live here, and the circuit is out on the Asian side.",
"It began as Byzantium, then became Constantinople in about AD 330. It only officially became Istanbul in 1930. The name is thought to come from Greek words meaning \"to the city\"."
],
[
"The circuit",
"Hermann Tilke designed it. The plan was for the cars to go clockwise, like at most tracks. Then he decided it would be harder the other way round, so they turned it about.",
"Its famous corner is Turn 8, one long, very fast left-hander with four separate apexes. It's very hard on drivers and tyres. Some people call it Diabolica.",
"Juan Pablo Montoya set the race lap record in 2005, the first year F1 came. It still stands."
],
[
"The moments",
"Felipe Massa won here three years running, from 2006 to 2008. In 2006 Fernando Alonso beat Michael Schumacher to second place by inches.",
"In 2010 the two Red Bulls were fighting for the lead when Sebastian Vettel and Mark Webber drove into each other. People still argue about whose fault it was. Lewis Hamilton won.",
"F1 left after 2011, then came back in 2020 because of Covid. The track had a new surface that was only two weeks old, and with rain on top it was like driving on oil. Lance Stroll took his first pole.",
"Hamilton started sixth. He changed tyres once, and wore that set almost smooth. When the team offered him new ones near the end, he said no. He won by half a minute, and it gave him his seventh title, level with Schumacher. His team-mate, Valtteri Bottas, spun six times.",
"F1 is due back in 2027."
]
],
"talk": "Lewis Hamilton won his seventh title at Istanbul on tyres that were nearly bald."
},
"Suzuka": {
"figures": [
[
"Opened",
"1962"
],
[
"Length",
"5.807 km"
],
[
"Corners",
"18"
],
[
"First F1 race",
"1987"
]
],
"sectors": [
[
"The place",
"Suzuka is a city on Ise Bay, in central Japan. Its traditional craft is cutting paper stencils by hand, used to print the patterns on kimonos. People here have been doing it for more than 1,000 years.",
"One local craftsman, Kenji Tanaka, now uses the same method to make paper models of F1 cars, and gives some of them to the drivers.",
"The big wheel you see behind the track belongs to the circuit's own theme park. Honda studied Disneyland before building it, and opened the first part in 1963. From the top, about 50 metres up, you can see the whole way to the bay."
],
[
"The circuit",
"In 1959 Soichiro Honda said he wanted a place to go racing. The first plan, drawn the next year, had the track crossing over itself three times. Costs were rising, so it was cut to one. That single bridge makes Suzuka the only figure of eight in F1.",
"Dutchman John Hugenholtz designed it. He also ran Zandvoort for 25 years.",
"The Degner corners are named after Ernst Degner, a motorcycle racer who escaped from East Germany in 1961 while his family were smuggled out hidden in a car. He won Suzuki its first world title a year later, and crashed heavily here soon after the track opened."
],
[
"The moments",
"Ayrton Senna and Alain Prost settled two titles by colliding here. In 1989 they tangled at the chicane and Prost was champion. In 1990 they crashed at the first corner, seconds into the race, and it was Senna's turn.",
"In 2005 Kimi Räikkönen started 17th. He took the lead on the very last lap, going round the outside of Giancarlo Fisichella at the first corner.",
"Max Verstappen won his second title here in 2022 without realising. Rain had cut the race short, even his own team weren't sure how many points it was worth, and he only found out after he'd got out of the car."
]
],
"talk": "Before building Suzuka, Honda's team toured Europe's circuits and prised up bits of the road surface with shoehorns to take home."
},
"Enstone": {
"figures": [
[
"Team moved in",
"1992"
],
[
"Drivers' titles",
"4"
],
[
"Constructors' titles",
"3"
],
[
"First win as Alpine",
"Hungary 2021"
]
],
"sectors": [
[
"The place",
"Enstone is a small Oxfordshire village. Its name probably means \"Enna's stone\", and there are still some very old stones here. The Hoar Stone is what's left of a tomb built in prehistoric times.",
"It was putting on a show long before F1. In 1636 King Charles I and Queen Henrietta Maria came to see Thomas Bushell's water garden. A hermit rose out of the ground to make a speech, and two jets of rose-coloured water each held up a golden ball. The King took one, and found a tiny ivory portrait of the Queen inside."
],
[
"The factory",
"The F1 factory sits in an old quarry. Later the site made concrete garages and bunkers, and it was derelict when Benetton bought it. The team moved in for the 1992 season.",
"The name on the door keeps changing. It has been Benetton, Renault, Lotus, Renault again and, since 2021, Alpine. It's the same team underneath, which is why fans call it Team Enstone.",
"For years the cars were built here and the engines in France. That ended after 2025, when Renault stopped making F1 engines and Alpine switched to Mercedes."
],
[
"The moments",
"Michael Schumacher took his first win in 1992, the year the team arrived, and was champion with Benetton in 1994 and 1995. Fernando Alonso won two more titles with Renault, in 2005 and 2006.",
"The Lotus years gave F1 one of its best radio messages. Kimi Räikkönen was leading in Abu Dhabi in 2012 when his engineer offered some advice. \"Just leave me alone, I know what I'm doing,\" he said, and he won.",
"Alpine's first win was a surprise. Esteban Ocon started eighth in Hungary in 2021 and came through the chaos of a first-lap pile-up. His teammate, Alonso, held up a much faster Lewis Hamilton for around ten laps to help keep him clear."
]
],
"talk": "The factory behind four drivers' titles was once a yard that made concrete garages."
},
"Oviedo": {
"figures": [
[
"Alonso born",
"1981"
],
[
"F1 titles",
"2005 and 2006"
],
[
"First F1 win",
"Hungary 2003"
],
[
"Le Mans wins",
"2018 and 2019"
]
],
"sectors": [
[
"The place",
"Oviedo is the capital of Asturias, a green and rainy part of northern Spain.",
"On the hill above the city is Santa María del Naranco, built as a palace for King Ramiro I in the 9th century. It later became a church, and it's now a World Heritage Site.",
"One of the most famous walks in the world started here too. King Alfonso II is said to have gone on foot from Oviedo to Santiago de Compostela in the 9th century, and people still follow his route."
],
[
"The driver",
"Fernando Alonso's father worked in a factory making explosives for mines, and raced karts for fun. He built a little pedal kart for his daughter, Lorena. She wasn't interested, so Fernando had it. He was three.",
"The family couldn't afford wet tyres. In a place where it rains this much, that meant learning to race on a soaking track with the wrong ones.",
"His cars and trophies are now in his own museum just outside the city. Next door is a kart track that can be laid out 29 different ways."
],
[
"The moments",
"Alonso won in Hungary in 2003, aged 22. He was the first Spanish winner in F1 and, at the time, the youngest from any country. On the way he lapped Michael Schumacher.",
"Two years later he became the youngest champion there had been, and ended a run of five titles for Schumacher and Ferrari.",
"Then he went looking for other races to win. He has won Le Mans twice and Monaco twice. Add the Indianapolis 500 and he'd have motorsport's Triple Crown, which only Graham Hill has ever completed."
]
],
"talk": "As a small boy, Alonso told everyone he'd won his kart races, whether he had or not."
},
"Monza": {
"figures": [
[
"Opened",
"1922"
],
[
"Length",
"5.793 km"
],
[
"Corners",
"11"
],
[
"First F1 race",
"1950"
]
],
"sectors": [
[
"The place",
"Monza is just outside Milan, and the track is inside a royal park. Napoleon's stepson, Eugène de Beauharnais, had the park laid out between 1805 and 1808. It's the largest walled park in Europe, about twice the size of Central Park in New York.",
"The trees nearly stopped the circuit being built. The first plan was for a 14 km lap, but there was such a row about cutting them down that it was trimmed to 10."
],
[
"The circuit",
"Once work got going, 3,500 workers finished the job in 110 days in the summer of 1922. Only Brooklands and Indianapolis had built permanent international circuits before it.",
"Half hidden in the woods are the remains of a steep banked oval. F1 cars last raced on it in 1961. It has since been restored, and a rally still uses it once a year.",
"Speed has always had a cost here. More than 50 drivers and 35 spectators have lost their lives at Monza over the past century."
],
[
"The moments",
"The 1971 race had the closest finish in F1 history. Peter Gethin beat Ronnie Peterson by a hundredth of a second, and it was the only Grand Prix he ever won.",
"The small team from Faenza has pulled off two shocks here, first with Sebastian Vettel in 2008 and then with Pierre Gasly in 2020.",
"In 2026 Kimi Antonelli started 19th and won. No Italian had won the Italian Grand Prix since Ludovico Scarfiotti, 60 years earlier."
]
],
"talk": "In 1971 the first five cars crossed the line at Monza within 0.61 seconds of each other."
},
"Monaco": {
"figures": [
[
"First race",
"1929"
],
[
"Length",
"3.337 km"
],
[
"Corners",
"19"
],
[
"Slowest corner",
"About 48 km/h"
]
],
"sectors": [
[
"The place",
"Monaco was already known for the Monte Carlo Rally, but that ran mostly on other countries' roads. Antony Noghès, who had helped to start the rally, wanted a race inside Monaco itself. It's a tiny place. He walked the streets and decided there was only one possible route.",
"The first race was held in April 1929, and a driver who entered simply as \"Williams\" won it in a Bugatti. The last corner is now named after Noghès."
],
[
"The circuit",
"These are ordinary streets for most of the year. It takes six weeks to put up the barriers and stands, and another three to take them away.",
"The lap climbs steeply to Casino Square, then drops to the slowest corner in F1, a hairpin outside a hotel. Next comes a tunnel, where drivers go from bright sun into the dark and back out again at full speed.",
"Some corners are named after everyday places. Tabac had a tobacco shop on it, and La Rascasse is a bar named after a fish. The swimming pool section goes round a real pool.",
"Much of the route is still the one Noghès picked. It's also the shortest race of the year, at about 260 km."
],
[
"The moments",
"Two drivers have ended up in the harbour, Alberto Ascari in 1955 and Paul Hawkins ten years later. Both got out safely.",
"Ayrton Senna won here six times, more than anyone else. The strangest race was in 1996, when Olivier Panis started 14th and won. Only three cars were still running at the end.",
"Charles Leclerc won his home race in 2024. He was the first driver from Monaco to do it since Louis Chiron in 1931."
]
],
"talk": "Nelson Piquet said racing at Monaco was like riding a bicycle around your living room."
},
"Spa-Francorchamps": {
"figures": [
[
"First race",
"1921"
],
[
"Length",
"7.004 km"
],
[
"Corners",
"19"
],
[
"Steepest climb",
"About 17%"
]
],
"sectors": [
[
"The place",
"The nearby town of Spa is where the word \"spa\" comes from. People have been coming for its mineral water since the 1500s. The Russian Tsar Peter the Great came in 1717 and went home cured. It's now part of a World Heritage Site.",
"This is the Ardennes, a region of hills and forest where the weather changes quickly. It can be raining at one end of the lap and dry at the other.",
"The little stream called Eau Rouge was the border between Belgium and Germany until 1920. There was a customs post beside it, right where the track now runs."
],
[
"The circuit",
"A newspaper boss, Jules de Thier, wanted to bring back a race named after his paper. In 1920 he and two friends picked a triangle of public roads between Francorchamps, Malmedy and Stavelot. It was about 15 km round, twice as long as today's lap.",
"The famous climb came in 1939. The road used to turn back on itself at the old customs post, so they cut the corner off and sent the cars straight up the hill. That's Raidillon."
],
[
"The moments",
"Michael Schumacher raced in F1 for the first time here in 1991, won for the first time here a year later, and sealed his seventh title here too.",
"In 1998 a huge pile-up in the rain took out about a dozen cars on the first lap. Schumacher later ran into the back of David Coulthard in the spray, and Damon Hill gave the Jordan team its first win.",
"In 2021 it rained so hard that the cars only went round behind the safety car. The result was taken after a single lap, the shortest race in F1 history, and the drivers got half points."
]
],
"talk": "The first car race planned at Spa, in 1921, was called off because only one driver entered. They raced motorbikes instead."
},
"Interlagos": {
"figures": [
[
"Opened",
"1940"
],
[
"Length",
"4.309 km"
],
[
"Corners",
"15"
],
[
"Direction",
"Anticlockwise"
]
],
"sectors": [
[
"The place",
"Interlagos means \"between the lakes\". The circuit is in the south of São Paulo, between two big reservoirs. A French town planner said the place reminded him of Interlaken in Switzerland, and the name was borrowed from there.",
"It was supposed to be a housing estate. A property company started planning a smart new suburb here in 1926, with a race track as one of the attractions. Then came the crash of 1929. The suburb stalled, and the track finally opened in 1940."
],
[
"The circuit",
"Its official name is the Autódromo José Carlos Pace. Pace, from São Paulo, won his only Grand Prix here in 1975, with Emerson Fittipaldi second. He died in a plane crash two years later.",
"The corners have wonderful names. There's the Horseshoe and the Duck's Bill, named after their shapes. The Little Pine Tree had a pine that drivers used as a landmark.",
"The Little Orange isn't about fruit. \"Orange\" was slang for a beginner, and beginners often got that corner wrong.",
"Then there's the Senna S. Ayrton Senna suggested it himself when the track was rebuilt."
],
[
"The moments",
"In 2008 Felipe Massa won his home race, and Ferrari began celebrating the title. Then Lewis Hamilton passed Timo Glock in the last few corners to finish fifth, which was just enough. He took the title by one point.",
"Ayrton Senna won here for the first time in 1991 with his gearbox stuck in sixth. He was so worn out that he passed out after the race.",
"The 2003 race was stopped after a crash in the rain, and Kimi Räikkönen was named the winner. Six days later the timing was checked again, and the win went to Giancarlo Fisichella."
]
],
"talk": "In 2008 Felipe Massa crossed the line as world champion. It lasted about 39 seconds."
},
"Marina Bay": {
"figures": [
[
"First F1 race",
"2008"
],
[
"Length",
"4.927 km"
],
[
"Corners",
"19"
],
[
"First winner",
"Fernando Alonso"
]
],
"sectors": [
[
"The place",
"Singapore had a Grand Prix long before F1 came. The first was in 1961, on public roads at Thomson Road, as part of a campaign to bring in tourists. It was dangerous, and it stopped after 1973.",
"The race came back 35 years later on the streets around Marina Bay. The lap goes past some of the city's best-known hotels and buildings.",
"The city's monitor lizards sometimes join in. One strolled across the track in front of Max Verstappen during practice in 2016."
],
[
"The circuit",
"This was F1's first night race. About 1,500 lights line the track, and they're roughly four times brighter than the ones at a sports stadium.",
"Being dark doesn't make it cool. It's so hot and humid that a driver can sweat out up to four kilos during the race.",
"The lap got quicker in 2023, when four fiddly corners were replaced by one long straight."
],
[
"The moments",
"The first race here turned into a scandal. Fernando Alonso won from 15th after his Renault teammate, Nelson Piquet Jr, crashed and brought out the safety car at just the right time. A year later it came out that Piquet had been told to crash.",
"Felipe Massa had been leading that night, until his team waved him out of the pits with the fuel hose still attached. He finished 13th. At the end of the year he lost the title by one point.",
"In 2010 Heikki Kovalainen's car caught fire near the end. He decided it wasn't safe to bring it into the pits, so he parked on the main straight, took a fire extinguisher from the Williams team, and put it out himself."
]
],
"talk": "When Max Verstappen reported a giant lizard on the track in 2016, his engineer asked if he'd come face to face with Godzilla."
},
"Albert Park": {
"figures": [
[
"First F1 race",
"1996"
],
[
"Length",
"5.278 km"
],
[
"Corners",
"14"
],
[
"First F1 winner",
"Damon Hill"
]
],
"sectors": [
[
"The place",
"Albert Park is a public park just south of the centre of Melbourne, named after Queen Victoria's husband. The track loops round its lake.",
"The lake was once a salt lagoon in the middle of a swamp, and was turned into a proper lake in the 1800s. Since then the park has been a rubbish tip and an army camp. Today it's known for its black swans."
],
[
"The circuit",
"There was racing here in the 1950s. Stirling Moss won the Australian Grand Prix on these roads in 1956, the year of the Melbourne Olympics. Back then they went round the other way. Local people objected, the racing stopped in 1958, and the park was quiet for nearly 40 years.",
"Then Melbourne took the race from Adelaide. There were protests again, some of them about the trees being cut down, but the first race in 1996 drew around 400,000 people over the weekend.",
"In 2022 it was made faster. Two corners were taken out and several others were widened to help drivers overtake."
],
[
"The moments",
"The first race here, in 1996, saw Martin Brundle's car barrel-roll through the air. He walked away unhurt and took the spare car for the restart.",
"In 2002 Mark Webber finished fifth in his first F1 race, in a Minardi. He and his boss got up on the podium afterwards to celebrate, and were fined for it.",
"Brawn GP finished first and second here in 2009, in the first race the team ever entered. Jenson Button won it, and went on to be champion."
]
],
"talk": "For most of the year you can drive most of this lap yourself. The speed limit is 40 km/h."
},
"Baku City Circuit": {
"figures": [
[
"First F1 race",
"2016"
],
[
"Length",
"6.003 km"
],
[
"Corners",
"20"
],
[
"Narrowest point",
"7.6 metres"
]
],
"sectors": [
[
"The place",
"Baku, on the Caspian Sea, is the lowest capital city in the world. It's 28 metres below sea level. It's also known as the City of Winds.",
"It was built on oil. In the early 1900s about half of all the oil sold around the world came from here.",
"The old walled city in the middle has landmarks from the 12th century or earlier, and it's a World Heritage Site. The track runs right round it."
],
[
"The circuit",
"It's really two circuits in one. The first is the climb past the old city walls and the Maiden Tower. At its tightest the road is only 7.6 metres wide.",
"The second is a flat-out blast of more than two kilometres along the seafront. Valtteri Bottas's team measured him at 378 km/h there in 2016, one of the highest speeds ever claimed for an F1 car."
],
[
"The moments",
"The 2017 race had everything. Sebastian Vettel drove into Lewis Hamilton behind the safety car, Hamilton lost the lead because his headrest came loose, and Daniel Ricciardo won after running 17th.",
"Lance Stroll finished third that day, aged 18. He lost second place to Bottas right at the line, by a tenth of a second.",
"In 2018 the two Red Bulls crashed into each other. Valtteri Bottas looked certain to win, until a tyre burst with two laps to go.",
"It was Max Verstappen's turn in 2021, when a tyre failed five laps from the end. Hamilton had a chance to take over at the restart, but locked his brakes and went straight on. Sergio Pérez won."
]
],
"talk": "Qualifying in Baku in 2025 was stopped six times for crashes and other trouble, which is a record."
},
"Yas Marina": {
"figures": [
[
"First F1 race",
"2009"
],
[
"Length",
"5.281 km"
],
[
"Corners",
"16"
],
[
"First winner",
"Sebastian Vettel"
]
],
"sectors": [
[
"The place",
"Yas Island is largely man-made. Work started in 2006, and the island now covers about 25 square km, with hotels, theme parks and the circuit. It's named after the Bani Yas, a local tribe.",
"One of its theme parks belongs to Ferrari. The roller coaster there, Formula Rossa, reaches 240 km/h, so fast that riders are given goggles. It was the fastest in the world when it opened in 2010."
],
[
"The circuit",
"The first race here, in 2009, was the first in F1 to start in daylight and finish in the dark. It still begins as the sun goes down.",
"Two things make it stand out. A hotel is built right across the track, so the cars race underneath it. The way out of the pits is a tunnel that dips below the circuit and comes up on the other side.",
"In 2021 several corners were opened up to make overtaking easier."
],
[
"The moments",
"Four drivers could still have won the title when they arrived here in 2010, the only time that has happened. Sebastian Vettel started the day 15 points behind. He won the race, and with it became the youngest champion F1 had seen.",
"In 2016 Nico Rosberg finished second behind Lewis Hamilton to take his only title. He retired a week later.",
"The 2021 season came down to the last lap. After a late safety car, Max Verstappen passed Hamilton on fresher tyres to win his first title. People still argue about how that restart was handled."
]
],
"talk": "Before the last race of 2021, Verstappen and Hamilton had exactly the same number of points: 369.5 each."
},
"the Las Vegas Strip Circuit": {
"figures": [
[
"First race",
"2023"
],
[
"Length",
"6.201 km"
],
[
"Corners",
"17"
],
[
"First winner",
"Max Verstappen"
]
],
"sectors": [
[
"The place",
"The Las Vegas Strip isn't actually in the city of Las Vegas. It's just outside the limits, in a place called Paradise. In 1950 the mayor tried to bring it into the city so that he could tax it. The casino owners got Paradise set up as a separate town to stop him.",
"The first casino resort on the Strip, El Rancho Vegas, opened in 1941, with a neon windmill on top to catch the eye of passing drivers. The windmill was a fake. It hid the air conditioning.",
"One of the newest sights is the Sphere, a giant round arena. It opened in 2023, a couple of months before the first race here."
],
[
"The circuit",
"The lap goes along the Strip past the famous hotels and curls around the Sphere. The race is held at night.",
"F1 paid 240 million dollars for a car park near the Strip, and built the pits on it.",
"The first practice session in 2023 had to be abandoned. Carlos Sainz hit a loose metal cover in the road, which badly damaged his Ferrari. The next session started so late that it ran on into the early hours, and Sainz was given a grid penalty for the new parts he needed."
],
[
"The moments",
"F1 had been here before. In 1981 and 1982 the season ended in the car park of the Caesars Palace hotel, on a track with 14 corners.",
"Nelson Piquet won his first title there in 1981 by finishing fifth. It was so hot that he needed about 15 minutes to recover after the race. Keke Rosberg was crowned there the next year.",
"Max Verstappen won the first race on the new circuit in 2023. A year later he came back and sealed his fourth title here."
]
],
"talk": "F1's first races in Las Vegas were held in a hotel car park."
},
"Maranello": {
"figures": [
[
"Team founded",
"1929"
],
[
"Moved here",
"1940s"
],
[
"First F1 win",
"Silverstone 1951"
],
[
"Test track",
"Fiorano, 1972"
]
],
"sectors": [
[
"The place",
"Maranello is a small town about 16 km south of Modena, where the flat plain meets the first hills.",
"When a Ferrari wins a race, the bells of the parish church are rung. After a win in 2022 the mayor said it was about community, not faith. His only advice was to get outside and join in."
],
[
"The team",
"Enzo Ferrari started his racing team in November 1929. To begin with it didn't make cars at all. It ran Alfa Romeos for wealthy amateurs who wanted to go racing.",
"During the Second World War he moved his workshops here from Modena, partly because he was afraid Modena would be bombed. The new factory was laid out a bit like a local farmhouse.",
"The prancing horse is said to come from the plane of Francesco Baracca, an Italian First World War pilot. Ferrari said Baracca's mother told him it would bring good luck. Some historians doubt it.",
"One of the factory's best-known buildings is its wind tunnel, designed by the architect Renzo Piano."
],
[
"The moments",
"Ferrari is the only team to have raced in every season of the F1 World Championship.",
"Its first win came at Silverstone in 1951. José Froilán González beat Juan Manuel Fangio's Alfa Romeo by 51 seconds. Enzo had run Alfa Romeo's racing team before the war, so he was beating his old employers.",
"Ferrari opened its own test track beside the factory in 1972. It's called Fiorano. It's about 3 km long and shaped like a figure of eight, and it can be soaked with water, so the cars can practise in the wet on a dry day.",
"Enzo kept a white farmhouse next to it, with a red door and shutters. He watched his F1 cars go round from there until he died in 1988.",
"There's also a museum in the town, so you can see the cars without having to buy one."
]
],
"talk": "In Maranello, the church bells ring when Ferrari wins."
},
"Woking": {
"figures": [
[
"Team founded",
"1963"
],
[
"First F1 win",
"Belgium 1968"
],
[
"This building opened",
"2004"
],
[
"Best season",
"15 wins out of 16"
]
],
"sectors": [
[
"The place",
"In The War of the Worlds, the Martians land just outside Woking and flatten the town. H. G. Wells was living here when he wrote it, and rode his bicycle round the area picking out places for them to destroy. The sandpit where they land is real. It's on Horsell Common.",
"There's now a seven-metre steel Martian in the town centre.",
"Woking has some real firsts too. Britain's first purpose-built crematorium is here. The first legal cremation in the country took place there in 1885. The country's first purpose-built mosque opened here four years later."
],
[
"The team",
"Racing driver Bruce McLaren came from New Zealand. He started the team in 1963, in a rented workshop in New Malden. In 1970 he was killed testing one of his own cars at Goodwood. The team carried on under his name.",
"The McLaren Technology Centre was designed by Norman Foster, who also did the Gherkin in London. The Queen opened it in 2004.",
"The lake outside isn't just for show. Its water is used to cool the building and take the heat away from the wind tunnel.",
"The building stands on the site of an old ostrich farm. The brief to the architects is said to have been \"10% Disney, 90% NASA\", and around 100,000 trees and shrubs were planted around it."
],
[
"The moments",
"The team's first Grand Prix win came in Belgium in 1968, and Bruce McLaren was driving the car himself.",
"In 1988 Ayrton Senna and Alain Prost won 15 of the 16 races between them.",
"After some lean years, McLaren won the constructors' title in 2024 and again in 2025. Lando Norris was drivers' champion in 2025.",
"The building has had a film career as well. It was a spaceport in the Star Wars series Andor, and the headquarters of Brad Pitt's team in the film F1."
]
],
"talk": "McLaren's headquarters has played a spaceport in the Star Wars series Andor."
},
"Milton Keynes": {
"figures": [
[
"Team bought",
"2004"
],
[
"Price",
"One US dollar"
],
[
"First F1 win",
"China 2009"
],
[
"First title",
"2010"
]
],
"sectors": [
[
"The place",
"Milton Keynes only became a town in 1967. It was planned from scratch on a grid of wide roads, and it has about 130 roundabouts. It officially became a city in 2022.",
"It's also famous for its concrete cows. A Canadian artist, Liz Leyh, made them in 1978 out of scrap, with help from local schoolchildren.",
"In the Second World War thousands of people worked in secret here at Bletchley Park, reading enemy messages. One of the machines they used was Colossus, an early electronic computer."
],
[
"The team",
"The team began as Stewart Grand Prix, which first raced in 1997. Ford bought it and turned it into Jaguar.",
"In 2004 Ford sold the team to Red Bull for a single dollar, as long as the drinks company promised to spend hundreds of millions on it."
],
[
"The moments",
"Red Bull put Christian Horner in charge at just 31. The first podium came at Monaco in 2006, when David Coulthard finished third.",
"The first win came in China in 2009, when Sebastian Vettel finished ahead of his team-mate, Mark Webber.",
"Red Bull has since started building its own engines here. The project began with five people in a small office. The first of its engines raced in 2026, with help from Ford, the company that had sold Red Bull the team.",
"Red Bull has since started building its own engines here. The first of them raced in 2026, with help from Ford, the company that had sold it the team."
]
],
"talk": "Red Bull bought its F1 team from Ford for one dollar."
},
"Brackley": {
"figures": [
[
"Raced as BAR",
"From 1999"
],
[
"Honda",
"2006 to 2008"
],
[
"Brawn GP",
"2009"
],
[
"Mercedes",
"From 2010"
]
],
"sectors": [
[
"The place",
"Brackley is a small market town in Northamptonshire that grew rich on wool and lace. Silverstone is not far away.",
"It nearly had a bigger place in history. In 1215 the rebel barons met King John's men here, before he agreed to Magna Carta at Runnymede.",
"It was a sporting town early on, too. Richard I allowed knights' tournaments at just five places in England, and Brackley was one of them.",
"For a long time its market was held on a Sunday. That was changed in 1218."
],
[
"The team",
"This team has had a lot of names. It goes back to Ken Tyrrell, who started out in a shed in Surrey, and whose driver Jackie Stewart was champion in 1971 and 1973. A tobacco company bought Tyrrell and turned it into BAR, based here. BAR became Honda, then Brawn, then Mercedes.",
"The strangest chapter came after 2008, when Honda pulled out. The team's boss, Ross Brawn, bought it for one pound. Its entry was approved 12 days before the first race.",
"The cars are built here, but the engines come from another Mercedes factory in Brixworth, also in Northamptonshire."
],
[
"The moments",
"Brawn finished first and second in that first race, in Australia in 2009. Jenson Button won six of the first seven and was champion, and Brawn won the team title too. Then Mercedes bought it, and the name Brawn was gone after a single season.",
"As Mercedes, the team won eight constructors' titles in a row, from 2014 to 2021. Lewis Hamilton won six of his titles here.",
"In 2026 Kimi Antonelli, aged 20, gave the team another champion."
]
],
"talk": "The team that won both F1 titles in 2009 had been bought for £1 that March."
},
"Grove": {
"figures": [
[
"Team started",
"1977"
],
[
"First F1 win",
"Silverstone 1979"
],
[
"Constructors' titles",
"9"
],
[
"Moved to Grove",
"1996"
]
],
"sectors": [
[
"The place",
"Grove is a village in Oxfordshire, about 20 km from Oxford. The factory is beside the Great Western Railway.",
"It's in a part of England nicknamed Motorsport Valley, because so many racing teams are based close together. Silverstone is less than an hour away."
],
[
"The team",
"Frank Williams and engineer Patrick Head set the team up in 1977 in an old carpet warehouse in Didcot. By the 1990s they had run out of space, so they moved here in 1996.",
"The team even took its wind tunnel along, moving it to Grove piece by piece.",
"The tunnel worked here for almost 30 years before it was switched off for the last time in 2025.",
"Williams isn't afraid of an odd idea. In the early 1980s it built an F1 car with six wheels, four of them at the back. The big rear tyres of the day caused a lot of drag, and this was a way to use smaller ones. It was banned before it could race.",
"One of its engineers says that Jacques Laffite, who did most of the testing, loved it and forgot it had six wheels."
],
[
"The moments",
"Clay Regazzoni gave Williams its first win, at Silverstone in 1979.",
"Between 1980 and 1997 the team won nine constructors' titles and seven drivers' titles.",
"Pastor Maldonado was a surprise winner in Spain in 2012. A few days later a garden about the team won gold at the Chelsea Flower Show. It had a full-size F1 car and four pit crew, all made out of hedge. They'd taken three years to grow.",
"The Williams family sold the team in 2020, but the new owners kept the name."
]
],
"talk": "Williams once built an F1 car with six wheels. It was banned before it could race."
},
"Faenza": {
"figures": [
[
"Minardi founded",
"1979"
],
[
"First F1 season",
"1985"
],
[
"First win",
"Monza 2008"
],
[
"Second win",
"Monza 2020"
]
],
"sectors": [
[
"The place",
"Faenza has been famous for its painted pottery for hundreds of years. The French and English word \"faience\", for that kind of glazed pottery, comes from the town's name.",
"There's a big international ceramics museum here, which includes pieces by Picasso and Matisse. Every June riders from the town's five districts compete in a medieval-style joust."
],
[
"The team",
"This began as Minardi, started by Giancarlo Minardi in 1979. It raced in F1 for 21 seasons, never had much money and never finished on the podium. Fans loved it anyway.",
"Minardi had a good eye for drivers. Fernando Alonso and Mark Webber both started their F1 careers here.",
"Red Bull bought the team in 2005 to bring on its young drivers. It has been Toro Rosso, AlphaTauri and now Racing Bulls.",
"At the time, fans signed a petition asking for the Minardi name to be kept. It wasn't, but the team stayed in Faenza."
],
[
"The moments",
"Webber's debut is still a favourite story. In Melbourne in 2002, at his home race, he finished fifth in a Minardi.",
"In 2008 a 21-year-old Sebastian Vettel won in the rain at Monza. He was the youngest winner F1 had ever had, and he'd done it before the main Red Bull team had won a race.",
"Twelve years later Pierre Gasly won there as well, the first win of his career.",
"Vettel, Daniel Ricciardo, Carlos Sainz and Max Verstappen all drove for this team before moving on to bigger ones. Verstappen was 17 when he started his first race for it, in 2015.",
"In 2025 it had another day to remember, when Isack Hadjar finished third in the Netherlands in his first season."
]
],
"talk": "In 21 seasons, Minardi scored just 38 points. That was the whole team, from 1985 to 2005."
},
"Kannapolis": {
"figures": [
[
"Team founded",
"2014"
],
[
"First F1 race",
"2016"
],
[
"First result",
"6th"
],
[
"First pole",
"Brazil 2022"
]
],
"sectors": [
[
"The place",
"Kannapolis is a mill town near Charlotte, in North Carolina. A cotton boss called James Cannon bought the land in 1906 and built the lot: the mill, the houses and the school. Cannon Mills was once the biggest towel maker in the world. It closed in 2003.",
"This is stock car country. Dale Earnhardt, who won seven NASCAR titles, came from here. There's a bronze statue of him in the middle of town, in jeans and cowboy boots instead of a racing suit."
],
[
"The team",
"Gene Haas already had a NASCAR team when he set up the F1 one in 2014. It was the first American team to race in F1 for 30 years.",
"It works in an unusual way. The headquarters is here, but there's another base in Banbury in England, and a design office in Italy. From the start it has bought the parts it's allowed to from Ferrari.",
"So it's a team with three homes, in three countries, on two sides of the Atlantic."
],
[
"The moments",
"Romain Grosjean finished sixth in the team's very first race, in Australia in 2016. No American team had ever scored points on its debut.",
"In 2022 Kevin Magnussen put a Haas on pole in Brazil. It was wet, and the session was stopped with him on top.",
"For its first eight seasons the team was run by Guenther Steiner, who became a star of the Netflix series Drive to Survive.",
"Haas is still one of the smaller teams, so its good days stand out. Oliver Bearman finished fourth in Mexico in 2025, as high as any Haas had finished."
]
],
"talk": "The home of the Haas F1 team used to be famous for making towels."
},
"Hinwil": {
"figures": [
[
"First Sauber car",
"1970"
],
[
"First F1 race",
"1993"
],
[
"Only win as BMW Sauber",
"Canada 2008"
],
[
"Became Audi",
"2026"
]
],
"sectors": [
[
"The place",
"Hinwil is a village of about 11,000 people in the hills near Zurich. It's an old place. The first written record of it is from the year 745.",
"Today it's an unlikely home for an F1 team, with its own wind tunnel.",
"It sits on the side of a mountain called the Bachtel."
],
[
"The team",
"Peter Sauber was a 27-year-old electrician when he built his first racing car, the C1, in his parents' cellar. It won the Swiss championship in 1970.",
"The C stands for Christiane, his wife. The team's cars carried it in their names for decades.",
"Peter Sauber's family business was in traffic lights, which is a funny place to start if you want to go fast.",
"The team opened its own wind tunnel in 2004. It was run as BMW Sauber from 2006 to 2009, then went back to being Sauber."
],
[
"The moments",
"Sauber was a big name in sports cars before F1. With Mercedes engines, its cars finished first and second at Le Mans in 1989. It moved up to F1 in 1993, and finished fifth in its very first race.",
"Its one win in F1 came in Canada in 2008, when it was BMW Sauber. Robert Kubica won, with his team-mate Nick Heidfeld second. A year earlier Kubica had survived a huge crash at the same track.",
"In 2025, the last season before it became Audi, Nico Hülkenberg finished third at Silverstone after starting 19th. It was his 239th Grand Prix, and the first time he'd ever finished on the podium."
]
],
"talk": "One of F1's longest-running teams started in the cellar of a family house."
},
"Merano": {
"figures": [
[
"Steiner born",
"1965"
],
[
"Haas boss",
"2016 to 2023"
],
[
"Languages",
"Italian and German"
],
[
"Part of Italy since",
"After WWI"
]
],
"sectors": [
[
"The place",
"Merano is a spa town in the Alps. It was in Austria until after the First World War, and both German and Italian are still everyday languages here.",
"Its mild weather made it fashionable in the 1800s. Empress Elisabeth of Austria, known as Sisi, came in 1870 with two of her daughters, hoping it would do the younger one good. She brought a court of 102 people. There's a park named after her.",
"The town has its own Gran Premio, but it's for horses. It's a famous steeplechase, first run in 1935 and held every September."
],
[
"The person",
"Guenther Steiner is a butcher's son. He started out as a mechanic in a rally team, and worked his way up to director of engineering at Ford's World Rally team.",
"In F1 he had a year running Jaguar, after a dinner with Niki Lauda. When Red Bull bought that team he came back to work for it.",
"Red Bull then sent him to America to help set up its NASCAR team. He stayed, and started a business making carbon fibre parts."
],
[
"The moments",
"The idea for the Haas F1 team was Steiner's. He took it to Gene Haas, who already ran a NASCAR team, and talked him into it.",
"They finished sixth in their first race in 2016.",
"Steiner's time there ended after the 2023 season. By then Drive to Survive had made him one of the best-known people in F1. In 2025 he led a group that bought a MotoGP team."
]
],
"talk": "Guenther Steiner grew up in an Italian town where a lot of people speak German at home."
},
"Leamington Spa": {
"figures": [
[
"Horner born",
"1973"
],
[
"Team boss at",
"31"
],
[
"Drivers' titles",
"8"
],
[
"Constructors' titles",
"6"
]
],
"sectors": [
[
"The place",
"People came to Leamington to drink the water, which was supposed to be good for you. When trade began to drop off, the town asked the new Queen, Victoria, for help. In 1838 she let it call itself Royal Leamington Spa.",
"The world's first lawn tennis club was started here in 1872, a few years before Wimbledon took up the game.",
"These days the area makes video games. There are so many studios that it's been nicknamed Silicon Spa.",
"There's a slope down to the river that's known as the Elephant Walk. The story is that circus elephants were washed there. It may not be true. The official record from 1882 only mentions horses and cattle."
],
[
"The person",
"Christian Horner wanted to be a racing driver. In 1997 he borrowed money, bought a car and set up his own team, Arden, with himself at the wheel.",
"Money was tight. The team worked out of a shed in Norfolk, and he bought a trailer from an Austrian called Helmut Marko. Years later the two of them would work together at Red Bull.",
"He gave up after Juan Pablo Montoya came past him into a corner in testing in 1998. He knew straight away that he could never drive like that. From then on he ran the team instead."
],
[
"The moments",
"Red Bull made him its team principal in January 2005, eight weeks before the first race. He was the youngest in F1.",
"Over the next 20 years Red Bull won eight drivers' titles, four each for Sebastian Vettel and Max Verstappen, and six constructors' titles.",
"He was removed from the job in July 2025."
]
],
"talk": "Leamington had a lawn tennis club before Wimbledon did."
},
"Colchester": {
"figures": [
[
"Newey born",
"1958"
],
[
"Title-winning teams",
"3"
],
[
"First F1 title",
"1992"
],
[
"Joined Aston Martin",
"2025"
]
],
"sectors": [
[
"The place",
"Colchester is said to be Britain's oldest recorded town. It was the first capital of Roman Britain, until Boudica's army destroyed it in about AD 61. It only officially became a city in 2022.",
"It had racing long before cars. In 2004 archaeologists found a Roman chariot track here, about 450 metres long. It's the only one known in Britain.",
"Jane Taylor, who wrote the words to Twinkle, Twinkle, Little Star, was living here when they came out in 1806. Nobody is sure if she wrote them in her attic room in Colchester or in the family's old home in Suffolk."
],
[
"The person",
"Adrian Newey is a vet's son. He went to Repton School at the same time as Jeremy Clarkson, and they were both expelled. In Newey's case it was after he turned the sound up so high at a concert that it cracked the stained glass.",
"He became the most successful car designer in F1, with more than 200 Grand Prix wins. He's also known for doing a lot of it the old way, by hand on a drawing board."
],
[
"The moments",
"Newey's cars won titles with three different teams. The first came with Williams, when Nigel Mansell was champion in 1992.",
"Over the next few years more titles followed there, for Alain Prost, Damon Hill and Jacques Villeneuve.",
"At McLaren he designed the cars that took Mika Häkkinen to the title in 1998 and 1999.",
"At Red Bull his cars won four titles in a row with Sebastian Vettel, then more with Max Verstappen. He moved to Aston Martin in 2025."
]
],
"talk": "There was racing in Colchester nearly 2,000 years ago, with chariots."
},
"Hasselt": {
"figures": [
[
"Verstappen born",
"1997"
],
[
"First F1 race",
"Aged 17"
],
[
"First F1 win",
"Spain 2016"
],
[
"Titles",
"2021 to 2024"
]
],
"sectors": [
[
"The place",
"Hasselt is in Flanders, the Dutch-speaking part of Belgium. It's known for jenever, the spirit that gin came from. The drink has its own museum here, and a festival every October. While it's on, one of the town's fountains runs with jenever instead of water.",
"It also has a Japanese garden that's said to be the largest in Europe.",
"It once made headlines for its buses. From July 1997, a few months before Max Verstappen was born, until 2013, anyone could ride them for free."
],
[
"The driver",
"Verstappen races for the Netherlands, but he was born in Belgium to a Belgian mother and grew up near the border.",
"Racing came from both sides of the family. His father, Jos, drove in F1. His mother, Sophie Kumpen, was one of the best kart racers of her day. Christian Horner raced against her, and reckoned she was in the top ten in the world.",
"He was keen from the start. The story is that he asked his father for a kart when he was four."
],
[
"The moments",
"He was 17 when he started his first Grand Prix in 2015, the youngest driver F1 has ever had.",
"The next year he was moved up to Red Bull, and won his first race with them in Spain, in a car he'd never driven before that weekend. At 18, he was F1's youngest winner.",
"He then won four titles in a row, starting with the one that went to the last lap in Abu Dhabi in 2021."
]
],
"talk": "Max Verstappen's future boss, Christian Horner, used to race karts against his mother."
},
"Bristol": {
"figures": [
[
"Norris born",
"1999"
],
[
"First F1 race",
"2019"
],
[
"First F1 win",
"Miami 2024"
],
[
"First title",
"2025"
]
],
"sectors": [
[
"The place",
"Bristol has a habit of building things that move. Brunel's great steamship, the SS Great Britain, was launched here in 1843. The first British Concorde took off from Filton, on the edge of the city, in 1969. The last Concorde ever to fly is on show there now.",
"These days the city is known for making hot air balloons, and for its balloon fiesta every August. It's also known for Banksy, who is thought to come from here and whose work is still on some of its walls."
],
[
"The driver",
"Lando Norris was born in Bristol and grew up near Glastonbury. His father is English and his mother is Belgian.",
"His first hero was a motorcycle racer, Valentino Rossi. He started in karts at a track in Dorset called Clay Pigeon, where his older brother was already racing. He took pole at his first national event.",
"A school journal from when he was about 12 says that his ambition was to win the F1 championship."
],
[
"The moments",
"He has raced for McLaren since his first season in 2019.",
"His first win took a while. It came in Miami in 2024, in his 110th race.",
"The title followed a year later. He went to the last race in Abu Dhabi ahead of Max Verstappen and finished third, which was enough by two points."
]
],
"talk": "Lando Norris started 109 Grands Prix before he won one."
},
"Stevenage": {
"figures": [
[
"Hamilton born",
"1985"
],
[
"F1 titles",
"7"
],
[
"First F1 win",
"Canada 2007"
],
[
"First title",
"2008"
]
],
"sectors": [
[
"The place",
"Stevenage was Britain's first new town, chosen in 1946. Not everyone was pleased. The minister in charge was called Lewis Silkin, so protesters nicknamed the place \"Silkingrad\".",
"It isn't all new, though. Beside one of the main roads is a row of six grassy mounds. They're Roman burial places, about 1,900 years old.",
"Its town centre was the first in Britain built just for people on foot. Today the town builds spacecraft. A rover designed to look for signs of life on Mars was put together here."
],
[
"The driver",
"Lewis Hamilton grew up on a council estate here. He started with a radio-controlled car when he was five, and came second in the national championship against adults.",
"He got his first kart for Christmas when he was six. His father, Anthony, sometimes had four jobs at once to pay for the racing.",
"In 1995, aged ten, he walked up to McLaren's boss, Ron Dennis, and told him he wanted to race his cars. Dennis wrote in his autograph book: \"Phone me in nine years.\" In the end it was Dennis who rang, in 1998."
],
[
"The moments",
"Hamilton started in F1 with McLaren in 2007, the first Black driver in the sport's history. He won his sixth race.",
"He won his first title a year later, then six more with Mercedes. Seven equals Michael Schumacher's record.",
"He is also the first driver to win 100 Grands Prix. In 2025 he moved to Ferrari."
]
],
"talk": "Ron Dennis told ten-year-old Lewis Hamilton to phone him in nine years. Dennis phoned first."
},
"Bologna": {
"figures": [
[
"Antonelli born",
"2006"
],
[
"First F1 race",
"2025"
],
[
"First F1 win",
"China 2026"
],
[
"First title",
"2026"
]
],
"sectors": [
[
"The place",
"Bologna has three nicknames: the learned, the fat and the red. It has a university that dates from 1088, some of the best food in Italy, and plenty of red roofs.",
"You can walk round most of the centre in the rain without an umbrella. About 40 km of its pavements are covered by arches, which are now a World Heritage Site.",
"This is where ragù comes from. Just don't ask for it with spaghetti, because here it's served with tagliatelle. The city takes that seriously. A golden strip of tagliatelle was made in 1972 to set the proper size: 8 mm wide when cooked."
],
[
"The driver",
"Kimi Antonelli's father, Marco, is a racing driver who runs his own team. Kimi started karting at five, and joined Mercedes' young driver programme in 2019.",
"People assume he's named after Kimi Räikkönen. He says he isn't. Enrico Bertaggia, a racing driver his father knew, suggested the name.",
"When he started in F1 in 2025 he was still at school, studying for his final exams during the season."
],
[
"The moments",
"In 2026 he won in China from pole position. It was his first win, and the first for an Italian since 2006.",
"He won the next three races as well.",
"That September he won his home race at Monza after starting 19th.",
"He sealed the title in Mexico, aged 20 years and 68 days. He was the youngest champion F1 had ever had, and the first from Italy since Alberto Ascari in 1953."
]
],
"talk": "Kimi Antonelli was still doing his school exams in his first season in F1."
},
"the Red Bull Ring": {
"figures": [
[
"Opened",
"1969"
],
[
"Length",
"4.326 km"
],
[
"Corners",
"10"
],
[
"Reopened",
"2011"
]
],
"sectors": [
[
"The place",
"The Red Bull Ring sits among green hills at Spielberg, in the Austrian region of Styria.",
"You can't miss the bull. There's a huge steel one in the middle of the circuit, 17 metres high and weighing 68 tonnes. When Mercedes finished first and second here in 2014, its mechanics put a Mercedes star on it."
],
[
"The circuit",
"Racing around here began on an airfield nearby, at Zeltweg. The proper circuit opened in 1969 as the Österreichring. It was nearly 6 km long and very fast.",
"It was cut down in the 1990s and renamed the A1-Ring. Then F1 left, and in 2004 the stands and pits were knocked down.",
"The founder of Red Bull, Dietrich Mateschitz, had bought it by then. It reopened in 2011 with a new name, and F1 came back in 2014.",
"With only 10 corners, it's one of the quickest laps in F1. In 2020 pole position took just under 63 seconds."
],
[
"The moments",
"In 1984 Niki Lauda became the only Austrian to win his home Grand Prix. It was his tenth try. The first corner is now named after him.",
"In 1977 Alan Jones won here. It was his first win, and the organisers didn't have the Australian anthem ready. Jones says that a drunk with a trumpet played Happy Birthday instead.",
"In 2002 Ferrari told Rubens Barrichello to let Michael Schumacher past on the way to the line. Schumacher put him on the top step of the podium, and Ferrari was fined for it.",
"In 1987 Stefan Johansson hit a deer in practice, at very high speed. He hurt his ribs, but still raced."
]
],
"talk": "When Alan Jones won in Austria in 1977, they played Happy Birthday instead of the Australian anthem."
},
"the Hungaroring": {
"figures": [
[
"First F1 race",
"1986"
],
[
"Built in",
"About 8 months"
],
[
"Length",
"4.381 km"
],
[
"Nickname",
"Monaco without the barriers"
]
],
"sectors": [
[
"The place",
"The Hungaroring is about 20 km outside Budapest. It sits in a natural bowl in the hills, so the ground slopes up around the track like a stadium.",
"Hungary had held a Grand Prix long before this one. In 1936 the great Tazio Nuvolari won a race through a park in Budapest, in an Alfa Romeo."
],
[
"The circuit",
"In the 1980s F1's boss, Bernie Ecclestone, wanted a race in Moscow. When that got stuck, a friend suggested Hungary instead.",
"The first idea was a street race in Budapest, a bit like Monaco. The government decided to build a new track, and it was ready in about eight months.",
"Workers found an underground spring right where the track was meant to go. They had to put in a detour of slow bends, and it took until 1989 to get rid of it.",
"The lap is narrow and twisty, so it's hard to overtake. That's why it's called Monaco without the barriers."
],
[
"The moments",
"The first race, in 1986, was the first in the F1 World Championship to be held behind the Iron Curtain. Nearly 200,000 people came, many from other Eastern Bloc countries. Nelson Piquet won it after one of the most famous overtakes in F1, on Ayrton Senna.",
"In 1989 Nigel Mansell started 12th and won, passing Senna on the way.",
"In 1997 Damon Hill nearly won in an Arrows, one of the slower teams. He was 34 seconds ahead when it broke with three laps left, and he finished second.",
"It's a good place for a first win. Hill, Fernando Alonso, Jenson Button, Esteban Ocon and Oscar Piastri all got theirs here."
]
],
"talk": "The Hungaroring had to be built with a detour, because workers found a spring in the way."
},
"the Circuit de Barcelona-Catalunya": {
"figures": [
[
"Opened",
"1991"
],
[
"First F1 winner",
"Nigel Mansell"
],
[
"Length",
"4.657 km"
],
[
"Olympic year",
"1992"
]
],
"sectors": [
[
"The place",
"The circuit is at Montmeló, near Barcelona. It was built while the city was getting ready for the 1992 Olympics.",
"It even had a part in the Games. The cycling team time trial started and finished here."
],
[
"The circuit",
"Building began in 1989, and the track opened in September 1991. F1 turned up about two weeks later.",
"F1 teams know it better than almost anywhere, because they've done so much testing here. There are long straights, all kinds of corners, and it doesn't rain much. Some people say that's why the races can be a bit quiet.",
"Pedro de la Rosa, a Spanish driver who tested here for years, says it was designed with motorbikes in mind. That's why so many of the corners are long and sweeping.",
"The wind is the tricky part. It can change direction during the day, which makes it hard to get the car just right.",
"A slow chicane was added before the last corner in 2007. F1 stopped using it in 2023."
],
[
"The moments",
"At that first race, Nigel Mansell and Ayrton Senna went down the long straight side by side at about 300 km/h. Mansell got past, and won.",
"In 1994 Michael Schumacher got stuck in fifth gear. He drove much of the race that way, made a pit stop, and still finished second.",
"Two years later he won here in pouring rain. It was his first win for Ferrari.",
"In 2016 Max Verstappen won his first race for Red Bull here, aged 18."
]
],
"talk": "Michael Schumacher once finished second in Barcelona with his car stuck in fifth gear."
},
"the Circuit of the Americas": {
"figures": [
[
"Opened",
"2012"
],
[
"First F1 winner",
"Lewis Hamilton"
],
[
"Length",
"5.513 km"
],
[
"Height change",
"41 metres"
]
],
"sectors": [
[
"The place",
"The circuit is on the edge of Austin, the capital of Texas. Everyone calls it COTA.",
"The first corner is called Big Red, after Red McCombs. He was a Texan car dealer who had owned the San Antonio Spurs basketball team, and he was one of the first people to put big money into the track.",
"It's a music venue as well. There's an open-air theatre here that holds about 14,000 people."
],
[
"The circuit",
"This was the first track in the United States built specially for F1. The idea came from Tavo Hellmund, a promoter, who worked on the layout with the motorbike racer Kevin Schwantz.",
"The drivers climb a steep hill to the first corner, and they can't see the inside of it until they're nearly there.",
"After that it's a sort of greatest hits. The fast left and right bends are based on Silverstone, and a slower section is based on the stadium at Hockenheim. There are bits that nod to Istanbul and Interlagos too.",
"There's also a viewing tower, about 77 metres tall, with a spiral of more than 400 steps. Part of the floor at the top is glass, so you can look straight down."
],
[
"The moments",
"Lewis Hamilton won the first race, in 2012, after passing Sebastian Vettel. It was his last win for McLaren.",
"He won two of his seven titles here, in 2015 and 2019.",
"The crowds have been huge. About 440,000 people came over three days in 2022."
]
],
"talk": "The tower at the Austin track has a glass floor, so you can look straight down 70 metres."
},
"the Autódromo Hermanos Rodríguez": {
"figures": [
[
"Height above sea",
"Over 2,200 m"
],
[
"Length",
"4.304 km"
],
[
"First F1 race",
"1962"
],
[
"Named after",
"Two brothers"
]
],
"sectors": [
[
"The place",
"This is the highest track in F1, at more than 2,200 metres. The air is so thin that wings don't grip as well and cars struggle to stay cool.",
"It's in a big public sports park in Mexico City. During the 1968 Olympics the park held the cycling, basketball, fencing and some of the hockey."
],
[
"The circuit",
"The name means the Rodríguez Brothers. Ricardo and Pedro were Mexico's first F1 stars. Ricardo raced for Ferrari when he was only 18, and qualified second.",
"He was killed here the next year, practising for Mexico's first F1 race. He was 20. Pedro went on to win two Grands Prix and Le Mans, but he died in a sports car race in Germany in 1971.",
"The last corner used to be the Peraltada, a very fast banked bend. A baseball stadium was later built inside it, and now the cars drive through the stadium."
],
[
"The moments",
"In 1970 so many people came that they sat right at the edge of the track. The start was more than an hour late, and Jackie Stewart hit a dog. F1 dropped the race after that.",
"In 1990 Alain Prost started 13th and won, passing Ayrton Senna with nine laps to go. Behind him, Nigel Mansell went round the outside of Gerhard Berger at the Peraltada to take second. There was only a lap and a bit left.",
"John Surtees, Graham Hill and Lewis Hamilton all became champion here. So did Kimi Antonelli, in 2026."
]
],
"talk": "In Mexico City, F1 cars race through the middle of a baseball stadium."
},
"Miami International Autodrome": {
"figures": [
[
"First F1 race",
"2022"
],
[
"First winner",
"Max Verstappen"
],
[
"Length",
"5.412 km"
],
[
"Corners",
"19"
]
],
"sectors": [
[
"The place",
"The track goes round the Hard Rock Stadium, home of the Miami Dolphins American football team. It isn't actually in the city of Miami. It's in Miami Gardens, to the north.",
"The stadium is a busy place. It has hosted six Super Bowls, a big tennis tournament and seven matches at the 2026 World Cup."
],
[
"The circuit",
"F1 first wanted to race downtown, beside the water, with the cars crossing a bridge to the port. People living nearby objected, and the plan was dropped.",
"Moving to the stadium didn't please everyone either. Some residents of Miami Gardens went to court over it.",
"Much of the track is laid across the stadium's car parks. The stands and barriers go up a few weeks before the race and are taken away afterwards.",
"Then there's the marina. The yachts are real, but the water is a picture, printed and stuck on top of a flat base."
],
[
"The moments",
"Max Verstappen won the first race in 2022, ahead of the two Ferraris. Around 240,000 people came over the weekend.",
"He set the lap record here a year later.",
"In 2024 it was Lando Norris's turn. It was the first Grand Prix win of his career, in his 110th race."
]
],
"talk": "The marina at the Miami track has real yachts, but the water is just a picture."
},
"Bahrain International Circuit": {
"figures": [
[
"Opened",
"2004"
],
[
"First F1 winner",
"Michael Schumacher"
],
[
"Length",
"5.412 km"
],
[
"Rain in a year",
"About 70 mm"
]
],
"sectors": [
[
"The place",
"The circuit is in the desert at Sakhir, near the western side of Bahrain, an island in the Gulf. It hardly ever rains.",
"Sand is the real problem. When the track was built, a sort of glue was sprayed on the desert around it to stop the sand blowing onto the tarmac."
],
[
"The circuit",
"This was the first place in the Middle East to hold an F1 race. It was built in less than two years.",
"The first corner is named after Michael Schumacher. He started on pole for the first race here, in 2004, and won it.",
"The track surface has come a long way. The stone in it was dug out of a quarry in Shropshire.",
"Since 2014 the race has been run in the evening, under floodlights."
],
[
"The moments",
"The first night race, in 2014, was a fight between Lewis Hamilton and his Mercedes team-mate Nico Rosberg. Hamilton won it.",
"In 2020 Romain Grosjean's car hit a barrier, broke in two and burst into flames. He was in the fire for about 28 seconds, and climbed out by himself with burns to his hands. He said he wouldn't have been here to talk about it without the halo, the bar over the cockpit.",
"A week later they raced on a shorter version of the track, where a lap took less than a minute. Sergio Pérez was last at the end of the first lap, and he won."
]
],
"talk": "The stone in Bahrain's track surface came from a quarry in Shropshire."
},
"the Jeddah Corniche Circuit": {
"figures": [
[
"First F1 race",
"2021"
],
[
"First winner",
"Lewis Hamilton"
],
[
"Length",
"6.174 km"
],
[
"Corners",
"27"
]
],
"sectors": [
[
"The place",
"Jeddah is a port city on the Red Sea, in Saudi Arabia. The corniche is the road along the seafront, and the track is squeezed in beside it.",
"From the sea to the walls there isn't much room for mistakes."
],
[
"The circuit",
"It's the fastest street circuit in F1. In 2025 the pole position lap averaged more than 254 km/h, which is quicker than many proper racetracks.",
"It also has 27 corners, more than any other track in F1 when it opened. A lot of them are taken flat out, so they hardly feel like corners.",
"It was built in a real hurry. Work began in the spring of 2021, and it was finished only days before the first race that December.",
"It was designed by Carsten Tilke. His father, Hermann, designed Bahrain and Shanghai."
],
[
"The moments",
"That first race was chaos. It was stopped twice. Then Max Verstappen was told to give the lead back to Lewis Hamilton. When he slowed down to do it, Hamilton ran into the back of him.",
"Hamilton still won. The two of them left Jeddah exactly level on points, with one race to go.",
"In 2022 a missile hit an oil depot a few miles away during practice, and the smoke could be seen from the track. The drivers and team bosses talked for hours that night about whether to carry on. In the end they raced.",
"In 2024 Ferrari's Carlos Sainz had appendicitis. Oliver Bearman, an 18-year-old from Formula 2, was called in to replace him with a day's notice, and finished seventh in his first Grand Prix."
]
],
"talk": "After the first race in Jeddah in 2021, Hamilton and Verstappen were exactly level on points with one race left."
},
"Lusail": {
"figures": [
[
"Opened",
"2004"
],
[
"First F1 race",
"2021"
],
[
"First F1 winner",
"Lewis Hamilton"
],
[
"Length",
"5.419 km"
]
],
"sectors": [
[
"The place",
"Lusail is in Qatar, a small desert country in the Gulf.",
"The green around the track isn't real. It's artificial grass, laid to help keep the sand away."
],
[
"The circuit",
"This track was made for motorbikes. About 1,000 workers built it in roughly a year, in time for a motorcycle Grand Prix in 2004.",
"Then came the lights. It took 175 days to put up more than 1,000 of them, ready for MotoGP's first night race in 2008. Casey Stoner won it on a Ducati.",
"F1 didn't come until 2021, in one of the last races of the season. The pits and paddock were rebuilt before the cars returned in 2023.",
"It's hard on tyres. In 2023 they were being damaged by the kerbs, so drivers weren't allowed to do more than 18 laps on a set. That meant at least three pit stops."
],
[
"The moments",
"Lewis Hamilton won the first F1 race here. Max Verstappen then won the next three.",
"In 2023 Verstappen won his third title on the Saturday, in the short sprint race. The sprint itself was won by Oscar Piastri, in his first season.",
"The next day was brutally hot. Esteban Ocon was sick in his helmet, Logan Sargeant felt so ill that he had to stop, and Lance Stroll and Alex Albon went to the medical centre afterwards."
]
],
"talk": "The grass around the track in Qatar is fake. It's there to help keep the sand off."
},
"Shanghai International Circuit": {
"figures": [
[
"First F1 race",
"2004"
],
[
"First winner",
"Rubens Barrichello"
],
[
"Length",
"5.451 km"
],
[
"Longest straight",
"About 1.2 km"
]
],
"sectors": [
[
"The place",
"The circuit is in Jiading, on the north-west side of Shanghai. It was built on marshland that had been used for growing rice. The Mercedes team says it took about 40,000 stone pillars to keep it steady.",
"The team buildings stand in a lake. They're laid out to look like the Yu Garden, a famous garden in the old city that dates from the 1500s."
],
[
"The circuit",
"From above, the track is shaped like the Chinese character shang. It means \"up\" or \"above\", and it's the first part of the name Shanghai.",
"The first corner goes on and on. It curls round almost in a full circle, getting tighter all the way. People call it the snail.",
"The long straight is one of the longest in F1, and it ends with heavy braking for a hairpin."
],
[
"The moments",
"Rubens Barrichello won the first race for Ferrari in 2004. Michael Schumacher's fastest lap that day was still the race lap record more than 20 years later.",
"In 2007 Lewis Hamilton arrived leading the championship in his very first season. His tyres were worn right through, and he slid into the gravel on his way into the pits. He was stuck, and he lost the title that year.",
"Two big teams started something here. Red Bull's first win came in 2009, with Sebastian Vettel. Then in 2012 Nico Rosberg gave Mercedes their first win since coming back to F1 as a full team.",
"The 2019 race was the 1,000th in the F1 World Championship. Hamilton won it.",
"In 2026 Kimi Antonelli won his first Grand Prix here, from pole position. He was 19, and only one driver had ever won at a younger age."
]
],
"talk": "From above, Shanghai's track is shaped like the first character in the city's name."
},
"the Madring": {
"figures": [
[
"First F1 race",
"2026"
],
[
"First winner",
"Kimi Antonelli"
],
[
"Corners",
"22"
],
[
"The big corner",
"550 m long"
]
],
"sectors": [
[
"The place",
"The Madring is in Madrid itself, between the city centre and the airport. It goes round the city's big exhibition centre, and you can get there on the metro.",
"The name is just Madrid and ring stuck together."
],
[
"The circuit",
"Part of the lap uses ordinary roads, and part was built specially. The two halves are on opposite sides of a motorway, so the track has to go underneath it.",
"The corner everyone talks about is La Monumental. It's a huge banked curve about 550 metres long, shaped like half a bullring. About 45,000 people can watch from around it.",
"Another corner is called El Búnker, because there are old fortifications from the Spanish Civil War right beside it. A few of the others are named after the parts of Madrid they run past."
],
[
"The moments",
"F1 had been to Madrid before, but not for a long time. The old races were at Jarama, outside the city, where James Hunt and Mario Andretti both won. The last one was in 1981.",
"It came back 45 years later. Lando Norris started the first race here from pole and pulled away.",
"Then Lance Stroll's car stopped, and everyone was told to slow down. That's a good time to make a pit stop, but Norris had just driven past the pit entrance. His rivals came in and he couldn't.",
"Kimi Antonelli won, with Max Verstappen second and Norris third. Antonelli was champion a few races later."
]
],
"talk": "The Madring's biggest corner is named after a bullring, and 45,000 people can sit around it."
},
"Imola": {
"figures": [
[
"First race",
"1953"
],
[
"Length",
"4.909 km"
],
[
"Direction",
"Anti-clockwise"
],
[
"Named after",
"Enzo and Dino Ferrari"
]
],
"sectors": [
[
"The place",
"Imola is a town in northern Italy, in the same region as Ferrari. A river, the Santerno, runs right beside the track.",
"Enzo Ferrari is said to have called it \"a little Nürburgring\" when he came to see it being planned."
],
[
"The circuit",
"It was meant for motorbikes to begin with. More than 60,000 people came to the first race, in 1953.",
"Its full name honours Enzo Ferrari and his son Dino, who died in 1956.",
"The 1980 Italian Grand Prix was held here instead of Monza, and it went so well that Imola was given a race of its own. It was called the San Marino Grand Prix, after the tiny country not far away.",
"That lasted until 2006. F1 came back in 2020, and stayed until 2025."
],
[
"The moments",
"In 1989 Gerhard Berger's Ferrari went off at about 290 km/h and burst into flames. He had burns and broken ribs, but he missed only one race.",
"The saddest weekend was in 1994. Roland Ratzenberger was killed in qualifying, and Ayrton Senna the next day. Parts of the track were rebuilt afterwards to slow the cars down.",
"In 2005 Fernando Alonso had Michael Schumacher right behind him lap after lap. Schumacher couldn't find a way past, and Alonso won. He went on to be champion that year.",
"The odd things happen here too. In 2001 Kimi Räikkönen's steering wheel came off during the race. And in 2023 there was no race at all, because of floods in the region."
]
],
"talk": "Imola's race was named after San Marino, which is a different country."
},
"the Nürburgring": {
"figures": [
[
"Opened",
"1927"
],
[
"The old track",
"20.8 km"
],
[
"Today's F1 track",
"5.148 km"
],
[
"Last F1 race",
"2020"
]
],
"sectors": [
[
"The place",
"The Nürburgring is in the Eifel hills in western Germany. It was built below a castle that's more than 800 years old, and that's where the name comes from.",
"Work started in 1925, and at times as many as 3,000 people were building it. It was meant partly to show off German cars and drivers."
],
[
"The circuit",
"There are really two tracks. The old one, the Nordschleife, is nearly 21 km long and has more than 150 corners. The modern one was finished in 1984, and it's where F1 raced after that.",
"You can drive the old one yourself, in an ordinary road car. The public have been allowed on it since 1927. You're not supposed to race, or to time your lap.",
"It pays to be careful. If you crash, you can be charged for the tow and for mending the barrier, and it can cost a fortune."
],
[
"The moments",
"Jackie Stewart won here in 1968 in rain and thick fog, by more than four minutes, with a broken bone in his wrist. He gave the place its nickname, the Green Hell.",
"In 1975 Niki Lauda got round the old track in under seven minutes in his Ferrari. A year later he crashed there and was badly burned. Other drivers helped to save him. F1 never raced on the old track again.",
"F1's last visit was in 2020, for a one-off called the Eifel Grand Prix. Lewis Hamilton won it, and matched Michael Schumacher's record of 91 wins. Schumacher's son, Mick, gave him one of his father's helmets."
]
],
"talk": "You can drive your own car round the old Nürburgring, but you're not allowed to time your lap."
},
"Hockenheim": {
"figures": [
[
"Opened",
"1932"
],
[
"Length",
"4.574 km"
],
[
"Rebuilt",
"2002"
],
[
"Last F1 race",
"2019"
]
],
"sectors": [
[
"The place",
"Hockenheim is a small town in the south-west of Germany. The track was the idea of a young timekeeper called Ernst Christ. He talked the mayor into it, and the council said yes on Christmas Day in 1931."
],
[
"The circuit",
"For years the cars blasted through a forest at up to 345 km/h, flat out for 20 seconds at a time, then arrived in a stadium full of people. It was hard to set up a car that was good at both.",
"In 2002 the forest part was cut out. The old track was dug up and planted with trees, so there's no going back. All that's left is a line through the wood.",
"The stadium was designed by John Hugenholtz, the man behind Suzuka."
],
[
"The moments",
"Jim Clark, one of the greatest drivers of all, was killed here in a Formula 2 race in 1968. There's a memorial to him.",
"In 1986 Alain Prost ran out of fuel near the end, so he got out and pushed. He was still given sixth place.",
"In 2000 Rubens Barrichello started 18th and won for the first time in his career. It poured with rain in the stadium while the forest stayed dry. A spectator had also got onto the track during the race, and the safety car had to come out.",
"In 2018 Sebastian Vettel was leading his home race when it rained, and he slid into the barriers. Lewis Hamilton won from 14th. A year later Vettel started last and finished second.",
"That 2019 race was wild. Mercedes was celebrating 125 years in motorsport, with the team dressed up in old-fashioned clothes. Then almost everything went wrong for them in the rain, and Max Verstappen won."
]
],
"talk": "Trees now grow where F1 cars used to race flat out at Hockenheim."
},
"Paul Ricard": {
"figures": [
[
"Opened",
"1970"
],
[
"Length",
"5.842 km"
],
[
"Possible layouts",
"247"
],
[
"Last F1 race",
"2022"
]
],
"sectors": [
[
"The place",
"This circuit is on a high, flat plateau in the south of France, not far from Marseille. It's named after the man who paid for it. Paul Ricard made his fortune from pastis, the aniseed drink. He wasn't allowed to advertise it in France, so he put his money into sport instead.",
"He'd already built an airfield next door. It's still there, and people arrive by private plane."
],
[
"The circuit",
"You'd know it from the stripes. The blue and red areas beside the track are there instead of gravel. The blue part slows a car down. The red part is rougher and grips even more, but it ruins the tyres.",
"The track can be laid out in more than 150 different ways. That, and the mild winters, made it a favourite place for testing.",
"The long back straight is called the Mistral. It used to be about 1.8 km long.",
"Bernie Ecclestone's company bought the circuit in 1999."
],
[
"The moments",
"F1 first came here in 1971. Alain Prost won the French Grand Prix here four times.",
"In 1986 Elio de Angelis was killed in a testing crash, and the track was made much shorter.",
"F1 left after 1990 and didn't come back until 2018. Lewis Hamilton won that race.",
"In 2022 Charles Leclerc was leading when he spun into the barriers on his own. Max Verstappen won, and there hasn't been a French Grand Prix since."
]
],
"talk": "The Paul Ricard circuit was paid for by a man who made aniseed drinks."
},
"Sepang": {
"figures": [
[
"Opened",
"1999"
],
[
"Length",
"5.543 km"
],
[
"Corners",
"15"
],
[
"Back in F1",
"2026"
]
],
"sectors": [
[
"The place",
"Sepang is near Kuala Lumpur, the capital of Malaysia. The weather can go from furnace hot to a tropical storm.",
"The track was built among palm oil plantations, and the roofs of the main stand are shaped like palm leaves. There's wildlife too. One F1 writer had to swerve round a king cobra on a road near the circuit."
],
[
"The circuit",
"This was the first all-new F1 track designed by Hermann Tilke. When it opened in 1999, it looked more futuristic than anything F1 had seen before.",
"It has two long straights side by side, joined by one tight hairpin."
],
[
"The moments",
"At the first race, in 1999, Michael Schumacher was back after breaking his leg less than 100 days before. He took pole, then let his team-mate Eddie Irvine win.",
"Kimi Räikkönen won his first Grand Prix here, in 2003.",
"In 2009 it rained so hard that the race was stopped after 31 laps and never restarted. Only half points were given, and Jenson Button won.",
"In 2013 Red Bull told Sebastian Vettel to stay behind his team-mate, Mark Webber. He overtook him anyway, and won. It left the two of them on bad terms.",
"In 2015 Max Verstappen finished seventh here and scored his first points in F1. He was 17.",
"F1 left in 2017, when Verstappen won the last race. Then in 2026 the Bahrain Grand Prix couldn't be held in Bahrain, so it was moved here. Verstappen won that one too."
]
],
"talk": "The 2026 Bahrain Grand Prix was held in Malaysia."
},
"Sochi": {
"figures": [
[
"First F1 race",
"2014"
],
[
"Last F1 race",
"2021"
],
[
"Length",
"5.848 km"
],
[
"Mercedes wins",
"8 out of 8"
]
],
"sectors": [
[
"The place",
"Sochi is a Russian resort on the Black Sea. It hosted the Winter Olympics in 2014, and the F1 track was built through the Olympic Park.",
"The cars went past one of the ice arenas and the square where the medals had been given out. The top layer of the track wasn't laid until the Games were over."
],
[
"The circuit",
"It was a long wait for a race in Russia. There had been Grands Prix in St Petersburg in 1913 and 1914, and then nothing for 100 years. Bernie Ecclestone tried to take F1 to Moscow in the 1980s, but it never happened.",
"The track was 5.8 km long, with 18 corners. The best known was Turn 3, a long left-hander that curved round and round and was very hard on the tyres."
],
[
"The moments",
"Mercedes won here every single time. Lewis Hamilton won five of the eight races, Valtteri Bottas two and Nico Rosberg one. Mercedes had won both of the old races in St Petersburg as well.",
"In 2021 Lando Norris was leading and close to his first win when it started to rain. He stayed out on dry tyres, slid off, and finished seventh. Hamilton went past, and became the first driver to win 100 Grands Prix.",
"That was the last race. When Russia invaded Ukraine in February 2022, F1 cancelled the event, and then ended the contract.",
"The big track has since been taken apart. A much shorter one is still used, under a new name."
]
],
"talk": "Mercedes won all eight F1 races held in Sochi."
},
"Mugello": {
"figures": [
[
"Opened",
"1974"
],
[
"Length",
"5.245 km"
],
[
"Owned by",
"Ferrari"
],
[
"F1 races",
"One, in 2020"
]
],
"sectors": [
[
"The place",
"Mugello is in a green valley in Tuscany. It belongs to Ferrari, which bought it in 1988 and uses it for testing.",
"People were racing around here long before there was a circuit. The name goes back to 1914, when it was used for a lap of about 60 km on ordinary country roads. One of the drivers was a young Enzo Ferrari."
],
[
"The circuit",
"The last of those road races was in 1970, after a crash in which a baby was killed. The permanent track opened four years later.",
"It's fast and it rolls up and down with the hills. The driver Paul di Resta reckoned you might never need to go below fourth gear.",
"Two of the quickest corners are called Arrabbiata One and Arrabbiata Two. Arrabbiata means \"angry\", as in the pasta sauce."
],
[
"The moments",
"It's best known for motorbikes. The Italian MotoGP race is held here, and Valentino Rossi has won here more than anyone, seven times.",
"F1's only race here was in 2020, and it was called the Tuscan Grand Prix. Ferrari celebrated its 1,000th Grand Prix by painting its cars dark burgundy.",
"It wasn't much of a party. The race was stopped twice, once after a pile-up at a restart. Only 12 cars made it to the end, and Ferrari's were eighth and tenth.",
"Lewis Hamilton won. Alex Albon was third, and became the first Thai driver on an F1 podium."
]
],
"talk": "Two of Mugello's corners are called Angry One and Angry Two."
},
"Portimão": {
"figures": [
[
"Opened",
"2008"
],
[
"Built in",
"About 8 months"
],
[
"Length",
"4.653 km"
],
[
"F1 races",
"2020 and 2021"
]
],
"sectors": [
[
"The place",
"Portimão is on the Algarve, the southern coast of Portugal. The circuit is up in the hills.",
"F1 teams found it early on. McLaren and Honda came to test in December 2008, soon after it opened, and Toyota followed early the next year."
],
[
"The circuit",
"It's known as the rollercoaster. The track climbs and drops all the way round, and people have compared it to the old Nürburgring and Spa.",
"It was built in just seven months in 2008, and cost 195 million euros. The first big event was the last round of that year's World Superbikes.",
"One corner is named after Craig Jones, a motorbike racer who was killed at Brands Hatch that year. There's a statue of him too."
],
[
"The moments",
"For years the teams only came to test, and there was no race. Then in 2020 Covid meant that other races were cancelled, and F1 needed somewhere to go.",
"It was the first Portuguese Grand Prix for 24 years. Lewis Hamilton won it by 25 seconds. It was his 92nd win, which took him past Michael Schumacher's record.",
"He won again the next year, in front of empty stands.",
"In 2025 F1 announced that it was coming back, for 2027 and 2028."
]
],
"talk": "The track in Portimão was built in just seven months, and it's nicknamed the rollercoaster."
},
"King's Lynn": {
"figures": [
[
"Russell born",
"1998"
],
[
"First F1 race",
"2019"
],
[
"First F1 win",
"Brazil 2022"
],
[
"Race number",
"63"
]
],
"sectors": [
[
"The place",
"King's Lynn is an old port in Norfolk. In the 1300s it was one of the most important in England, trading with a powerful group of German merchants called the Hanseatic League. Two of their warehouses are still standing.",
"It used to be Bishop's Lynn. Henry VIII took it from the Church, and the name was changed.",
"Captain George Vancouver was born here too, in 1757. He was a teenager when he first went to sea with Captain Cook. The city in Canada is named after him."
],
[
"The driver",
"George Russell grew up near here, around Wisbech. He was seven when he started in karts, following his older brother, Benjy. He still races with Benjy's kart number, 63.",
"At practice his father timed him with a stopwatch, and added a bit on. George thought he was slow, and couldn't understand why he kept winning. He didn't find out for about five years.",
"When Russell wanted to join Mercedes he was 16. He turned up at the factory in a suit and tie, with a PowerPoint presentation about why they should sign him. It worked.",
"He then won both of the junior championships below F1, GP3 and F2, each at the first attempt."
],
[
"The moments",
"He started in F1 with Williams in 2019. His first podium was at Spa in 2021, in a race that was only run behind the safety car.",
"In 2020 he stood in for Lewis Hamilton at Mercedes for one weekend. He led most of the race, until the team put the wrong tyres on his car.",
"He moved to Mercedes for good, and won his first Grand Prix in Brazil in 2022."
]
],
"talk": "George Russell got into Mercedes with a PowerPoint presentation."
},
"Magny-Cours": {
"figures": [
[
"Opened",
"1960"
],
[
"F1 races",
"18, from 1991 to 2008"
],
[
"Length",
"4.411 km"
],
[
"Most F1 wins",
"Michael Schumacher, 8"
]
],
"sectors": [
[
"The place",
"Magny-Cours is a village near Nevers, in central France. The track began in 1960, when a man called Jean Bernigaud built it on land attached to his farm.",
"A racing school opened there three years later, and it turned out to be a very good one. François Cevert, Patrick Depailler and Jacques Laffite all learned there before they got to F1."
],
[
"The circuit",
"In the late 1980s the local council bought the track and rebuilt it for F1. President Mitterrand, who used to run the council himself, was right behind the idea. The Ligier F1 team moved in next door.",
"Many of the new corners were copied from other circuits, and they're named after them as well. So you can drive through Estoril, Adelaide, Nürburgring and Imola without leaving France.",
"The French Grand Prix was held here every year from 1991 to 2008."
],
[
"The moments",
"Michael Schumacher loved it. He won here eight times. In 2004 he did it with four pit stops.",
"In 2002 he won the title here with six races still to go. It was his fifth, the same number as Juan Manuel Fangio. Kimi Räikkönen had been on his way to his first win, until he slid on some oil a few laps from the end.",
"The best story is from 1999. Heinz-Harald Frentzen had crashed in Canada two races before, and he was still limping. In the pouring rain Jordan filled his car to the brim at his only stop. The leaders had to come in again for fuel, and he didn't.",
"He won by 11 seconds. A scan afterwards showed he'd done it with a broken leg."
]
],
"talk": "Heinz-Harald Frentzen won the 1999 French Grand Prix with a broken leg, and only found out afterwards."
},
"Indianapolis": {
"figures": [
[
"Opened",
"1909"
],
[
"Seats",
"Around 250,000"
],
[
"Bricks used",
"3.2 million"
],
[
"F1 races",
"2000 to 2007"
]
],
"sectors": [
[
"The place",
"The Indianapolis Motor Speedway is home to the Indy 500, one of the biggest races in the world. It has seats for around a quarter of a million people.",
"The first event here wasn't a car race at all. It was a balloon race, in June 1909, before the track was even finished. The winner came down 382 miles away, in Alabama."
],
[
"The circuit",
"The first car races came that August, and they went badly. There were several fatal accidents. So the owners started again and laid 3.2 million bricks.",
"That's why it's nicknamed the Brickyard. The bricks were covered over in 1961, all but a strip about a metre wide at the finish line.",
"There's even a golf course, and part of it is inside the track.",
"The Indy 500 counted towards the F1 World Championship from 1950 to 1960. From 2000 to 2007 F1 had its own race here."
],
[
"The moments",
"The first winner of the Indy 500, Ray Harroun in 1911, had fitted a mirror to see behind him. It's said to be the first one ever used on a car.",
"The strangest day was in 2005. Ralf Schumacher had crashed in practice at the fast banked corner, and Michelin found its tyres weren't safe there. After the formation lap, all 14 cars on Michelins drove into the pits and stopped.",
"Only six raced. The crowd booed and threw things on the track. Michael Schumacher won, and Tiago Monteiro finished third for Jordan.",
"In 2007 a 19-year-old called Sebastian Vettel had his first Grand Prix here, because Robert Kubica had been hurt in a crash in Canada. He finished eighth, and became the youngest driver to score a point at the time. A bar in town still wouldn't let him in, because he was under 21."
]
],
"talk": "The first event at Indianapolis was a balloon race."
},
"Fuji Speedway": {
"figures": [
[
"Opened",
"1966"
],
[
"Length",
"4.563 km"
],
[
"Long straight",
"About 1.5 km"
],
[
"F1 races",
"1976-77, 2007-08"
]
],
"sectors": [
[
"The place",
"The circuit is in the foothills of Mount Fuji, Japan's highest mountain. It's a lovely setting, but fog and rain come down off the mountain, and they've caused trouble at several races.",
"It was the finish for the cycling road races at the Tokyo Olympics, held in 2021."
],
[
"The circuit",
"The plan was to build an American-style oval, like Daytona. Stirling Moss came to look at the site while it was being built, and said an oval made no sense on such hilly ground. The money was running short too, so it became a normal circuit.",
"They kept one steep banked corner, though, at the end of a very long straight. There were some bad accidents there. After two drivers were killed in 1974, the banking was never raced on again. A small piece of it is still there, behind a fence.",
"The straight is still there too. It's about 1.5 km long, one of the longest at any circuit.",
"Toyota took over in 2000 and had the whole place rebuilt."
],
[
"The moments",
"F1's first race here, in 1976, decided the title between James Hunt and Niki Lauda. It was pouring. Lauda, who had nearly died in a crash that summer, pulled in almost straight away. He said his life was worth more than a title.",
"Hunt needed to finish third. Near the end he had to stop for tyres and dropped to fifth. He passed two cars with a couple of laps left, finished third, and won the championship by one point.",
"A year later Gilles Villeneuve's Ferrari hit another car and flew into a group of people beside the track. Two of them were killed, and F1 didn't come back for 30 years.",
"Lewis Hamilton won when it did, in 2007. Fernando Alonso won in 2008. After that the race went back to Suzuka."
]
],
"talk": "Niki Lauda gave up the 1976 title at Fuji. He said his life was worth more."
},
"Buddh International Circuit": {
"figures": [
[
"Opened",
"2011"
],
[
"Length",
"5.125 km"
],
[
"F1 races",
"2011 to 2013"
],
[
"Winner of all three",
"Sebastian Vettel"
]
],
"sectors": [
[
"The place",
"The circuit is outside Delhi, India's capital. It takes its name from the local district, Gautam Buddh Nagar, which is named after the Buddha."
],
[
"The circuit",
"It cost about 400 million dollars, and it was private money. It was finished only just in time for the first Grand Prix, in October 2011. The paint was still fresh.",
"The drivers liked it straight away. Lewis Hamilton said it had more in common with Spa than most modern tracks do, which is about the nicest thing a driver can say.",
"The favourite bit is a long corner in the middle of the lap that seems to go on for ever. People compared it to Spoon, the famous one at Suzuka.",
"There's a very long straight as well. A MotoGP bike has done 356 km/h here."
],
[
"The moments",
"Only one driver has ever won an F1 race in India. Sebastian Vettel won all three, in 2011, 2012 and 2013, for Red Bull. He started all three from pole position too.",
"The third one also made him champion for the fourth year in a row.",
"After that it stopped. The state government said F1 was entertainment, not sport, and that meant it had to be taxed. The 2014 race was called off, and it never came back.",
"The argument went all the way to India's Supreme Court, which decided in 2017 that F1's company did have to pay tax there.",
"Motorbikes had a go later. MotoGP raced here in 2023. It was so hot that the races were made shorter. Marco Bezzecchi won, and set the lap record."
]
],
"talk": "F1 left India partly because of an argument over whether it was a sport or entertainment."
},
"the Korea International Circuit": {
"figures": [
[
"Opened",
"2010"
],
[
"Length",
"5.615 km"
],
[
"F1 races",
"2010 to 2013"
],
[
"Most F1 wins",
"Sebastian Vettel, 3"
]
],
"sectors": [
[
"The place",
"This circuit is a very long way from Korea's capital. It's at Yeongam, near the port of Mokpo, right down at the bottom of the country. Seoul is about 320 km away.",
"There wasn't much there apart from rice fields. The plan was to build a whole new city around the track, but it never happened."
],
[
"The circuit",
"It was a race just to get it built. The final check came less than two weeks before the first Grand Prix. It passed, but some of the buildings weren't finished.",
"The drivers liked most of the lap. It has a long straight, then fast bends, then a fiddly bit at the end.",
"They were less keen on the way in and out of the pits. Drivers slowing down for the pits were right on the line that everyone else was taking, just after a very fast corner."
],
[
"The moments",
"The first race, in 2010, was a strange one. It started behind the safety car in the rain, and then there was a long wait. It went on so late that the sun had set before the finish.",
"Mark Webber, who was leading the championship, crashed out. Then Sebastian Vettel's engine blew up when he was in front. Fernando Alonso won, and took the lead of the championship.",
"Vettel got his own back. He won the next three races here, and he was champion in all four of those years.",
"In 2013 a fire truck ended up on the track during the race. Sky Sports joked afterwards that it had led.",
"That was the last one. Not enough people made the long trip, and the organisers were losing a fortune. The race was put back on the calendar for 2015, then taken off again."
]
],
"talk": "The first Korean Grand Prix went on so long that the sun had set by the end."
},
"the Valencia Street Circuit": {
"figures": [
[
"F1 races",
"2008 to 2012"
],
[
"Length",
"5.419 km"
],
[
"Corners",
"25"
],
[
"First winner",
"Felipe Massa"
]
],
"sectors": [
[
"The place",
"Valencia is a big port city on Spain's Mediterranean coast. The track went round the harbour, where the America's Cup sailing teams had been based.",
"The pit garages were in an old warehouse that was once used for sending the region's fruit and wine abroad."
],
[
"The circuit",
"The lap had 25 corners, a lot for one track. It also went over a swing bridge 140 metres long, the kind that turns to let boats through. For race weekends it was welded shut.",
"Spain already had a race in Barcelona, so this one was called the European Grand Prix.",
"The deal was for seven years, but there were only five races. The idea was that Valencia and Barcelona would then share the Spanish Grand Prix. That fell through, and the track was left empty.",
"Parts of it are overgrown now. People run and cycle down the old pit lane, and some of the barriers were used to build a basketball court."
],
[
"The moments",
"Felipe Massa won the first race, in 2008, from pole position. There wasn't much overtaking, and people said it was dull.",
"Nobody said that in 2010, when Mark Webber's Red Bull hit the back of Heikki Kovalainen's car. It took off, somersaulted and hit the barriers. Neither of them was hurt.",
"The last race was the best. In 2012 Sebastian Vettel was well in front when his car broke down. Fernando Alonso had started 11th, and he won in front of his home crowd.",
"Michael Schumacher finished third that day. He didn't know until his team told him. It was the last podium of his career."
]
],
"talk": "F1 cars used to race across a swing bridge in Valencia."
}
};
