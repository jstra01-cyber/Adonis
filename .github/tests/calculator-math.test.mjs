// Synthetic results verified against both savings and initial energy preview paths on Dec 24, 2026.
// These fixtures only cover initial energy estimates; re-verify against the app when its engine changes.
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {test} from 'node:test';
const source=await fs.readFile(new URL('../../tools/calculator-math.js',import.meta.url),'utf8');
const {estimateEnergy,recipeMacros}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const fixtures=[
  {
    "input": {
      "units": "metric",
      "age": 35,
      "sex": "male",
      "weight": 73.5,
      "cm": 178,
      "activity": "moderate"
    },
    "expected": {
      "bmr": 1678,
      "tdee": 2600
    }
  },
  {
    "input": {
      "units": "imperial",
      "age": 30,
      "sex": "female",
      "weight": 150,
      "feet": 5,
      "inches": 6,
      "activity": "light"
    },
    "expected": {
      "bmr": 1417,
      "tdee": 1949
    }
  },
  {
    "input": {
      "units": "imperial",
      "age": 18,
      "sex": "male",
      "weight": 155,
      "feet": 5,
      "inches": 10,
      "activity": "sedentary"
    },
    "expected": {
      "bmr": 1729,
      "tdee": 2075
    }
  },
  {
    "input": {
      "units": "metric",
      "age": 80,
      "sex": "female",
      "weight": 57,
      "cm": 160,
      "activity": "sedentary"
    },
    "expected": {
      "bmr": 1009,
      "tdee": 1211
    }
  },
  {
    "input": {
      "units": "metric",
      "age": 52,
      "sex": "female",
      "weight": 86.3,
      "cm": 176.2,
      "activity": "active"
    },
    "expected": {
      "bmr": 1544,
      "tdee": 2663
    }
  },
  {
    "input": {
      "units": "imperial",
      "age": 43,
      "sex": "male",
      "weight": 195.4,
      "feet": 6,
      "inches": 0,
      "activity": "very_active"
    },
    "expected": {
      "bmr": 1819,
      "tdee": 3457
    }
  },
  {
    "input": {
      "units": "metric",
      "age": 28,
      "sex": "female",
      "weight": 64.2,
      "cm": 167.7,
      "activity": "very_active"
    },
    "expected": {
      "bmr": 1389,
      "tdee": 2638
    }
  },
  {
    "input": {
      "units": "imperial",
      "age": 66,
      "sex": "male",
      "weight": 180,
      "feet": 5,
      "inches": 11,
      "activity": "light"
    },
    "expected": {
      "bmr": 1619,
      "tdee": 2226
    }
  }
];
for(const [i,{input,expected}] of fixtures.entries())test('initial onboarding energy fixture '+(i+1),()=>assert.deepEqual(estimateEnergy(input),expected));
test('recipe editor totals and servings',()=>assert.deepEqual(recipeMacros([{servings:2,calories:200,protein_g:15,carbs_g:20,fat_g:6},{servings:1,calories:120,protein_g:4,carbs_g:20,fat_g:2}],2),{whole:{calories:520,protein_g:34,carbs_g:60,fat_g:14},per:{calories:260,protein_g:17,carbs_g:30,fat_g:7}}));
test('recipe editor display rounds half up',()=>assert.equal(recipeMacros([{servings:1,calories:101,protein_g:4,carbs_g:10,fat_g:2}],2).per.calories,51));
test('rejects unsupported ages and missing label nutrition',()=>{assert.throws(()=>estimateEnergy({...fixtures[0].input,age:15}));assert.throws(()=>recipeMacros([{servings:1,calories:100,protein_g:8,carbs_g:10}],1));});
