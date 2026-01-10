$(document).ready(function() {

    // $(".skill-box").on("mouseenter", function() {
    //     // console.log("asdasdsa");
        
    //     $(".skill-box").each((i, e) => {
    //         $(e).css("background-color", "rgb(255, 255, 255)");            
    //         $(e).find("span").css("color", "rgb(0, 57, 65)");            
    //     });
    //     $(this).css(, "rgb(0, 57, 65)");
    //     $(this).find("span").css("color", "rgb(255, 255, 255)");            
    // });
    // $(".skill-box").on("mouseleave", function() {
    //     $(".skill-box").each((i, e) => {
    //         $(e).find("span").css("color", "rgb(255, 255, 255)");            
    //         $(e).css("background-color", "rgb(0, 57, 65)");            
    //     });
    // });

    var clr = ["#003941", "#005f73", "#0a9396", "#94d2bd", "#e9d8a6", "#ee9b00", "#ca6702", "#bb3e03", "#ae2012", "#003941"];
    console.log(clr.length);
    var i = 0;
    // var j = 4;
    setInterval(() => {
        // $(".border-animation").css("background", `conic-gradient( ${clr[i>9 ? 0 : i]}, ${clr[i+1>9 ? 1 : i+1]}, ${clr[i+2>9 ? 2 : i+2]}, ${clr[i+3>9 ? 3 : i+3]}, ${clr[i+4>9 ? 4 : i+4]}, ${clr[i+5>9 ? 5 : i+5]}, ${clr[i+6>9 ? 6 : i+6]}, ${clr[i+7>9 ? 7 : i+7]}, ${clr[ i+8>9 ? 8 : i+8]}, ${clr[i>9 ? 0 : i]} )`);
        // i++;
        // if(i > 9){
            // i = 0;
        // }
        $(".border-animation").css("transition", "background 0.5s linear");
    }, 500);

});