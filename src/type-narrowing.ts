// type narrowing
function processValue(value: string | number){
    if(typeof value === 'string') {
        console.log(`String value: ${value.toUpperCase()}`);
    } else {
        console.log(`Number value: ${value.toFixed(2)}`);
    }
}
processValue("hello! Web Developer");
processValue(34.5605585);