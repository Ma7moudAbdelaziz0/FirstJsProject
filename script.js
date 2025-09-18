const in_value =document.getElementById("in_usd_eur");
const usd_btn=document.getElementById("usd");
const eur_btn=document.getElementById("eur");
const reset_btn=document.getElementById("reset");
const x_usd=48.2;
const x_eur=56.7;
usd_btn.onclick = () =>{
    
    document.getElementById("out_in_egp").innerHTML=`${(in_value.value * x_usd).toFixed(3)} EGP`;
}
eur_btn.onclick = () =>{
    
    document.getElementById("out_in_egp").innerHTML=`${(in_value.value * x_eur).toFixed(3)} EGP`;

}
reset_btn.onclick = () =>{
    document.getElementById("in_usd_eur").value ="";
    document.getElementById("out_in_egp").innerHTML ="";
}