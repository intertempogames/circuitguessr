const fs=require('fs'),T={...require('topojson-client'),...require('topojson-simplify')};
const t=JSON.parse(fs.readFileSync('/tmp/atl/package/countries-10m.json'));console.log(t.objects.countries.geometries.length,JSON.parse(fs.readFileSync('/tmp/atl/package/countries-110m.json')).objects.countries.geometries.length);
delete t.objects.land;for(const g of t.objects.countries.geometries){delete g.properties}
// drop shapes smaller than ~ 0.3 km2 worth of detail
const s=T.presimplify(t,T.sphericalTriangleArea);const km2=+process.argv[2]/(6371*6371);
let o=T.simplify(s,km2);o=T.filter(o,T.filterWeight(o,1/(6371*6371),T.sphericalRingArea));o=T.quantize(o,1e5);
fs.writeFileSync(process.argv[3],JSON.stringify(o));let n=0;o.arcs.forEach(a=>n+=a.length);console.log(process.argv[2],'points',n)
