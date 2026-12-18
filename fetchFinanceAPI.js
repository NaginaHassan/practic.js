class financeHandling {
    constructor(name,id,salary){
this.name = name;
this.id = id;
this.salary= salary;
    }
    async financeData(){
    let financeURL = await fetch("https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=IBM&apikey=demo");
    console.log(financeURL);
    let handleFinanceData = await financeURL.json();
    console.log(handleFinanceData);
    }
}
let financeHandlingService = new financeHandling("Nagina Hassan",134,435000);
