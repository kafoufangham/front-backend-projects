let input=parseFloat(prompt("enter a decimal number: "));
let fixed=Math.trunc(input);
let n=input-fixed;
let i=0;
let rest=[];
do{
 rest[i]=fixed%2;
 fixed=Math.trunc(fixed/2);
 i++;
}while(fixed!==0);
let d=i;
for(let j=d-1;j>=0 ; j--)
{
console.log(rest[j]);
}
if(n<1)
{
    do{
        n=n*2;
        if(n>=1)
        {
            rest[i]=1;
            n=n-1;
        }
        else
            rest[i]=0;
        i++;
    }while(d+4>i && n!=0);
    console.log(",");
for(let j=d;j<i ; j++)
{
console.log(rest[j]);
}
}
