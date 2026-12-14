// class Car {
//     constructor(newMarka,newModel,newYear,newColor,newComplect = 'comfort+',newPrice= 1000000){
//         this.type = 'Автомобиль'
//         this.marka = newMarka
//         this.model = newModel
//         this.year = newYear
//         this.color = newColor
//         this.complet = newComplect
//         this.price = newPrice
//     }
//     get markaInfo(){
//     return this.marka
//     }


//     set markaInfo(value){
//         this.marka = value
        
//     }

//     get priceInfo(){
//         return this.price
//     }

//     set priceInfo(value){
//         return this.price = value
//     }
// }


// let mashine = new Car ('RR','calinan',2026,'black')
// mashine.markaInfo = 'Rollse Royes '
// console.log(mashine.markaInfo);

// mashine.priceInfo = '100млн'

// console.log(mashine);


class Student{
    constructor(newName, newLastName, newGroup,newAge){
        this.name = newName
        this.lastName = newLastName
        this.group = newGroup
        this.age = newAge
    }
    set nameInfo(newName){
        if(newName.length < 4){
          return  alert( 'Слишком короткое имя')
        }
        this.nameInfo = newName
    }

    set ageInfo(newAge){
        if(newAge < 18){
            return alert('Слмшком короткий возраст')
        }
        this.ageInfo = newAge 
    }
}

let student = new Student('maga','magaev','2p2') 
student.nameInfo = 'gap'
student.ageInfo = 17
console.log(student);
