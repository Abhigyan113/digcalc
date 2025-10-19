
function caltovalue(val)
{
    document.getElementById("display").value += val ;
}
function calculate()
{
    try{
    var x = document.getElementById("display").value ;
    var y = eval(x) ;
    document.getElementById("display").value=y ;
    }
    catch{
     document.getElementById("display").value= " Error" ;
    }

}
function clr()
{
    
    document.getElementById("display").value= " ";
} 
    