import {recipeMacros, MACROS} from '/tools/calculator-math.js';
const form=document.getElementById('recipe-form'),container=document.getElementById('ingredients'),output=document.getElementById('recipe-result'),error=document.getElementById('recipe-error'),tpl=document.getElementById('ingredient-template');
const addBtn=document.getElementById('add-ingredient');
function clear(){output.hidden=true;error.textContent='';}
function renumber(){const rows=[...container.children];rows.forEach((r,i)=>{r.querySelector('legend').textContent='Ingredient '+(i+1);let b=r.querySelector('.remove-ingredient');b.disabled=rows.length===1;b.setAttribute('aria-label','Remove ingredient '+(i+1));});addBtn.disabled=rows.length>=60;}
function add(values={},focus=false){if(container.children.length>=60)return;const row=tpl.content.firstElementChild.cloneNode(true);for(const [k,v] of Object.entries(values)){const f=row.querySelector('[data-field="'+k+'"]');if(f)f.value=v;}row.querySelector('.remove-ingredient').addEventListener('click',()=>{row.remove();renumber();clear();addBtn.focus();});container.appendChild(row);renumber();clear();if(focus)row.querySelector('input').focus();}
addBtn.addEventListener('click',()=>add({},true));form.addEventListener('input',clear);
form.addEventListener('submit',e=>{
 e.preventDefault();clear();
 try{
 const rows=[...container.children].map(row=>Object.fromEntries(['servings',...MACROS].map(k=>[k,row.querySelector('[data-field="'+k+'"]').valueAsNumber])));
 const r=recipeMacros(rows,document.getElementById('recipe-servings').valueAsNumber);
 for(const [group,vals] of Object.entries(r))for(const [k,v] of Object.entries(vals))document.getElementById(group+'-'+k).textContent=v.toLocaleString('en-US');
 output.hidden=false;output.focus();
 }catch(e){error.textContent=e.message;}
});
document.getElementById('recipe-reset').addEventListener('click',()=>{container.replaceChildren();form.reset();add();});
document.getElementById('recipe-example').addEventListener('click',()=>{container.replaceChildren();document.getElementById('recipe-servings').value=2;add({name:'Example ingredient A',servings:2,calories:200,protein_g:15,carbs_g:20,fat_g:6});add({name:'Example ingredient B',servings:1,calories:120,protein_g:4,carbs_g:20,fat_g:2});form.requestSubmit();});
add();
