function ExecuteScript(strId)
{
  switch (strId)
  {
      case "5ox51LBVaQr":
        Script1();
        break;
      case "6p4YchunIrX":
        Script2();
        break;
  }
}

function Script1()
{
  var player = GetPlayer();
var realText = player.GetVar("TextEntry1");
var masked = "";
for (var i = 0; i < realText.length; i++) masked += "•";
player.SetVar("TextEntry1", masked);
player.SetVar("pass", realText);

}

function Script2()
{
  var shareURL = "https://omaralbili.github.io/Jclic/"; 
var text = "شوف الموقع ده"; 
var finalURL = "https://wa.me/?text=" + encodeURIComponent(text + " " + shareURL);
window.open(finalURL, "_blank");

}

