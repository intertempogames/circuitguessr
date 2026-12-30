// Track walks for tap.html: the longer story behind a place, opened from an answer.
// One per place (names from PLACES), shared by every question there.
//   figures  four [label, value] pairs
//   sectors  three stories: the place, the circuit (or the people), the moments. Each is [title, paragraph, paragraph, ...]
// Checked against Wikipedia on 30 December 2026.
const WALKS={
"Silverstone":{
figures:[["First F1 race","1950"],["Length","5.891 km"],["Corners","18"],["First F1 winner","Nino Farina"]],
sectors:[
["The place","The circuit sits on the border between Northamptonshire and Buckinghamshire, so a lap takes in both counties.","From 1943 to 1946 this was RAF Silverstone, a wartime airfield. When the RAF left, racing drivers moved in."],
["The circuit","The first race was unofficial. In 1947, twelve drivers raced around the airfield and one of them hit a sheep. It's been known as the Mutton Grand Prix ever since.","A year later about 100,000 people came to see the first proper Grand Prix here. Then, on 13 May 1950, Silverstone held the first ever World Championship race, with King George VI watching."],
["The moments","Lewis Hamilton has won here nine times, a record for any driver at a single circuit. The ninth, in 2024, ended a wait of more than two years for a win.","Carlos Sainz had waited even longer. He took his first pole and his first win here in 2022, at his 150th start."]]},
"Vienna":{
figures:[["Toto Wolff born","1972"],["People","2 million"],["River","Danube"],["F1 champion","Niki Lauda"]],
sectors:[
["The place","Vienna is the capital of Austria, with just over two million people. The Danube runs through it.","The historic centre became a World Heritage Site in 2001. In the Prater park, a Ferris wheel nearly 65 metres tall turns above the trees."],
["The people","Toto is short for Torger. Before he ran a team he raced, starting in Formula Ford in 1992. He won his class in the Nürburgring 24 Hours two years later.","He made his money investing in technology companies, then bought into the Williams F1 team in 2009. His wife Susie, a former racing driver from Scotland, runs F1 Academy."],
["The moments","Wolff joined Mercedes in 2013. The team won eight constructors' titles in a row, up to 2021.","Another Viennese was there with him. Niki Lauda, born here in 1949, was the team's chairman until his death in 2019. He won three world titles, and in 1976 he was racing again six weeks after a crash that left him badly burned."]]},
"Zandvoort":{
figures:[["Opened","1948"],["Length","4.259 km"],["Corners","14"],["First race winner","Prince Bira"]],
sectors:[
["The place","Zandvoort is a beach town on the North Sea, about 35 km west of Amsterdam. Around 17,000 people live here, and trains run to Amsterdam every half hour.","It was a fishing village until the first resort opened in 1828. In the Second World War much of the seafront was pulled down to make way for coastal defences."],
["The circuit","The track runs through the sand dunes behind the beach. It was built after the war, using roads the occupying German army had left behind.","Two corners are steeply banked. The Hugenholtz corner tilts at 19 degrees and the last corner at 18, so drivers can take them faster."],
["The moments","James Hunt took his first Grand Prix win here in 1975. Ten years later Niki Lauda took his last, and then F1 stayed away for 36 years.","When it came back in 2021, Max Verstappen won three home races in a row. Lando Norris and Oscar Piastri won the next two, and Norris won again in 2026, the final year of the deal."]]},
"Circuit Gilles Villeneuve":{
figures:[["First F1 race","1978"],["Length","4.361 km"],["Corners","14"],["First F1 winner","Gilles Villeneuve"]],
sectors:[
["The place","Montreal is the largest mainly French-speaking city in the Americas. It was founded in 1642 as Ville-Marie, and is thought to take its present name from Mount Royal, the hill in the middle.","The track is on Notre Dame Island in the St Lawrence River. The island is man-made, and most of it was built up for the Expo 67 world's fair."],
["The circuit","Almost half the lap runs beside the rowing basin from the 1976 Olympics. The first Grand Prix was in 1978, and local hero Gilles Villeneuve won it for Ferrari. The track was given his name after he died in 1982.","The wall at the last chicane is called the Wall of Champions. In 1999 it caught three of them in one race: Damon Hill, Michael Schumacher and Gilles's own son, Jacques."],
["The moments","In 2007 Lewis Hamilton arrived for the sixth race of his career. He took his first pole, then his first win, in a race that needed the safety car four times. He has now won more than 100.","Jenson Button's win in 2011 took over four hours, the longest race in F1 history. He made six trips down the pit lane, was last at one point, and took the lead on the final lap when Sebastian Vettel ran wide."]]},
"Istanbul Park":{
figures:[["First F1 race","2005"],["Length","5.338 km"],["Corners","14"],["First F1 winner","Kimi Räikkönen"]],
sectors:[
["The place","Istanbul is split by the Bosphorus, with one side in Europe and the other in Asia. More than 15 million people live here, and the circuit is on the Asian side.","The city has had several names. It began as Byzantium, became Constantinople in AD 330, and officially became Istanbul in 1930."],
["The circuit","Hermann Tilke designed it, and it runs anticlockwise, which is unusual in F1.","Its famous corner is Turn 8, one long, fast left-hander with four separate apexes. It's very hard on tyres. Juan Pablo Montoya's race lap record from 2005, the first year, still stands."],
["The moments","Felipe Massa won here three years running, from 2006 to 2008.","In 2020 a new surface and rain made the track so slippery that Lance Stroll said driving on ice in Canada had helped him take pole. Lewis Hamilton won from sixth, using one set of tyres for 50 laps. It gave him his seventh title, level with Michael Schumacher. F1 is due back in 2027."]]},
};
