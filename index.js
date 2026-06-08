/*
LINE SEPERATOR IS &
START A PARAMETER WITH V TO REFERENCE THAT VARIABLE
START A PARAMETER WITH " TO START SOMETHING WITH V OR " ("VWXYZ -> VWXYZ) (""HI" -> "HI")
OTHERWISE PASS THE PARAMETER ITSELF
THE INTERPRETER BEGINS AT LINE NUMBER 1
l IS ALWAYS LINE NUMBER
INTERPRETER ADDS 1 TO LINE NUMBER AFTER COMMAND EXECUTION UNLESS COMMAND IS AN ACTIVATED GOTO
COMMANDS:
l,PRINT,p - PRINTS p
l,INPUT,p,n - PROMPTS USER FOR INPUT WITH p AND STORES INPUT IN n
l,GOTO,a,n,m - GOES TO LINE a IF n >= m
l,GOTOEQUAL,a,n,m - GOES TO LINE a IF n == m
l,FORCEGOTO,a - GOES TO LINE a
l,SET,n,m - SETS Vn to m
l,ADD,n,m - SETS Vn TO Vn+m
l,SUB,n,m - SETS Vn TO Vn-m
l,MUL,n,m - SETS Vn TO Vn*m
l,DIV,n,m - SETS Vn TO Vn/m
l,RANDOM,n - SETS Vn TO RANDOM INTEGER 1 TO 100
EXAMPLE PROGRAMS:
HELLO WORLD:
1,PRINT,hello&2,PRINT,world
CAT:
1,INPUT,What to copy,a&2,PRINT,Va
BIG/SMALL:
1,INPUT,Big,a&2,INPUT,Small,b&3,GOTO,15,Va,Vb&4,PRINT,You did it wrong!&5,PRINT,Or right. Who knows?&6,GOTO,999,1,1&15,PRINT,Congrats! You did it right
*/
let m = {};
function tokenize(x){
	if(x[0]=="V"){
		return(m[x.slice(1)]);
	}else if(x[0]=="\""){
		return(x.slice(1));
	}else{
		return(x);
	}
};
function run(x){
	let a = x.split("&");
	let c = {};
	let max = 0;
	for(let i=0;i<a.length;i++){
		let b = a[i].split(",");
		c[b[0]] = b;
		if(max<parseInt(b[0])){
			max = parseInt(b[0]);
		}
	}
	let j = 1;
	while(j<=max+2){
		if(c[j]){
			let d = c[j];
			if(d[1]=="PRINT"){
				window.alert(tokenize(d[2]));
			}
			if(d[1]=="INPUT"){
				m[tokenize(d[3])] = window.prompt(tokenize(d[2]));
			}
			if(d[1]=="GOTO"){
				if(tokenize(d[3])>=tokenize(d[4])){
					j = parseInt(tokenize(d[2]))-1;
				}
			}
			if(d[1]=="GOTOEQUAL"){
				if(tokenize(d[3])==tokenize(d[4])){
					j = parseInt(tokenize(d[2]))-1;
				}
			}
			if(d[1]=="FORCEGOTO"){
				j = parseInt(tokenize(d[2]))-1;
			}
			if(d[1]=="SET"){
				m[tokenize(d[2])] = tokenize(d[3]);
			}
			if(d[1]=="ADD"){
				m[tokenize(d[2])] = parseInt(m[tokenize(d[2])]) + parseInt(tokenize(d[3]));
			}
			if(d[1]=="SUB"){
				m[tokenize(d[2])] = parseInt(m[tokenize(d[2])]) - parseInt(tokenize(d[3]));
			}
			if(d[1]=="MUL"){
				m[tokenize(d[2])] = parseInt(m[tokenize(d[2])]) * parseInt(tokenize(d[3]));
			}
			if(d[1]=="DIV"){
				m[tokenize(d[2])] = parseInt(m[tokenize(d[2])]) / parseInt(tokenize(d[3]));
			}
			if(d[1]=="RANDOM"){
				m[tokenize(d[2])] = Math.ceil(Math.random()*100);
			}
		}
		j = j + 1;
	}
};
run('3,INPUT,1. Start Game\n2. Exit,choice&4,GOTOEQUAL,10,Vchoice,1&5,GOTOEQUAL,20,Vchoice,2&6,PRINT,Invalid choice!&7,FORCEGOTO,1&10,PRINT,Starting game...&11,FORCEGOTO,999&20,PRINT,Goodbye!&21,FORCEGOTO,999')