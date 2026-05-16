 let greetings;
const hours = new Date().getHours();

if (hours < 12){
	greetings="Good morning! welcome to Allan Electronics ";
} else if (hours < 18){
	greetings="Good afternoon! welcome to Allan Electronics";
}else{
	greetings="good evening! welcome to Allan Electronics";
}
alert(greetings)
