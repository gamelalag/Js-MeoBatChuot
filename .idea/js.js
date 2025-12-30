class Animal{
    _name;
    _weight;
    _speed;
    _isAlive = true;
    _sound

    constructor(name, weight, speed) {
        this._name = name;
        this._weight = weight;
        this._speed = speed;
        this._isLive = true;
    }
}
class Mouse extends Animal{
    constructor(name, weight, speed) {
        super(name, weight, speed);
    }
    makeSound() {
        console.log("chit chit chi")
    }
}
class Cat extends Animal{
    constructor(name, weight, speed) {
        super(name, weight, speed);
    }
    makeSound() {
        console.log("meo meo meo")
    }
    catchMouse(mouse){
        if(this._speed > mouse._speed){
            console.log("Da bat duoc chuot")
            return true;
        }else{
            console.log("khong duoi kip")
            return false;
        }

    }
    eatMouse(mouse){
        if(mouse._isAlive){
            this._weight +=mouse._weight;
            mouse._isAlive = false;
            console.log(`${this._name} đã ăn thịt ${mouse._name}. Cân nặng mới: ${this._weight}`);        }
    }
}
let mouse= new Mouse("Micke",1,2);
let cat = new Cat("Tom",2,3);
cat.makeSound();
mouse.makeSound();
cat.catchMouse(mouse);
cat.eatMouse(mouse);