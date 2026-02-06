// 1. Deposit some money 
// 2. determine number of lines to bet on 
// 2. collect a bet amount
// 4. spin the slot machine
// 5. check if the user won
// 6. give the user their winnings 
// 7. play again 

const prompt = require("prompt-sync")();

const ROWS = 3;
const COLS = 3;

const SYMBOLS_COUNT = {
    "A" : 2,
    "B" : 4,
    "C" : 6, 
    "D" : 8
}
const SYMBOL_VALUES = { 
    "A" : 5,
    "B" : 4,
    "C" : 3,
    "D" :2
}









const deposit = () =>{
    while(true)
    {
        const depositamt = prompt("Enter a deposit amount: ");
    //by default the deposit amout is in the form of string which is returned by the prompt we need to convert that into a number or integer
    const numberdepositamt = parseFloat(depositamt); 
    //this parsefloat functions takes the string value and converts that into a float value 
    if(isNaN(numberdepositamt) || numberdepositamt <=0 )
    {
        console.log("Invalid deposit amount, try again! ");
    }else {
        return numberdepositamt;
    }
    }

};

const getnumberoflines = () =>{
     while(true)
    {
        const numberoflines = prompt("Enter the number of lines to bet on(1-3): ");
    
    const lines = parseFloat(numberoflines); 
    
    if(isNaN(lines) || lines <=0 || lines>3  )
    {
        console.log("Invalid number of lines, try again! ");
    }else {
        return lines;
    }
    }
}

//3.

const getbet = (balance,lines) =>{
     while(true)
    {
        const bet = prompt("Enter the  bet per line: ");
    
    const numberbet = parseFloat(bet); 
    
    if(isNaN(numberbet) || numberbet <=0 || numberbet>balance/lines  )
    {
        console.log("Invalid Bet, try again! ");
    }else {
        return numberbet;
    }
    }
}

const spin = () => {
    const symbols = [];
    for(const [symbol,count] of Object.entries(SYMBOLS_COUNT)){
        for(let i =0;i<count;i++)
        {
            symbols.push(symbol);
        }
    }
    const reels = [];
    for(let i = 0; i<COLS;i++){
        reels.push([]);
        const reelsymbols = [...symbols];
        for(let j = 0;j<ROWS; j++)
        {
            const randomindex = Math.floor(Math.random() * reelsymbols.length);
            const selectedSymbol = reelsymbols[randomindex];
            reels[i].push(selectedSymbol);
            reelsymbols.splice(randomindex,1);
        }
    }
    return reels;
    
};

const transpose = (reels) =>{
    const rows = [];
    for(let i=0;i<ROWS;i++)
    {
        rows.push([]);
        for(let j=0;j<COLS;j++)
        {
            rows[i].push(reels[j][i]);
        }
    }
    return rows;
};

const printrows = (rows) =>{
    for(const row of rows){
        let rowstring = "";
        for(const [i,symbol] of row.entries()){
            rowstring +=symbol
            if(i!= rows.length-1){
                rowstring += " | "
            }
        }
        console.log(rowstring);
    }
};

const getwinnings = (rows,bet,lines) => {
    let winnings = 0;
    for(let row = 0;row<lines;row++)
    {
        const symbols = rows[row];
        let allsame = true;

        for(const symbol of symbols){
            if(symbol!=symbols[0]){
                allsame = false;
                break;
            }
        }
        if(allsame){
            winnings += bet*SYMBOL_VALUES[symbols[0]];
        }
    }
    return winnings
}

const game = () =>{
    let balance = deposit();
    while(true){
        console.log("You have a balance of $" +balance);
        const lines = getnumberoflines();
        const bet = getbet(balance,lines);
        balance -= bet*lines;
        const reels = spin();
        const rows = transpose(reels);
        printrows(rows);
        const winnings = getwinnings(rows,bet,lines);
        balance+=winnings;
        console.log("You won, $"+ winnings.toString());

        if(balance<=0){
            console.log("You ran out of money!");
            break;
        }
        const playagain = prompt("Do you want to play again? (y/n) ");

        if(playagain!="y")break;
    }
    


};


game();



