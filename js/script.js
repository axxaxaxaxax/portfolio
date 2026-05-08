$(document).ready(function(){
  $("#menu").on("click","a", function (event) {
      event.preventDefault();
      var id  = $(this).attr('href'),
          top = $(id).offset().top;
      $('body, html').animate({scrollTop: top}, 1500);
  });
});





//1
let startAnimation = document.getElementById('startAnimationButton1')
startAnimation.addEventListener('click', function() {
  resetProgressBar1();
  animateProgressBar1();
});

function resetProgressBar1() {
  let progressBar1 = document.getElementById('scale'); 
  progressBar1.style.width = '0%'; 
}

function animateProgressBar1() {
  let progressBar1 = document.getElementById('scale');
  let prozent =  document.getElementById("progress1");
  let start = 0;
            const end = 70;
            const duration = 1900; // 2 seconds

            const startTime = Date.now();

            function update() {
                const elapsedTime = Date.now() - startTime;
                const progress = Math.min(elapsedTime / duration, 1); // limit progress to 1
                const currentPercent = Math.floor(progress * end);

                prozent.textContent = currentPercent + '%';
                progressBar1.style.width = '70%'; 

                if (progress < 1) {
                    requestAnimationFrame(update);
                }
            }

            requestAnimationFrame(update);
}



//2
let startAnimation2 = document.getElementById('startAnimationButton2')
startAnimation2.addEventListener('click', function() {
  resetProgressBar2();
  animateProgressBar2();
});

function resetProgressBar2() {
  let progressBar2 = document.getElementById('scale2'); 
  progressBar2.style.width = '0%'; 
}

function animateProgressBar2() {
  let progressBar2 = document.getElementById('scale2'); 
  let prozent =  document.getElementById("progress2");
  let start = 0;
            const end = 85;
            const duration = 1900; 

            const startTime = Date.now();

            function update() {
                const elapsedTime = Date.now() - startTime;
                const progress = Math.min(elapsedTime / duration, 1); 
                const currentPercent = Math.floor(progress * end);

                prozent.textContent = currentPercent + '%';
                progressBar2.style.width = '85%';

                if (progress < 1) {
                    requestAnimationFrame(update);
                }
            }

            requestAnimationFrame(update);
}



//3
let startAnimation3 = document.getElementById('startAnimationButton3')
startAnimation3.addEventListener('click', function() {
  resetProgressBar3();
  animateProgressBar3();
});

function resetProgressBar3() {
  let progressBar3 = document.getElementById('scale3'); // Исправлено на getElementById
  progressBar3.style.width = '0%'; // Сброс до начальной ширины
}

function animateProgressBar3() {
  let progressBar3 = document.getElementById('scale3'); 
  let prozent =  document.getElementById("progress3");
  let start = 0;
            const end = 80;
            const duration = 1900; 

            const startTime = Date.now();

            function update() {
                const elapsedTime = Date.now() - startTime;
                const progress = Math.min(elapsedTime / duration, 1); 
                const currentPercent = Math.floor(progress * end);

                prozent.textContent = currentPercent + '%';
                progressBar3.style.width = '80%'; 

                if (progress < 1) {
                    requestAnimationFrame(update);
                }
            }

            requestAnimationFrame(update);
}

//4
let startAnimation4 = document.getElementById('startAnimationButton4')
startAnimation4.addEventListener('click', function() {
  resetProgressBar4();
  animateProgressBar4();
});

function resetProgressBar4() {
  let progressBar4 = document.getElementById('scale4'); // Исправлено на getElementById
  progressBar4.style.width = '0%'; // Сброс до начальной ширины
}

function animateProgressBar4() {
  let progressBar4 = document.getElementById('scale4'); // Исправлено на getElementById
  let prozent =  document.getElementById("progress4");
  let start = 0;
            const end = 97;
            const duration = 1900; 

            const startTime = Date.now();

            function update() {
                const elapsedTime = Date.now() - startTime;
                const progress = Math.min(elapsedTime / duration, 1); 
                const currentPercent = Math.floor(progress * end);

                prozent.textContent = currentPercent + '%';
                progressBar4.style.width = '97%';

                if (progress < 1) {
                    requestAnimationFrame(update);
                }
            }

            requestAnimationFrame(update);
}

//5
let startAnimation5 = document.getElementById('startAnimationButton5')
startAnimation5.addEventListener('click', function() {
  resetProgressBar5();
  animateProgressBar5();
});

