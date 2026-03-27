// joke-generator.js

const fetch = require('node-fetch');

const getJoke = async () => {
    const response = await fetch('https://v2.jokeapi.dev/joke/Any');
    const data = await response.json();

    if (data.type === 'single') {
        console.log(data.joke);
    } else {
        console.log(`${data.setup} - ${data.delivery}`);
    }
};

getJoke();