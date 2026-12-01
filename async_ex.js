// CALLBACKS

function findEven(limit, callback){
    let pairs = [];

    try{
        for (let i = 2; i < limit; i++){
            i % 2 === 0 && pairs.push(i);
        }
    } catch(e){
        callback(e, null);
        return;
    }   
     callback(null, pairs);
    }


findEven(100, (err, pairs) =>{
    if(err){
        console.error(err);
        return;
    }
    console.log(pairs);
})

// callback est une fonction anonyme, execute la fonction callback que lorsqu'on y passe 
// les paranthèses, pas de parantheses quand on la nomme dans la fonction

// PROMISES
// implicitement asynchrone car new Promise d'office asynchrone
function getPizza(type){
    return new Promise((resolve, reject) =>{
        console.log('Processing pizza order...');
        // set timeout est natif
        setTimeout(() => {
            if (type === 'hawai'){
                reject('we don\'t do that here');
            } else {
                resolve(`Pizza ${type} is ready`);
            }
        }, 2000);
    });
}

console.log(getPizza('meat'));
getPizza('meat')
// then = resolve et son message
.then((msg) => {
    console.log(msg);
})
// catch =  reject et son message
.catch((msg) => {
    console.error(msg);
})

// ASYNC/AWAIT

const main = async function(){
    const message = await getPizza('meat');
    console.log(message)
};

main();