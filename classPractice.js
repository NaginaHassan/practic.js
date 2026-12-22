class dataManagement {
  constructor (name , age , marks){
    this.name = name;
    this.age = age;
    this.marks = marks
  }
  gradingSystem(){
    if(this.marks >= 400){
  console.log("GRADE A");
    } else if(this.marks >= 300){
  console.log("GRADE B");
    } else if(this.marks >= 200){
 console.log("GRADE C");
    } else {
      console.log("Fail");
  }
  }
  checkingResult(){
    if(this.marks >= 100){
      console.log("PASS");
    } else {
      console.log("WORK HARD TO IMPROVE");
    }
  }
  HandleMarks(){
    console.log("Congratulations",this.name ,"to get",this.marks);
  }
}
let dataManagementSystem = new dataManagement("Nagina Hassan",16,479);
  dataManagementSystem.gradingSystem();
dataManagementSystem.checkingResult();
dataManagementSystem.HandleMarks();
