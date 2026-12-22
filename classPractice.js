class dataManagement {
  constructor (name , age , marks){
    this.name = name;
    this.age = age;
    this.marks = marks
  }
  HandleMarks(){
    console.log("Congratulations",this.name ,"to get",this.marks);
  }
}
let dataManagementSystem = new dataManagement("Nagina Hassan",16,479);

dataManagementSystem.HandleMarks();
