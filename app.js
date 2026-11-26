function translateSkill(){
  let input = document.getElementById("input").value;
  if(input == ""){
    alert("Please type your experience first");
    return;
  }
  document.getElementById("result").innerHTML = 
  "🤖 AI Result:<br>• Barista - Level 3<br>• Espresso, Latte Art, Customer Service<br><b>Your Digital CV is Ready!</b>";
}