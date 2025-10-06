let day = Number(localStorage.getItem('day')) || 1;
let weather = "";
let inventory = JSON.parse(localStorage.getItem('inventory')) || {
    lemons: 0, sugar: 0, cups: 0
};
let price = 1.00;
let customers_served = 0;
let spending = Number(localStorage.getItem('spending')) || 0;
let revenue = Number(localStorage.getItem('revenue')) || 0;
let costs = Number(localStorage.getItem('costs')) || 0;
let profit = Number(localStorage.getItem('profit')) || 0;



function updateDisplay()
{
    //finds the item by id and then updates text (looks for it in css)
    document.querySelector("#day-number").textContent = "Day: " + day;
    document.querySelector('#weather').textContent = "Weather: " + weather;
    document.querySelector("#spending-display").textContent = "Spending: " + spending;

    //inventory is an obj so u get each items value and then put it tg 
    let html = "lemons: " + inventory.lemons + " sugar: " + inventory.sugar + " cups: " + inventory.cups;
    
   //innerHTML u can put HTML inside the javascript 
    document.querySelector("#inventory-display").innerHTML = html; 
}

function generateWeather()
{
    //math.random gives either 0,1,2 and math.floor removes decimal
    let num = Math.floor(Math.random() * 3);

    if(num == 1)
    {
        weather = "Sunny";
    }
    else if(num == 2){
        weather = "Rainy"
    }
    else{
        weather = "Cloudy";
    }

}

function buySupplies()
{ 
    let item = prompt("What do you want to buy?(lemons: 0.50 /sugar: 0.30 /cups: 0.10");

    let num = prompt("How many would you like to buy?")
    num = Number(num);

    if(item == "lemons")
    {
        if(enoughMoney(item,num) )
        {
            spending = spending - (num * 0.50);
            inventory.lemons = inventory.lemons + num;
            localStorage.setItem('spending',spending);
            localStorage.setItem('inventory', JSON.stringify(inventory));
        }
        else{
            alert("You don't have enough money");
        }
    }
    else if(item == "sugar")
    {
        if(enoughMoney(item,num))
        {
            spending = spending - (num * 0.30);
            inventory.sugar = num + inventory.sugar;
            localStorage.setItem('spending',spending);
            localStorage.setItem('inventory', JSON.stringify(inventory));
        }
        else{
            alert("You don't have enough money");
        }
    }
    else
    {
        if(enoughMoney(item,num)) 
        {
            spending = spending - (num * 0.10);
            inventory.cups = num + inventory.cups;
            localStorage.setItem('spending',spending);
            localStorage.setItem('inventory', JSON.stringify(inventory));
        }
        else{
            alert("You don't have enough money");
        }
    }

   updateDisplay();
}


function enoughMoney(item, amount)
{
    let n = 0;
   if(item == "lemons")
   {
     n = 0.50 * amount;
   }
   else if(item == "sugar")
   {
     n = 0.30 * amount;
   }
   else{
     n = 0.10 * amount;
   }
   if(spending>=n)
   {
    return true
   }
   else
    return false;
}




function startSelling()
{
    //check if supplies exist
    if(inventoryCheck() == false)
    {
        alert("You don't have enough supplies");
   

    }
    else{

        let customers = getNumCustomers();

        price = Number(document.querySelector('#price-input').value);
        
        let todayRevenue = 0
        for(let p = 0; p < customers; p++)
        {
            let buyChance = numCustomersBuy();  // Get the max number
            let roll = Math.floor(Math.random() * 10) + 1
            if(roll <= buyChance) 
                {
            
                if(inventoryCheck()) 
                { 
                    
                    inventory.lemons = inventory.lemons - 1;
                    inventory.sugar = inventory.sugar - 1;
                    inventory.cups = inventory.cups - 1;
                    customers_served = customers_served + 1;
                    todayRevenue = todayRevenue + price;
                    costs = costs + 0.90;
            

                }
                else {  // ← Add this
                    alert("No inventory!");
                    break;
                    }

                }
            }
    

        let resultsText = "Customers served: " + customers_served + 
                "<br>Revenue: $" + todayRevenue + 
                "<br>Supplies left - Lemons: " + inventory.lemons + 
                " Sugar: " + inventory.sugar + 
                " Cups: " + inventory.cups;
        document.querySelector('#results').innerHTML = resultsText;
        updateDisplay(); //updates new display
        spending = Math.floor(spending + todayRevenue);
        revenue = revenue + todayRevenue;
        profit = Math.float(revenue - costs);
        day = day + 1; //advances to next day
        generateWeather(); // generates new weatjer
        customers_served = 0; //reseting customers served for next
        localStorage.setItem('day', day);
        localStorage.setItem('inventory', JSON.stringify(inventory));
        localStorage.setItem('spending', spending);
        localStorage.setItem('revenue', revenue);
        localStorage.setItem('costs', costs);
        localStorage.setItem('profit', profit);

        } 




    }





//decides num customer based on weather 
function getNumCustomers()
{
    let n = 0;
    if(weather == "Sunny")
    {
      n = Math.floor(Math.random() * (30-20) + 20);
    }
    else if(weather == "Cloudy")
    {
        n = Math.floor(Math.random() * (20-10+1) + 10);
    }
    else{
        n = Math.floor(Math.random() * (10-5+1)+5);
    }
    return n;
}

function numCustomersBuy()
{
    let num = 0;
    if(price <= 1)
    {
        num = 9;
    }
    else if(price > 1 && price < 2 )
    {
        num = 5;
    }
    else
        num = 3;

    return num;
}
//checks if supplies
function inventoryCheck()
{
if(inventory.lemons >= 1 && inventory.cups >= 1 && inventory.sugar >= 1) {
    return true;  
}
return false;  
}

document.querySelector('#reset-btn').onclick = function() {
    if(confirm("Are you sure? This will delete ALL your data and cannot be undone!")) {
        localStorage.clear();
        location.reload();
    }
};
document.querySelector('#bank-btn').onclick = function() {
    window.location.href = 'bank.html';
};

generateWeather();  
document.querySelector('#start-day-btn').onclick = startSelling;
document.querySelector('#buy-supplies-btn').onclick = buySupplies;
updateDisplay();

