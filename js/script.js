var navbar = document.getElementById("navbar"),
  hero = document.getElementById("hero"),
  myBody = document.documentElement || document.body,
  windowHeight = window.innerHeight,
  home = document.getElementById("home"),
  fulldate;
//////////////////////services card///////////////////////
// const KeyDomDetails = [
//   {
//     title: "Efficiency",
//     description:
//       "Ability to complete project in the required time frame with the intended result",
//     icon: "fas fa-handshake",
//   },
//   {
//     title: "Problem solving",
//     description:
//       "Efficiently proffering solution to a problem has been one of my prominent skill matrices",
//     icon: "bx bx-bar-chart",
//   },
//   {
//     title: "Result you deserve",
//     description:
//       "Provide you with the best design that perfectly suit your intended result",
//     icon: "fas fa-thumbs-up",
//   },
//   {
//     title: "Skillfull",
//     description:"Adept at using and manipulating multiple tools in developing a functional digital solution",
//     icon: "fas fa-code",
//   }
// ];
// var keyDiff = document.querySelector("#keydiff");
// for (var i = 0; i < KeyDomDetails.length; i++) {
//   var keydif_Item = document.createElement("div");
//   keydif_Item.classList.add("column");
//   keydif_Item.innerHTML = `
//   <article class="media p-3">
//   <figure class="media-left txt-grad">
//     <span class="icon is-large"><i class="${KeyDomDetails[i].icon}"></i></span>
//   </figure>
//   <div class="media-content">
//                 <div class="content">
//                     <div class="title is-5">${KeyDomDetails[i].title}</div>
//                     <small class="subtitle is-6">
//                     ${KeyDomDetails[i].description}
//                     </small>
//                 </div>
//               </div>
// </article>
//       `;
//   keyDiff.appendChild(keydif_Item);
// }
/////////////////////////////// hamburger/////////////////////
var burger = document.getElementById("burger"),
  navMenu = document.getElementById("navbarMenu");
burger.addEventListener("click", () => {
  burger.classList.toggle("is-active");
  navMenu.classList.toggle("is-active");
});

var navbarHeight = navbar.clientHeight;
navMenu.style.height = `calc(100vh - ${navbarHeight})`;

////////////// Windows Scroll Events Handler /////////////
var hideScroll = window.scrollY;
window.addEventListener("scroll", () => {
  {
    let currentScrollPos = window.scrollY;
    if (hideScroll > window.scrollY) {
      navbar.style.top = "0";
    } else {
      navbar.style.top = -navbarHeight + "px";
    }
    hideScroll = currentScrollPos;
  }

  {
    let goToTop = document.getElementById("goToTop");
    if (myBody.scrollTop > hero.clientHeight - navbarHeight) {
      goToTop.classList.add("is-active");
      navbar.classList.add("is-white");
    } else {
      goToTop.classList.remove("is-active");
      navbar.classList.remove("is-white");
    }
  }
});

//////////////////////// WOW JS Initialisation ////////////////////
const wow = new WOW({
  animateClass: "animated",
  offset: 100,
  callback: function (box) {
    console.log("WOW: animating <" + box.tagName.toLowerCase() + ">");
  },
});
wow.init();

// //////////////////////// GET YEAR /////////////////////////////

var recentdate = new Date();
var thisYear = recentdate.getFullYear();
var year = document.getElementById("year");
year.innerText = thisYear;

///////////////////////LAZY DOWNLOAD CV BUTTON /////////////////

downloadBtn.addEventListener("click", () => {
  let downloadBtn = document.getElementById("downloadBtn");
  downloadBtn.classList.add("is-loading");

  setTimeout(() => {
    downloadBtn.classList.remove("is-loading");
    downloadBtn.setAttribute("download", "Daniel cv");
    downloadBtn.setAttribute("href", "asset/DanielCV.pdf");
    downloadBtn.click();
    downloadBtn.disabled = true;
    downloadBtn.innerText = "downloaded";
  }, 3000);
});

//////////////////////// SEND MAIL FORM VALIDATION ////////////////////

let formBtn = document.querySelector("button"),
  statusMsg = document.querySelector(".notification"),
  errMsg = document.getElementById("errMsg");

let errtxt = "";
$(cForm).on("submit", (event) => {
  event.preventDefault(); // prevent page from reloading

  var fname = document.getElementById("fname").value,
    email = document.getElementById("email").value,
    msg = document.getElementById("msg").value;

  if (fname == "" || email == "" || msg == "") {
    errtxt = "All input fields must be filled";
  } else if (msg.length < 15) {
    errtxt = "Your message maybe too short to be relevant";
  } else {
    formBtn.classList.add("is-loading");
    var data = {
      service_id: "service_dpp5avs",
      template_id: "template_3m1z4pl",
      user_id: "gyEPuaPUJ0H93EcLX",
      template_params: {
        from_name: fname,
        email_id: email,
        message: msg,
      },
    };
    $.ajax("https://api.emailjs.com/api/v1.0/email/send", {
      type: "POST",
      data: JSON.stringify(data),
      contentType: "application/json",
    })
      .done(() => {
        if (statusMsg.classList.contains("is-danger")) {
          statusMsg.classList.replace("is-danger", "is-success");
        }
        errMsg.innerHTML =
          '<i class="fa fa-checked"></i>message sent successfully';
        formBtn.classList.remove("is-loading");
        formBtn.disabled = true;
        formBtn.innerText = "Sent";
      })
      .fail((error) => {
        setTimeout(() => {
          formBtn.classList.remove("is-loading");
          errMsg.innerText = "something went wrong, unable to send mail !!!";
        }, 1500);

        console.table(JSON.stringify(error));
      });
  }

  statusMsg.classList.remove("is-hidden");
  errMsg.innerText = errtxt;
});
