// Public arithmetic used by the AdonisIQ new-user energy estimate and recipe editor.
// No goal-specific nutrition prescriptions or private coaching policies are included.
const ACTIVITY = Object.freeze({sedentary:1.2,light:1.375,moderate:1.55,active:1.725,very_active:1.9});
export const MACROS = ['calories','protein_g','carbs_g','fat_g'];
function evenRound(x) {
  const n=Math.floor(x), fraction=x-n;
  return fraction===0.5 ? (n%2===0?n:n+1) : Math.round(x);
}
function valid(n,lo,hi){return Number.isFinite(n)&&n>=lo&&n<=hi;}
export function normalizeEnergyInput({units,age,sex,weight,feet,inches,cm,activity}) {
  if(!Number.isInteger(age)||!valid(age,18,80)||!['male','female'].includes(sex)||!Object.hasOwn(ACTIVITY,activity)) throw new Error('Check age, sex and activity level.');
  let weight_lbs,height_in;
  if(units==='metric'){
    if(!valid(weight,34,295)||!valid(cm,122,244)) throw new Error('Enter your height in cm and weight in kg within the supported adult range.');
    weight_lbs=Math.round((weight/0.45359237)*10)/10;
    height_in=Math.round((cm/2.54)*10)/10;
  } else if(units==='imperial'){
    if(!valid(weight,75,650)||!Number.isInteger(feet)||!Number.isInteger(inches)||!valid(inches,0,11)) throw new Error('Enter a valid height and weight.');
    height_in=feet*12+inches;weight_lbs=weight;
    if(!valid(height_in,48,96)) throw new Error('Enter a height from 4 to 8 feet.');
  } else throw new Error('Choose a unit system.');
  return {age,sex,weight_lbs,height_in,activity_level:activity};
}
export function estimateEnergy(input) {
  const p=normalizeEnergyInput(input);
  const kg=p.weight_lbs*0.453592, cm=p.height_in*2.54;
  const resting=10*kg+6.25*cm-5*p.age+(p.sex==='male'?5:-161);
  return {bmr:evenRound(resting),tdee:evenRound(resting*ACTIVITY[p.activity_level])};
}
export function recipeMacros(ingredients, servings) {
  if(!valid(servings,0.01,100)||!ingredients.length||ingredients.length>60) throw new Error('Enter the servings for the finished recipe and at least one ingredient.');
  const totals={calories:0,protein_g:0,carbs_g:0,fat_g:0};
  for(const i of ingredients) {
    if(!valid(i.servings,0.0001,5000)) throw new Error('Enter a positive number of label servings for every ingredient.');
    for(const k of MACROS) {
      if(!valid(i[k],0,k==='calories'?100000:25000)) throw new Error('Enter known nonnegative label values for all four nutrition fields. Use zero only when reported as zero.');
    }
    // Multiply the label serving by the entered number of label servings, then add.
    for(const k of MACROS) totals[k]+=i[k]*i.servings;
  }
  const whole={}, per={};
  for(const k of MACROS) {whole[k]=Math.round(totals[k]);per[k]=Math.round(totals[k]/servings);}
  return {whole,per};
}
