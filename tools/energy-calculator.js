import {estimateEnergy} from '/tools/calculator-math.js';
const form=document.getElementById('energy-form'), output=document.getElementById('energy-result'),error=document.getElementById('energy-error');
const imperial=document.getElementById('imperial-fields'),metric=document.getElementById('metric-fields');
const weight=document.getElementById('weight'),unit=document.getElementById('units');
const setUnit=()=>{const m=unit.value==='metric';imperial.hidden=m;imperial.disabled=m;metric.hidden=!m;metric.disabled=!m;document.getElementById('weight-label').textContent=m?'Weight (kg)':'Weight (lb)';weight.min=m?34:75;weight.max=m?295:650;weight.value='';};
const clear=()=>{output.hidden=true;error.textContent='';};
unit.addEventListener('change',()=>{setUnit();clear();});form.addEventListener('input',clear);
form.addEventListener('submit',e=>{
 e.preventDefault();clear();
 try{
 const n=id=>document.getElementById(id).valueAsNumber;
 const r=estimateEnergy({units:unit.value,age:n('age'),sex:document.getElementById('sex').value,weight:n('weight'),feet:n('feet'),inches:n('inches'),cm:n('cm'),activity:document.getElementById('activity').value});
 document.getElementById('bmr-value').textContent=r.bmr.toLocaleString('en-US');
 document.getElementById('tdee-value').textContent=r.tdee.toLocaleString('en-US');
 output.hidden=false;output.focus();
 }catch(e){error.textContent=e.message;}
});
document.getElementById('energy-reset').addEventListener('click',()=>{form.reset();setUnit();clear();});
setUnit();