function resetProgressBar5() {
  let progressBar5 = document.getElementById('scale5'); // Исправлено на getElementById
  progressBar5.style.width = '0%'; // Сброс до начальной ширины
}

function animateProgressBar5() {
  let progressBar5 = document.getElementById('scale5'); // Исправлено на getElementById
  let prozent =  document.getElementById("progress5");
  let start = 0;
            const end = 90;
            const duration = 1900; 

            const startTime = Date.now();

            function update() {
                const elapsedTime = Date.now() - startTime;
                const progress = Math.min(elapsedTime / duration, 1); 
                const currentPercent = Math.floor(progress * end);

                prozent.textContent = currentPercent + '%';
                progressBar5.style.width = '90%'; 

                if (progress < 1) {
                    requestAnimationFrame(update);
                }
            }

            requestAnimationFrame(update);
}

//6
let startAnimation6 = document.getElementById('startAnimationButton6')
startAnimation6.addEventListener('click', function() {
  resetProgressBar6();
  animateProgressBar6();
});

function resetProgressBar6() {
  let progressBar6 = document.getElementById('scale6'); // Исправлено на getElementById
  progressBar6.style.width = '0%'; // Сброс до начальной ширины
}

function animateProgressBar6() {
  let progressBar6 = document.getElementById('scale6'); // Исправлено на getElementById
  let prozent =  document.getElementById("progress6");
  let start = 0;
            const end = 65;
            const duration = 1900; // 2 seconds

            const startTime = Date.now();

            function update() {
                const elapsedTime = Date.now() - startTime;
                const progress = Math.min(elapsedTime / duration, 1); // limit progress to 1
                const currentPercent = Math.floor(progress * end);

                prozent.textContent = currentPercent + '%';
                progressBar6.style.width = '65%'; 

                if (progress < 1) {
                    requestAnimationFrame(update);
                }
            }

            requestAnimationFrame(update);
}

//7
let startAnimation7 = document.getElementById('startAnimationButton7')
startAnimation7.addEventListener('click', function() {
  resetProgressBar7();
  animateProgressBar7();
});

function resetProgressBar7() {
  let progressBar7 = document.getElementById('scale7'); 
  progressBar7.style.width = '0%'; 
}

function animateProgressBar7() {
  let progressBar7 = document.getElementById('scale7'); 
  let prozent =  document.getElementById("progress7");
  let start = 0;
            const end = 80;
            const duration = 1900; 

            const startTime = Date.now();

            function update() {
                const elapsedTime = Date.now() - startTime;
                const progress = Math.min(elapsedTime / duration, 1); // limit progress to 1
                const currentPercent = Math.floor(progress * end);

                prozent.textContent = currentPercent + '%';
                progressBar7.style.width = '80%'; 

                if (progress < 1) {
                    requestAnimationFrame(update);
                }
            }

            requestAnimationFrame(update);
}

//8
let startAnimation8 = document.getElementById('startAnimationButton8')
startAnimation8.addEventListener('click', function() {
  resetProgressBar8();
  animateProgressBar8();
});

function resetProgressBar8() {
  let progressBar8 = document.getElementById('scale8'); // Исправлено на getElementById
  progressBar8.style.width = '0%'; // Сброс до начальной ширины
}

function animateProgressBar8() {
  let progressBar8 = document.getElementById('scale8'); // Исправлено на getElementByI
  let prozent =  document.getElementById("progress8");
  let start = 0;
            const end = 30;
            const duration = 1900; 

            const startTime = Date.now();

            function update() {
                const elapsedTime = Date.now() - startTime;
                const progress = Math.min(elapsedTime / duration, 1); // limit progress to 1
                const currentPercent = Math.floor(progress * end);

                prozent.textContent = currentPercent + '%';
                progressBar8.style.width = '30%'; 

                if (progress < 1) {
                    requestAnimationFrame(update);
                }
            }

            requestAnimationFrame(update); // Установка до конечной ширины
}




// go-top button
$(function() {
  $.fn.scrollToTop = function() {
   $(this).hide().removeAttr("href");
   if ($(window).scrollTop() >= "250") $(this).fadeIn("slow")
   var scrollDiv = $(this);
   $(window).scroll(function() {
    if ($(window).scrollTop() <= "250") $(scrollDiv).fadeOut("slow")
    else $(scrollDiv).fadeIn("slow")
   });
   $(this).click(function() {
       $("html, body").animate({scrollTop: 0}, 1500)
   })
  }
 });
 $(function() {
  $("#go-top").scrollToTop();
 });



