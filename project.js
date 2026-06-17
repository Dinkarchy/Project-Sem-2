const shopBtn = document.getElementById("shop-btn");

shopBtn.addEventListener("click",()=>{

    document.getElementById("products")

    .scrollIntoView({

        behavior:"smooth"

    });

});




const buyBtns = document.querySelectorAll(".buy-btn");


buyBtns.forEach(btn=>{

    btn.addEventListener("click",()=>{

        alert(

        "Thank You For Choosing GRAVATOR!\n\nOrder Received Successfully."

        );

    });

});





const socialIcons =

document.querySelectorAll(".social-icons i");


socialIcons.forEach(icon=>{

    icon.addEventListener("click",()=>{

        alert(

        "Social Media Page Coming Soon!"

        );

    });

});




window.onload=()=>{

    console.log(

    "Welcome To GRAVATOR Audio"

    );

};
