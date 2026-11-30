// Student-facing diagrams transcribed from the September 2026 DOCX collection.
// Fixed printed digits are not taken from the movable digit bank.
const digits = Array.from({length:10}, (_,i)=>i)
export const slot = i => ({type:'slots', indices:[i]})
export const number = (i, count=2) => ({type:'slots',indices:Array.from({length:count},(_,j)=>i+j)})
export const fraction = (top,bottom) => ({type:'fraction',top,bottom})
const s=slot, n=number, f=fraction
const decimalAdditionRows = (sumWholePlaces = 1) => {
 const decimal = (start, wholePlaces = 1) => ({
  type:'group', parts:[n(start,wholePlaces),'.',s(start+wholePlaces)]
 })
 return [[decimal(0),'+',decimal(2),'=',decimal(4,sumWholePlaces)]]
}
const output={type:'output'}
const make=(id,title,slotCount,rows,extra={})=>({id,title,slotCount,rows,layout:'digit-task',category:'Number',digits,unique:true,instruction:'Use each digit at most once. Fill every space to make a true statement.',...extra})
const fractionComparison = {category: 'Fractions', digits: digits.slice(1), visual: 'fraction-line'}
export const numericQuestions = [
 make('13-blanks','Decomposing Numbers to 10 — Blanks',10,Array.from({length:5},(_,i)=>[s(i*2),'+',s(i*2+1),'=','10']),{displayId:4,unique:false,category:'Addition',instruction:'Add one digit in each circle to make ten. You may reuse digits, including within a row.',rule:'make-ten'}),
 make(16,'Adding Single Digits',3,[[s(0),'+',s(1),'=',s(2)]],{category:'Addition',rule:'single-add'}),
 make(22,'Multiple Equalities',10,Array.from({length:5},(_,i)=>[s(i*2),'+',s(i*2+1),...(i<4?['=']:[])]),{category:'Addition',instruction:'Use all ten digits once. Make five sums with the same value.',rule:'equal-sums'}),
 make(29,'Order Numbers',10,[[n(0),'<','35','<',n(2),'<','41'],['41','<',n(4),'<',n(6),'<','88'],['88','<',n(8),'<','107']],{category:'Comparison',instruction:'Use the digits 0 to 9 once each in the five two-digit numbers. Put the numbers in increasing order between the printed numbers. Printed digits do not use digits from the bank.',rule:'order-numbers',leading:[0,2,4,6,8],sourceUrl:'https://www.openmiddle.com/order-numbers/'}),
 make(33,'Subtracting Two-Digit Numbers',4,[[n(0),'−',n(2),'=',output]],{digits:digits.slice(1),category:'Subtraction',instruction:'Choose four different digits from 1 to 9. Make the {mode} difference.',modes:[['smallest','smallest positive'],['largest','largest']],rule:'difference',leading:[0,2]}),
 make(43,'Get the Smallest Difference',6,[[n(0,3),'−',n(3,3),'=',output]],{category:'Subtraction',instruction:'Use each digit at most once to make two three-digit numbers with the smallest positive difference. The answer may repeat digits.',rule:'difference',leading:[0,3],visual:'subtraction'}),
 make(44,'Subtraction With Regrouping',4,[[n(0),'−',n(2),'=',output]],{digits:digits.slice(1),category:'Subtraction',instruction:'Choose four different digits from 1 to 9. Make a difference as close to 39 as possible.',rule:'near-39',visual:'subtraction'}),
 make(47,'Sums to 100',6,[[n(0),'+',n(2),'+',n(4),'≈','100']],{digits:digits.slice(1),category:'Addition',instruction:'Use each digit at most once. Make three two-digit numbers whose sum is as close to 100 as possible.',rule:'sum-100',baseTen:true,encourageAttempts:true}),
 make(51,'Adding 3-Digit Numbers',6,[[n(0,3),'+',n(3,3),'=',output]],{digits:digits.slice(1),category:'Addition',instruction:'Choose six different digits from 1 to 9 to make two three-digit numbers. Make a sum {mode}.',modes:[['greater','greater than 700'],['less','less than 700']],rule:'sum-700',sourceUrl:'https://www.openmiddle.com/adding-3-digit-numbers/'}),
 make(53,'Largest Area Rectangle',3,[[{type:'label',text:'Length'},n(0),{type:'label',text:'Width'},s(2)]],{category:'Geometry',instruction:'Choose digits from 0 to 9 to make a rectangle with the largest possible area. Use each chosen digit at most once.',rule:'area',leading:[0],visual:'rectangle'}),
 make(56,'Closest Difference to 200',6,[[n(0,3),'−',n(3,3),'=',output]],{digits:digits.slice(1),category:'Subtraction',instruction:'Choose six different digits from 1 to 9 to make two three-digit numbers. Make the difference as close to 200 as possible. The calculated answer may repeat digits.',rule:'difference-200',visual:'subtraction',sourceUrl:'https://www.openmiddle.com/closest-difference-to-200/'}),
 make(57,'Closest Difference to 200 – Problem 2',9,[[n(0,3),'−',n(3,3),'=',n(6,3)]],{digits:digits.slice(1),category:'Subtraction',instruction:'Use every digit from 1 to 9 exactly once across all nine spaces. Make a true subtraction equation with a difference as close to 200 as possible.',rule:'difference-200',visual:'subtraction',subtractionSlots:6,sourceUrl:'https://www.openmiddle.com/closest-difference-to-200-problem-2/'}),
 make(58,'Area and Perimeter Double / Quadruple',4,[[{type:'label',text:'Smaller rectangle'},s(0),'×',s(1)],[{type:'label',text:'Larger rectangle'},s(2),'×',s(3)]],{category:'Geometry',instruction:'Use each digit at most once. Compared with the smaller rectangle, give the larger rectangle {mode}.',modes:[['both','2× perimeter and 4× area'],['perimeter','2× perimeter'],['area','4× area']],rule:'scale-rectangles',visual:'rectangles'}),
 make(68,'Missing Digits',4,[[{type:'group',parts:['4',n(0)]},'−',{type:'group',parts:['1',n(2)]},'=',output]],{digits:digits.slice(1),unique:false,category:'Subtraction',instruction:'Fill the four spaces with digits 1 to 9 so the answer is closer to 200 than 300. Use the movable digits {mode}. The printed 4 and 1 stay in place.',modes:[['free','with repetition allowed'],['unique','at most once each']],rule:'closer-200-than-300',visual:'subtraction',subtractionDigits:['4',0,1,'1',2,3],sourceUrl:'https://www.openmiddle.com/missing-digits/'}),
 make(69,'Multiply and Divide Within a Hundred 1',5,[[s(0),'×',s(1),'=',n(2),'÷',s(4)]],{digits:digits.slice(2),category:'Multiplication',instruction:'Use digits 2 to 9 at most once. Make a true equation. Choose a common value {mode}.',modes:[['any','of any size'],['greater','greater than 30'],['less','less than 30']],rule:'multiply-divide'}),
 make(71,'Multiplying Multiples of Ten 1',5,[[s(0),'×',{type:'group',parts:[s(1),'0']},'=',n(2,3)]],{category:'Multiplication',instruction:'Use each movable digit at most once. The printed 0 stays in place. Make a true equation with a product {mode}.',modes:[['greater','greater than 500'],['less','less than 500']],rule:'multiple-ten',leading:[1,2]}),
 make(73,'Multiplying a Two-Digit Number by a Single-Digit Number',3,[[n(0),'×',s(2),'=',output]],{digits:[1,2,3,4],category:'Multiplication',instruction:'Choose three different digits from 1 to 4. Make the largest possible product of a two-digit number and a one-digit number.',rule:'largest-product',sourceUrl:'https://www.openmiddle.com/multiplying-a-two-digit-number-by-a-single-digit-number/'}),
 make(81,'Rounding 1',6,[[n(0,3),'and',n(3,3)]],{category:'Rounding',instruction:'Use digits 0 to 9 at most once across both numbers. Make two different three-digit numbers that both round to 500 to the nearest hundred.',rule:'round-pair',leading:[0,3],sourceUrl:'https://www.openmiddle.com/rounding-1/'}),
 make(82,'Rounding 2',3,[[n(0,3),{type:'label',text:'rounds to'},output]],{category:'Rounding',instruction:'Use digits 0 to 9 at most once. Make the greatest possible three-digit number that rounds to 500 to the nearest hundred.',rule:'largest-round-500',leading:[0],sourceUrl:'https://www.openmiddle.com/rounding-2/'}),
 make(84,'Subtracting 3-Digit Numbers 1',6,[[n(0,3),'−','291','=',n(3,3)]],{digits:digits.slice(1),category:'Subtraction',instruction:'Make two different true equations. Use each movable digit from 1 to 9 at most once within each equation. You may reuse the digits for the second equation. The printed 291 does not use bank digits.',rule:'subtract-291',visual:'subtraction',subtractionDigits:[0,1,2,'2','9','1'],pairCount:2,sourceUrl:'https://www.openmiddle.com/subtracting-3-digit-numbers-1/'}),
 make(85,'Subtracting 3-Digit Numbers 2',6,[[n(0,3),'−',n(3,3),'=',output]],{digits:digits.slice(1),category:'Subtraction',instruction:'Choose six different digits from 1 to 9 to make two three-digit numbers. Make the difference as close to 329 as possible. The calculated answer may repeat digits.',rule:'difference-329',visual:'subtraction',sourceUrl:'https://www.openmiddle.com/subtracting-3-digit-numbers-2/'}),
 make(86,'Subtraction with Zeros',7,[[{type:'group',parts:[s(0),'000']},'−',n(1,3),'=',n(4,3)]],{digits:digits.slice(1),category:'Subtraction',instruction:'Use digits 1 to 9 at most once in the seven spaces. Make a true equation with the {mode} difference. The three printed zeros stay fixed.',modes:[['greatest','greatest'],['smallest','smallest']],rule:'subtract-zeros',sourceUrl:'https://www.openmiddle.com/subtraction-with-zeros/'}),
 make(89,'Adding Mixed Numbers 4',6,[[{type:'group',parts:[s(0),f(s(1),'8')]},'+',{type:'group',parts:[s(2),f(s(3),'8')]},'=',{type:'group',parts:[s(4),f(s(5),'8')]}]],{digits:digits.slice(1),category:'Fractions',instruction:'Use digits 1 to 9 at most once in the six spaces to make a true equation. Each fractional part must be less than one. The printed 8s stay fixed.',rule:'mixed-eighths',sourceUrl:'https://www.openmiddle.com/adding-mixed-numbers-4/'}),
 make(90,'Adding Mixed Numbers 5',6,[[{type:'group',parts:[s(0),f(s(1),'8')]},'+',{type:'group',parts:[s(2),f(s(3),'8')]},'=',{type:'group',parts:[s(4),f(s(5),'8')]}]],{digits:digits.slice(1),category:'Fractions',instruction:'Use digits 1 to 9 at most once in the six spaces to make a true equation with the smallest possible sum. Each fractional part must be less than one. The printed 8s stay fixed.',rule:'smallest-mixed-eighths',sourceUrl:'https://www.openmiddle.com/adding-mixed-numbers-5/'}),
 make(94,'Comparing Fractions',8,[[f(s(0),s(1)),'>',f(s(2),s(3))],[f(s(4),s(5)),'=',f(s(6),s(7))]],{digits:digits.slice(1),category:'Fractions',instruction:'Use digits 1 to 9 at most once across both statements. Make the comparison and equality true.',rule:'compare-fractions'}),
 make(107,'Comparing Decimals 1',8,[[{type:'group',parts:[s(0),'.',n(1,3)]}],[{type:'group',parts:[s(4),'.',n(5,3)]}]],{category:'Decimals',instruction:'Use digits 0 to 9 at most once across both decimals. Make one decimal greater than 5 and the other less than 5.',rule:'decimals-around-five',sourceUrl:'https://www.openmiddle.com/comparing-decimals-1/'}),
 make(108,'Comparing Decimals 2',8,[[{type:'group',parts:[s(0),'.',n(1,3)]}],[{type:'group',parts:[s(4),'.',n(5,3)]}]],{category:'Decimals',instruction:'Use digits 0 to 9 at most once across both decimals. Make two decimals on opposite sides of 5, equally far from 5 and as close to 5 as possible.',rule:'closest-decimals-five',sourceUrl:'https://www.openmiddle.com/comparing-decimals-2/'}),
 make(109,'Equivalent Fractions',7,[[f(s(0),s(1)),'=',f(s(2),s(3)),'=',f(s(4),n(5))]],{category:'Fractions',instruction:'Use each digit at most once. Make three equivalent fractions.',rule:'equivalent-fractions',leading:[5]}),
 make('109-comparing-fractions', 'Comparing Fractions 1', 4, [[f(s(0),s(1)),'<',f('1','2')],[f(s(2),s(3)),'>',f('1','2')]], {
  ...fractionComparison, displayId: 109, benchmark: [1, 2], rule: 'fractions-around-half',
  instruction: 'Use digits 1 to 9 at most once. Build one fraction below 1/2 and another above 1/2. The printed digits stay fixed.',
  sourceUrl: 'https://www.openmiddle.com/comparing-fractions/',
 }),
 make(110, 'Comparing Fractions 2', 8, [[f(s(0),s(1)),'=',f(s(2),s(3))],[f(s(4),s(5)),'>',f(s(6),s(7))]], {
  ...fractionComparison, rule: 'equal-and-greater-fractions',
  instruction: 'Use digits 1 to 9 at most once to make both fraction statements true.',
  sourceUrl: 'https://www.openmiddle.com/comparing-fractions-4/',
 }),
 make(111, 'Comparing Fractions 3', 2, [[f(s(0),s(1))]], {
  ...fractionComparison, benchmark: [5, 11], rule: 'closest-fraction-to-5-elevenths',
  instruction: 'Use digits 1 to 9 at most once to build the fraction closest to 5/11.',
  sourceUrl: 'https://www.openmiddle.com/comparing-fractions-2/',
 }),
 make(112, 'Comparing Fractions 4', 6, [[f(s(0),s(1)),'<',f(s(2),s(3)),'<',f(s(4),s(5))]], {
  ...fractionComparison, rule: 'increasing-fractions',
  instruction: 'Use digits 1 to 9 at most once. Build three fractions in increasing order.',
  sourceUrl: 'https://www.openmiddle.com/comparing-fractions-3/',
 }),
 make(113,'Comparing Hundredths and Tenths, Fractions and Decimals 1',6,[[{type:'group',parts:['0.',n(0)]},'<',f(s(2),'10'),'<','0.65','<',f(n(3),'100'),'<',{type:'group',parts:['0.',s(5)]}]],{digits:digits.slice(1),category:'Decimals',rule:'ordered-decimals'}),
 make(114,'Comparing Hundredths and Tenths, Fractions and Decimals 2',6,[[{type:'group',parts:['0.',s(0)]},'<',{type:'group',parts:[f(s(1),'10'),'+',f(n(2),'100')]},'<',{type:'group',parts:['0.',n(4)]},'<','0.75']],{digits:digits.slice(1),category:'Decimals',rule:'ordered-sum'}),
 make(116,'Fraction and Decimal',4,[[f(s(0),s(1)),'=',{type:'group',parts:[s(2),'.',s(3)]}]],{category:'Fractions',instruction:'Use each digit at most once to make an equal fraction and decimal.',rule:'fraction-decimal'}),
 make(117,'Create A Pattern',8,[[n(0),',',n(2),',',n(4),',',n(6),', …']],{category:'Patterns',instruction:'Use digits 0 to 9 at most once in four two-digit numbers. Make a pattern that increases or decreases by the same amount each time.',rule:'constant-pattern',leading:[0,2,4,6],sourceUrl:'https://www.openmiddle.com/create-a-pattern/'}),
 make(118,'Decimals on a Number Line',10,[[{type:'label',text:'Left tick'},{type:'group',parts:[s(0),'.',n(1,3)]}],[{type:'label',text:'Middle tick'},{type:'group',parts:['10.',n(4)]}],[{type:'label',text:'Right tick'},{type:'group',parts:[n(6),'.',n(8)]}]],{category:'Decimals',instruction:'Use digits 0 to 9 once each in the ten spaces to make the numbers increase from left to right on the number line. The printed 10 stays fixed and does not use bank digits.',rule:'decimal-line',leading:[6],visual:'decimal-line',sourceUrl:'https://www.openmiddle.com/decimals-on-a-number-line/'}),
 make(119,'Decomposing Tenths and Hundredths',5,[[f(s(0),'10'),'+',f(s(1),'10'),'+',f(s(2),'10'),'+',f(n(3),'100'),'=',{type:'group',parts:['1',f('1','10')]}]],{category:'Decimals',rule:'decompose-decimal'}),
 make(178,'Decimal Addition 2',6,decimalAdditionRows(),{digits:digits.slice(1),category:'Decimals',instruction:'Use digits 1 to 9 at most once across both addends and the sum. Fill all six spaces to make the equation true.',rule:'decimal-addition',sourceUrl:'https://www.openmiddle.com/decimal-addition-2/'}),
 make(179,'Decimal Addition 3',6,decimalAdditionRows(),{digits:digits.slice(1),category:'Decimals',instruction:'Use digits 1 to 9 at most once across both addends and the sum. Fill all six spaces to make a true equation with the greatest possible sum.',rule:'greatest-decimal-sum',sourceUrl:'https://www.openmiddle.com/decimal-addition-3/'}),
 make(180,'Decimal Product Close to 50',4,[[{type:'group',parts:[s(0),'.',s(1)]},'×',{type:'group',parts:[s(2),'.',s(3)]},'=',output]],{digits:digits.slice(1),category:'Decimals',instruction:'Use each digit at most once. Make a product as close to 50 as possible.',rule:'product-50'}),
 make(219,'Order of Operations',4,[[s(0),'+','(',s(1),'−',s(2),')','×',s(3),'=',output]],{category:'Operations',instruction:'Use each digit at most once. Create a value {mode}.',modes:[['20','greater than 20'],['40','greater than 40'],['60','greater than 60']],rule:'order-operations'}),
 make(246,'Decimal Addition',7,decimalAdditionRows(2),{category:'Decimals',instruction:'Use digits 0 to 9 at most once across both addends and the sum. Fill all seven spaces to make the equation true. If the sum is less than 10, put 0 in its tens place.',rule:'decimal-addition',sourceUrl:'https://www.openmiddle.com/decimal-addition/'}),
 make(278,'Percent of a Quantity',6,[[f(n(0),n(2)),'=',{type:'group',parts:[n(4),'%']}]],{category:'Percent',rule:'percent-fraction',leading:[0,2,4]}),
 make(279,'Scaling a Number by a Percent',6,[[{type:'group',parts:[n(0),'%']},'of',n(2),'=',n(4)]],{unique:false,category:'Percent',instruction:'Make a true sentence with three two-digit numbers. Use the movable digits {mode}.',modes:[['free','with repetition allowed'],['unique','at most once each']],rule:'percent-of',leading:[0,2,4]}),
 make(353,'Probability with Bags of Marbles',5,[[{type:'label',text:'Bag A'},s(0),'red +',s(1),'blue'],[{type:'label',text:'Bag B'},s(2),'red +',n(3),'green']],{digits:digits.slice(1),category:'Probability',instruction:'Use digits 1 to 9 without repeating. Make the probability of drawing a red marble equal in both bags. The number of green marbles must have two digits.',rule:'marbles',visual:'marbles'}),
 make(357,'Rolling Different Dice with the Same Probability',4,[[{type:'label',text:'Sum'},s(0),{type:'label',text:'with two'},s(1),{type:'label',text:'sided dice'}],[{type:'label',text:'Sum'},s(2),{type:'label',text:'with two'},s(3),{type:'label',text:'sided dice'}]],{digits:digits.slice(1),category:'Probability',instruction:'Use each digit at most once. Make the two sums have the same probability using two fair dice numbered 1 to the number of sides. Choose possible sums and dice with at least two sides.',rule:'dice-probability'})
]

