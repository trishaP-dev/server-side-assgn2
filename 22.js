
class Rectangle{
    constructor(width,height){
        this.width=width;
        this.height=height;
    }

    area(){
        return this.width*this.height;
    }

    perimeter(){
        return 2*(this.width+this.height);
    }
}

let r=new Rectangle(5,3);

console.log("Area:",r.area());
console.log("Perimeter:",r.perimeter());