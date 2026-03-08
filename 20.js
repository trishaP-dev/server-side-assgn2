class Stack{
    constructor(){
        this.items=[];
    }

    push(x){
        this.items.push(x);
    }

    search(x){
        return this.items.includes(x);
    }
}

let s=new Stack();
s.push(10);
s.push(20);

console.log(s.search(20));