try{
    let data = JSON.parse("{name:'John'}"); // invalid JSON
}
catch(e){
    if(e instanceof SyntaxError){
        console.log("Invalid JSON format");
    }
}