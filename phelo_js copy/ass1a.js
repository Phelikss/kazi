let grossincome =36000;


if (grossincome<5999){
    console.log("Your contribution is ksh 150")
}
else if(grossincome>=6000 && grossincome<=7999) {
    console.log("Your contribution is ksh300")
}
else if(grossincome>=8000 && grossincome<=11999) {
    console.log("Your contribution is ksh400")
}
else if(grossincome>=12000 && grossincome<=14999) {
    console.log("Your contribution is ksh500")
}
else if(grossincome>=15000 && grossincome<=19999) {
    console.log("Your contribution is ksh600")
}
else if(grossincome>=20000 && grossincome<=24999) {
    console.log("Your contribution is ksh750")
}
else if(grossincome>=25000 && grossincome<=29999) {
    console.log("Your contribution is ksh850")
}
else if(grossincome>=30000 && grossincome<=49999) {
    console.log("Your contribution is ksh1,000")
}
else if(grossincome>=50000 && grossincome<=99999) {
    console.log("Your contribution is ksh1,500")
}
else {
    console.log("Your contribution is ksh 2,000")
}