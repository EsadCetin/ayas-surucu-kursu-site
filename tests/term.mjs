// node --experimental-strip-types tests/term.mjs
import assert from "node:assert/strict";
import {deadlineFor,nextTerm} from "../components/term.ts";
const cases=[
 ["2026-12-14T15:00:00Z","2027-01-11"],
 ["2027-01-10T21:00:00Z","2027-01-11"],
 ["2027-01-11T20:59:59.999Z","2027-01-11"],
 ["2027-01-11T21:00:00Z","2027-02-10"],
 ["2027-02-10T21:00:00Z","2027-03-10"],
 ["2027-04-10T12:00:00Z","2027-04-12"],
 ["2027-04-12T21:00:00Z","2027-05-10"],
 ["2027-12-10T21:00:00Z","2028-01-10"],
];
for (const [iso,expected] of cases) assert.equal(nextTerm(new Date(iso)).iso,expected,iso);
for(let year=2027;year<=2046;year++)for(let month=1;month<=12;month++){
 const end=deadlineFor(year,month);
 const first=new Date(Date.UTC(year,month-1,10));
 assert(![0,6].includes(end.getUTCDay()));
 if(![0,6].includes(first.getUTCDay()))assert.equal(end.getUTCDate(),10);
 assert.equal(nextTerm(new Date(end.getTime()+21*3600000-1)).iso,end.toISOString().slice(0,10));
 assert.equal(nextTerm(new Date(end.getTime()+21*3600000)).iso,deadlineFor(year,month+1).toISOString().slice(0,10));
}
console.log('8 tarih örneği ve 240 aylık dönem geçişleri doğrulandı.');
