function timeConvert(min){
    let h = Math.floor(min/60);
    let m = min%60;

    return `${min} minutes = ${h} hour(s) and ${m} minute(s).`;
}

console.log(timeConvert(200));