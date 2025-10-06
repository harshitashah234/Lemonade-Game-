let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
let balance = Number(localStorage.getItem('balance')) || 0;
let moneyloaned = Number(localStorage.getItem('moneyloaned')) || 0;
let moneymade = Number(localStorage.getItem('moneymade')) || 0;
let revenue = Number(localStorage.getItem('revenue')) || 0;
let costs = Number(localStorage.getItem('costs')) || 0;
let profit = Number(localStorage.getItem('profit')) || 0;

let saving = Number(localStorage.getItem('saving')) || 0;
let spending = Number(localStorage.getItem('spending')) || 0;
 function withdraw()
{
   let choice = prompt("What type of withdrawal? (pay loan/cost/withdraw)");
  
   if(choice == "pay loan") {
     let pay = prompt("How much money are you paying back?");
     pay = Number(pay);
     moneyloaned = moneyloaned - pay;
     transactions.push("Payed $" + pay + " back");
     let acc = prompt("From which account? (saving/spending)");
     if(acc == "spending")
     {
       spending = spending - pay;
     }
     else{
       saving = saving - pay;
     }
      
   } else if(choice == "cost") {
        let cost4 = prompt("How much was the cost");
        cost4 = Number(cost4);
        costs = costs + cost4;
        profit = revenue - costs;
           transactions.push("Paid $" + cost4 + " for costs");
        let acc4 = prompt("Pay from which account(saving/spending)");
        if(acc4 == "saving")
        {
           saving = saving - cost4;
        }
        else{
           spending = spending-cost4;
        }
   } else if(choice == "withdraw") {
        let num = prompt("How much do you want to withdraw?");
   num = Number(num); 
   spending = spending - num;
    transactions.push("Withdrawed $" + num);
   }
  






    updateDisplay();
}


function deposit()
{
  let choice = prompt("What type of deposit?(loan/sale/transfer)");
  if(choice == "transfer"){
  let num = prompt("How much would you like to deposit?");
   num = Number(num);  // ADD THIS LINE
   let account = prompt("Which account (saving/spending)?");


if(account == "saving") {
   saving = saving + num;  // fixed order
   transactions.push("Added $" + num + " to savings account");
} else {
   spending = spending + num;  // fixed order
   transactions.push("Added $" + num + " to spending account");
}
  }
else if(choice == "loan"){
       let num1 = prompt("How much loan");
       num1 = Number(num1);
       moneyloaned = moneyloaned + num1;
       transactions.push(num1 + " loaned");
       spending = spending + num1;
  
   }
else{
    let numSold = prompt("How many did you sell");
    numSold = Number(numSold);
    let sellPrice = prompt("What's the price per item");
    sellPrice = Number(sellPrice);
    let costPer = prompt("What's the cost per item");
   costPer = Number(costPer);
   let saleAmnt = numSold * sellPrice;
   let costAmnt = numSold * costPer;
   profitAmnt = saleAmnt - costAmnt;
   revenue = revenue + saleAmnt;
   costs = costs + costAmnt;
   profit = revenue - costs;
   let account2 = prompt("What account should the money go to(saving/spending)?");
   if(account2 == "saving")
   {
       saving = saleAmnt + saving;
       transactions.push("Added $" + saleAmnt + " to saving account");
   }
   else
   {
       spending = saleAmnt + spending; t
       ransactions.push("Added $" + saleAmnt + " to spending account");
   }


}




updateDisplay();


}


function updateDisplay()
{


   //variables
   document.querySelector('#loaned-display').textContent = "money loaned $" + moneyloaned;
   document.querySelector('#made-display').textContent = "money made $" + profit;
    document.querySelector('#saving-display').textContent = "savings $" + saving;
     document.querySelector('#spending-display').textContent = "spending $" + spending;
    
   //transactions
   let html = "";
   for(let i = 0; i < transactions.length; i++)
   {
      html += "<p>- " + transactions[i] + "</p>";
   }
   document.querySelector('.transaction-history').innerHTML = html;

      localStorage.setItem('saving', saving);
      localStorage.setItem('spending', spending);
      localStorage.setItem('moneyloaned', moneyloaned);
      localStorage.setItem('revenue', revenue);
      localStorage.setItem('costs', costs);
      localStorage.setItem('profit', profit);
      localStorage.setItem('transactions', JSON.stringify(transactions));
}


updateDisplay();

document.querySelector('#go-back').onclick = function() {
    window.location.href = 'lemonade.html';
};

document.querySelector('.red').onclick = withdraw;
document.querySelector('.green').onclick = deposit;