export const isUnique = (q,mode) => q.unique || mode==='unique'
// String entries are printed digits; numeric entries refer to movable spaces.
export const subtractionDigits = (q,values) => q.subtractionDigits
 ? q.subtractionDigits.map(ref=>typeof ref==='string'?Number(ref):values[ref])
 : values.slice(0,q.subtractionSlots??values.length)
export function evaluateNumericPairs(q,pairs) {
 const results=pairs.map(values=>evaluateNumeric(q,values))
 if(results.some(r=>r.state==='incomplete'))return {state:'incomplete',message:'Complete both equations with two different pairs.'}
 if(results.some(r=>r.state!=='success'))return {state:'progress',message:'Check both equations. Use each movable digit at most once within each pair.'}
 if(pairs[0].join(',')===pairs[1].join(','))return {state:'progress',message:'Both equations are true. Find a different pair for the second equation.'}
 return {state:'success',message:'Both equations are true and use two different pairs!'}
}
export function placeNumeric(slots,digit,target,q,mode) {
 if(!q.digits.includes(digit)||!Number.isInteger(target)||target<0||target>=q.slotCount) throw new Error('Invalid digit or space')
 const next=[...slots], source=isUnique(q,mode)?next.indexOf(digit):-1
 if(source===target)return next
 if(source>=0)next[source]=next[target]
 next[target]=digit
 return next
}
export function diceWays(sum,sides) { return Math.max(0,Math.min(sides,sum-1)-Math.max(1,sum-sides)+1) }
const fmt = value => Number(value.toFixed(6)).toString()
export function evaluateNumeric(q,a,mode=q.modes?.[0][0]) {
 const result=(state,message,value=null)=>({state,message,value})
 if(a.length!==q.slotCount || a.some(v=>v===null))return result('incomplete','Fill every space to see feedback.')
 if(a.some(v=>!q.digits.includes(v)))return result('invalid','Use digits from the bank.')
 if(isUnique(q,mode)&&new Set(a).size!==a.length)return result('invalid','Use each digit only once.')
 if(q.leading?.some(i=>a[i]===0))return result('invalid','A multi-digit number cannot begin with zero.')
 const num=(i,count=2)=>a.slice(i,i+count).reduce((x,y)=>10*x+y,0)
 const check=(yes,message)=>result(yes?'success':'progress',message)
 const target=(value,goal,label='Value')=>result(value===goal?'success':'progress',`${label}: ${fmt(value)}. Distance from ${goal}: ${fmt(Math.abs(value-goal))}.`,fmt(value))
 switch(q.rule) {
 case 'mixed-eighths':case 'smallest-mixed-eighths':{if([1,3,5].some(i=>a[i]>=8))return result('invalid','Use a numerator from 1 to 7 so each fractional part is less than one.');const left=8*a[0]+a[1]+8*a[2]+a[3],right=8*a[4]+a[5],trueEquation=left===right,optimal=q.rule==='mixed-eighths'||left===35;return check(trueEquation&&optimal,`The two addends total ${Math.floor(left/8)} ${left%8}/8. ${!trueEquation?'Make the mixed number after the equals sign match the sum.':optimal?'Your equation meets the goal.':'Your equation is true. Can you make a smaller sum?'}`)}
 case 'decimals-around-five':case 'closest-decimals-five':{const left=num(0,4),right=num(4,4),d1=Math.abs(left-5000),d2=Math.abs(right-5000),opposite=(left<5000&&right>5000)||(right<5000&&left>5000),format=value=>(value/1000).toFixed(3);if(q.rule==='decimals-around-five')return check(opposite,`${format(left)} and ${format(right)}. ${opposite?'One is below 5 and the other is above 5.':'Make one decimal below 5 and the other above 5.'}`);return check(opposite&&d1===d2&&d1===13,`Distances from 5: ${format(d1)} and ${format(d2)}. ${!opposite?'Place one decimal on each side of 5.':d1!==d2?'Make the distances equal.':d1===13?'Closest possible equal distances.':'The distances are equal. Can you get closer to 5?'}`)}
 case 'constant-pattern':{const values=[num(0),num(2),num(4),num(6)],step=values[1]-values[0],steps=values.slice(1).map((value,i)=>value-values[i]);return check(step!==0&&steps.every(value=>value===step),`Changes: ${steps.map(value=>value>0?'+'+value:value).join(', ')}. ${steps.every(value=>value===step)&&step!==0?'The change is constant.':'Use the same change between every pair.'}`)}
 case 'decimal-line':{const left=num(0,4),middle=10000+num(4)*10,right=num(6,4)*10;return check(left<middle&&middle<right,`${(left/1000).toFixed(3)} < ${(middle/1000).toFixed(2)} < ${(right/1000).toFixed(2)} ${left<middle&&middle<right?'is true.':'is not yet in increasing order.'}`)}
 case 'order-numbers':{const values=[num(0),35,num(2),41,num(4),num(6),88,num(8),107],ordered=values.every((value,index)=>index===0||values[index-1]<value);return check(ordered,`${values.join(' < ')} ${ordered?'is in increasing order.':'is not yet in increasing order.'}`)}
 case 'sum-700':{const sum=num(0,3)+num(3,3),meets=mode==='greater'?sum>700:sum<700;return result(meets?'success':'progress',`Sum: ${sum}. ${meets?'The sum meets your goal.':`Make the sum ${mode==='greater'?'greater':'less'} than 700.`}`,String(sum))}
 case 'largest-product':{const product=num(0)*a[2];return result(product===128?'success':'progress',`Product: ${num(0)} × ${a[2]} = ${product}. ${product===128?'Largest possible product.':'Try another arrangement to increase the product.'}`,String(product))}
 case 'round-pair':{const left=num(0,3),right=num(3,3),round=value=>Math.round(value/100)*100;return check(round(left)===500&&round(right)===500&&left!==right,`${left} rounds to ${round(left)}; ${right} rounds to ${round(right)}. Round both to 500 to the nearest hundred.`)}
 case 'largest-round-500':{const value=num(0,3),rounded=Math.round(value/100)*100;return result(value===549?'success':'progress',`${value} rounds to ${rounded} to the nearest hundred. ${value===549?'Greatest possible number.':rounded===500?'It rounds to 500. Can you make a greater number?':'Make a number that rounds to 500.'}`,String(rounded))}
 case 'subtract-zeros':{const left=a[0]*1000,right=num(1,3),difference=num(4,3),trueEquation=left-right===difference,goal=mode==='smallest'?342:658;return result(trueEquation&&difference===goal?'success':'progress',`${left} − ${right} = ${left-right}. ${!trueEquation?'Check the three digits after the equals sign.':difference===goal?`You found the ${mode==='smallest'?'smallest':'greatest'} possible difference.`:`The equation is true. Try a ${mode==='smallest'?'smaller':'greater'} difference.`}`,String(left-right))}
 case 'make-ten': {const sums=Array.from({length:5},(_,i)=>a[i*2]+a[i*2+1]);return check(sums.every(x=>x===10),`Row sums: ${sums.join(', ')}. ${sums.every(x=>x===10)?'Every row makes ten.':'Each row needs to make ten.'}`)}
 case 'single-add': return check(a[0]+a[1]===a[2],`${a[0]} + ${a[1]} = ${a[0]+a[1]}. ${a[0]+a[1]===a[2]?'Your equation is true.':'Try another arrangement.'}`)
 case 'equal-sums': {const sums=Array.from({length:5},(_,i)=>a[i*2]+a[i*2+1]);return check(sums.every(x=>x===sums[0]),`Sums: ${sums.join(', ')}. ${sums.every(x=>x===sums[0])?'All five are equal.':'Make all five equal.'}`)}
 case 'difference': {const size=q.slotCount/2,d=num(0,size)-num(size,size),goal=mode==='largest'?86:size===2?2:3;if(d<=0)return result('invalid','Make the first number larger so the difference is positive.',String(d));return result(d===goal?'success':'progress',`Difference: ${d}. ${d===goal?'You found the '+(mode==='largest'?'largest':'smallest positive')+' possible difference.':'Keep exploring '+(mode==='largest'?'larger':'smaller positive')+' differences.'}`,String(d))}
 case 'difference-200': {const d=num(0,3)-num(3,3),distance=Math.abs(d-200),entered=q.slotCount===9?num(6,3):null,best=q.slotCount===9?4:2; if(entered!==null&&entered!==d)return result('progress',`Difference: ${d}. Your answer is ${entered}. Make the equation true.`,String(d));return result(distance===best?'success':'progress',`Difference: ${d}. Distance from 200: ${distance}.${distance===best?' Closest possible!':' Try another arrangement to get closer.'}`,String(d))}
 case 'closer-200-than-300': {const d=400+num(0)-100-num(2),near200=Math.abs(d-200),near300=Math.abs(d-300);return result(near200<near300?'success':'progress',`Difference: ${d}. Distance from 200: ${near200}; from 300: ${near300}. ${near200===near300?'The answer is equally close to both.':near200<near300?'Closer to 200!':'Try an answer closer to 200 than 300.'}`,String(d))}
 case 'subtract-291': {const d=num(0,3)-291;return result(d===num(3,3)?'success':'progress',`${num(0,3)} − 291 = ${d}. ${d===num(3,3)?'Your equation is true.':'Check the answer digits.'}`,String(d))}
 case 'difference-329': return target(num(0,3)-num(3,3),329,'Difference')
 case 'near-39':return target(num(0)-num(2),39,'Difference')
 case 'sum-100':return target(num(0)+num(2)+num(4),100,'Sum')
 case 'area': {const area=num(0)*a[2];if(a[2]===0)return result('invalid','Both rectangle dimensions must be positive.');return result(area===(q.unique?783:891)?'success':'progress',`Area: ${num(0)} × ${a[2]} = ${area} square units. ${area===(q.unique?783:891)?'Largest possible area.':'Try another arrangement to increase the area.'}`,String(area))}
 case 'scale-rectangles':{if(a.includes(0))return result('invalid','Rectangle dimensions must be positive.');const p=2*(a[0]+a[1]),P=2*(a[2]+a[3]),r=a[0]*a[1],R=a[2]*a[3],per=P===2*p,area=R===4*r;return check(mode==='perimeter'?per:mode==='area'?area:per&&area,`Perimeters: ${p} and ${P}; ${per?'double':'not double'}. Areas: ${r} and ${R}; ${area?'quadruple':'not quadruple'}.`)}
 case 'multiply-divide': {const left=a[0]*a[1],right=num(2)/a[4],trueEquation=left*a[4]===num(2),meets=mode==='greater'?left>30:mode==='less'?left<30:true;return check(trueEquation&&meets,`Left side: ${left}. Right side: ${fmt(right)}. ${!trueEquation?'The sides must match.':!meets?'The equation is true; try the selected size goal.':'The equation meets your goal.'}`)}
 case 'multiple-ten': {const p=a[0]*a[1]*10,goal=mode==='greater'?p>500:p<500;return check(p===num(2,3)&&goal,`${a[0]} × ${a[1]*10} = ${p}. ${p!==num(2,3)?'Check the product digits.':!goal?'Try the selected size goal.':'Your equation meets the goal.'}`)}
 case 'compare-fractions':return check(a[0]*a[3]>a[2]*a[1]&&a[4]*a[7]===a[6]*a[5],`Comparison is ${a[0]*a[3]>a[2]*a[1]?'true':'false'}; equality is ${a[4]*a[7]===a[6]*a[5]?'true':'false'}.`)
 case 'fractions-around-half':{const relation=(top,bottom)=>2*top<bottom?'less than':2*top===bottom?'equal to':'greater than';return check(2*a[0]<a[1]&&2*a[2]>a[3],`${a[0]}/${a[1]} is ${relation(a[0],a[1])} 1/2. ${a[2]}/${a[3]} is ${relation(a[2],a[3])} 1/2.`)}
 case 'equal-and-greater-fractions': {
  const equal = a[0] * a[3] === a[2] * a[1]
  const greater = a[4] * a[7] > a[6] * a[5]
  return check(equal && greater, `The first statement is ${equal ? 'true' : 'false'}. The second statement is ${greater ? 'true' : 'false'}.`)
 }
 case 'closest-fraction-to-5-elevenths': {
  const [numerator, denominator] = a
  const difference = Math.abs(11 * numerator - 5 * denominator)
  // The smallest possible distance with two distinct digits is 1/99.
  if (difference * 9 === denominator) return check(true, 'You found the closest possible fraction to 5/11.')
  return check(false, `Your fraction is about ${fmt(difference / (11 * denominator))} away from 5/11. Can you get closer?`)
 }
 case 'increasing-fractions': {
  const increasing = a[0] * a[3] < a[2] * a[1] && a[2] * a[5] < a[4] * a[3]
  return check(increasing, increasing ? 'Your fractions increase from left to right.' : 'Make each fraction strictly greater than the one before it.')
 }
 case 'equivalent-fractions':if(!a[1]||!a[3]||!num(5))return result('invalid','A denominator cannot be zero.');return check(a[0]*a[3]===a[2]*a[1]&&a[0]*num(5)===a[4]*a[1],`Fraction values: ${fmt(a[0]/a[1])}, ${fmt(a[2]/a[3])}, ${fmt(a[4]/num(5))}.`)
 case 'ordered-decimals':{const v=[num(0),a[2]*10,65,num(3),a[5]*10];return check(v.every((x,i)=>!i||v[i-1]<x),`${v.map(x=>fmt(x/100)).join(' < ')} ${v.every((x,i)=>!i||v[i-1]<x)?'is true.':'is not yet true.'}`)}
 case 'ordered-sum':{const v=[a[0]*10,a[1]*10+num(2),num(4),75];return check(v.every((x,i)=>!i||v[i-1]<x),`${v.map(x=>fmt(x/100)).join(' < ')} ${v.every((x,i)=>!i||v[i-1]<x)?'is true.':'is not yet true.'}`)}
 case 'fraction-decimal':if(!a[1])return result('invalid','A denominator cannot be zero.');return check(a[0]*10===a[1]*(a[2]*10+a[3]),`${a[0]}/${a[1]} = ${fmt(a[0]/a[1])}; your decimal is ${a[2]}.${a[3]}.`)
 case 'decompose-decimal':return target((10*(a[0]+a[1]+a[2])+num(3))/100,1.1,'Sum')
 case 'decimal-addition':
 case 'greatest-decimal-sum': {
  const sum = num(0) + num(2)
  const entered = num(4, q.slotCount - 4)
  if (sum !== entered) return check(false, 'Check that the two addends equal the sum you entered.')
  if (q.rule === 'decimal-addition') return check(true, 'Your equation is true.')
  return check(sum === 98, sum === 98
   ? 'You found the greatest possible sum.'
   : 'Your equation is true. Can you make a greater sum?')
 }
 case 'product-50':{const p=(a[0]*10+a[1])*(a[2]*10+a[3]),d=Math.abs(p-5000);return result(d===2?'success':'progress',`Product: ${fmt(p/100)}. Distance from 50: ${fmt(d/100)}.${d===2?' Closest possible!':''}`,fmt(p/100))}
 case 'order-operations':{const v=a[0]+(a[1]-a[2])*a[3];return result(v>Number(mode)?'success':'progress',`Value: ${v}; ${v>Number(mode)?'greater':'not greater'} than ${mode}. Parentheses, multiplication, then addition.`,String(v))}
 case 'percent-fraction':if(!num(2))return result('invalid','The denominator cannot be zero.');return check(num(0)*100===num(2)*num(4),`${num(0)}/${num(2)} = ${fmt(num(0)/num(2)*100)}%. Your percent is ${num(4)}%.`)
 case 'percent-of':return check(num(0)*num(2)===num(4)*100,`${num(0)}% of ${num(2)} = ${fmt(num(0)*num(2)/100)}. Your result is ${num(4)}.`)
 case 'marbles':return check(a[0]*(a[2]+num(3))===a[2]*(a[0]+a[1]),`P(red from A) = ${a[0]}/${a[0]+a[1]}; P(red from B) = ${a[2]}/${a[2]+num(3)}.`)
 case 'dice-probability':{if(a[1]<2||a[3]<2)return result('invalid','Use dice with at least two sides.');const w=diceWays(a[0],a[1]),v=diceWays(a[2],a[3]);if(!w||!v)return result('invalid','Choose a sum that can occur for each pair of dice.');return check(w*a[3]**2===v*a[1]**2,`Probabilities: ${w}/${a[1]**2} and ${v}/${a[3]**2}.`)}
 default:return result('invalid','This question has no evaluation rule.')
 }
}
