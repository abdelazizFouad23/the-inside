var imgList = Array.from( document.querySelectorAll('.item img'));  // ده علشان امسك الصور وبحطها في ارراي فروم علشان تتحول ل ارراي 
var lightBoxContainer = document.getElementById('lightBoxContainer');
var lightBoxItem = document.getElementById('lightBoxItem');
var nextBtn = document.getElementById("next");
var closeBtn = document.getElementById("close");
var prevBtn = document.getElementById("prev");
var currentSlideList ;    // بعرفه هنا علشان هستخدمه في اكتر من فانكشن 



for (var i = 0 ; i < imgList.length ; i++){    // بعمل لووب علشان لما ادوس علي اي صوره يجيبلي الصوره اللي بدوس عليها 
imgList[i].addEventListener('click' , function (e) {    //  دي بتحمل خواص العنصر اللي تم عليه الحدث(e) 
    lightBoxContainer.style.display ="flex";
var imgSrc = e.target.getAttribute('src');    // علشان اجيب مسار الصوره 
currentSlideList = imgList.indexOf(e.target);   //  علشان اجيب رقم الصوره كام   ... ولو علمت التالي مثلا اجيب الصوره اللي بعدها بالترتيب او السابق يبقا العكس 
lightBoxItem.style.backgroundImage = `url(${imgSrc})`    // دع علشان اغير الباك جراوند للصوره اللي بدوس عليها 
})
}


function nextSlide() {
    currentSlideList = currentSlideList+1 ;   // لما الفانكشن دي تتنفذ هيزود عليها 1
   if(currentSlideList == imgList.length){   //  في حاله وصلت لاخر صوره يرجعني تاني لاول صوره 
    currentSlideList = 0 ; 
   }
    var imgSrc = imgList[currentSlideList].src;   //  هنا علشان بعد ما ازود رقم ف اجيب مسار الصوره اللي انا زودت الرقم ليها 
    lightBoxItem.style.backgroundImage = `url(${imgSrc})`;   // علشان كمان تتغير معايا في الباكجراوند 
}

nextBtn.addEventListener('click' , function () {    // هنا بعمل ايفينت اللي هوا لما ادوس كلييك علي زرار ال نيكست بوتن بينفذ الفانكشن اللي هيا نيكست سلييداللي عملتها من قبل  
nextSlide()} )

function prevSlide() {
    currentSlideList = currentSlideList-1 ; 
    if (currentSlideList < 0) {
        currentSlideList = imgList.length-1 ; 
    }
    var imgSrc = imgList[currentSlideList].src ;
    lightBoxItem.style.backgroundImage = `url(${imgSrc})`;
}
prevBtn.addEventListener('click' , function(){prevSlide()})

function close() {
    lightBoxContainer.style.display = "none" ;
}
closeBtn.addEventListener('click' ,function () {close()})

document.addEventListener('keydown' , function (e) {
    if(e.code == "ArrowRight"){
        nextSlide();
    }
    else if (e.code === "ArrowLeft"){
        prevSlide();
    }
    else if (e.code ==="Escape"){
       close(); 
    }
})