import { animalCount, isAnimal } from './imports/a.js';
import sum from './imports/b/c.js';

// Old CommonJS way of importing:
// const { animalCount, isAnimal } = require('./imports/a.js');
// Old CommonJS way of importing:
// const sum = require('./imports/b/c.js');

console.log(animalCount);

console.log('isAnimal()', isAnimal());

console.log(sum);
