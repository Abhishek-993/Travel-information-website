const responsive={
    0:{
        items:1
    },
    320:{
        items:1
    },
    560:{
        items:2
    },
    960:{
        items:3
    }
}

$(document).ready(function(){
    
    $nav=$('.nav');
    $togglecollapse= $('.toggle-collapse');

    /* After clicking on toggle menu */
    $togglecollapse.click(function(){
        $nav.toggleClass('collapse');
    })

    // owl-carousel for blog
    $('.owl-carousel').owlCarousel({
     loop: true,
     autoplay: true, 
     autoplayTimeout:3000,  
     dots: false,
     nav: true,
     navText: [$('.owl-navigation .owl-nav-prev'), $('.owl-navigation .owl-nav-next')],
     responsive: responsive
    });
    
    // AOS instance
    AOS.init()

});

var crsr = document.querySelector("#cursor")
var blur = document.querySelector("#cursor-blur")

document.addEventListener("mousemove",function(dets){
    crsr.style.left = dets.x+"px"
    crsr.style.top = dets.y+"px"
    blur.style.left = dets.x -200 +"px"
    blur.style.top = dets.y+ -200 +"px"
})


