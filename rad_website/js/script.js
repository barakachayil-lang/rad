window.onscroll = function() {
    var nav = document.getElementById("navbar");
    var btn = document.getElementById("backToTop");
    if (document.body.scrollTop > 50 || document.documentElement.scrollTop > 50) {
        if(nav) nav.classList.add("scrolled");
        if(btn) btn.style.display = "block";
    } else {
        if(nav) nav.classList.remove("scrolled");
        if(btn) btn.style.display = "none";
    }
};
function topFunction() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
}