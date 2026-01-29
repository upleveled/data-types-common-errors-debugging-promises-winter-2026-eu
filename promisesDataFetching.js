// // Simple example with fetch() and awaiting a Promise
// const response = await fetch(
//   'https://jsonplaceholder.example.com/zzzzzzzzzposts',
// );
// const data = await response.json();
// console.log(data);

import { fakeFetch } from './util/fakeFetch.js';

// // Creating Promises ourselves
// const promise = new Promise((resolve, reject) => {
//   setTimeout(
//     () => {
//       // resolve('abc');
//       reject(new Error('website is unavailable'));
//     },
//     // Wait for 2 seconds, eg. simulate slow website
//     2000,
//   );
// });

// console.log(await promise);

// console.log(Promise.resolve('abc'));
// console.log(Promise.reject(new Error('abc')));

const results = {
  youtubeResponse: '',
  googleResponse: '',
};

// Order of running: 1
fakeFetch('https://example.com/youtube')
  .then((youtubeResponse) => {
    results.youtubeResponse = youtubeResponse;
    // Order of running: either 3 or 4
    if (results.googleResponse) {
      console.log(results.youtubeResponse);
      console.log(results.googleResponse);
    }
  })
  .catch(() => {});

// Order of running: 2
fakeFetch('https://example.com/google')
  .then((googleResponse) => {
    results.googleResponse = googleResponse;
    // Order of running: either 3 or 4
    if (results.youtubeResponse) {
      console.log(results.youtubeResponse);
      console.log(results.googleResponse);
    }
  })
  .catch(() => {});

// Version closer to your code
console.log(await fakeFetch('https://example.com/youtube'));
console.log(await fakeFetch('https://example.com/google'));

// Version closer to your code (more efficient)
console.log(
  await Promise.all([
    fakeFetch('https://example.com/youtube'),
    fakeFetch('https://example.com/google'),
  ]),
);
