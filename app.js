const hamburgerlist =document.querySelector('.header .nav-bar .nav-list .hamburgerlist') ;
const mobile_list=document.querySelector('.header .nav-bar .nav-list ul');
const header= document.querySelector('.header.container');
hamburgerlist.addEventListener('click',()=> {
    hamburgerlist.classList.toggle('active');
    mobile_list.classList.toggle('active');

});
document.addEventListener('scroll',() => {
    var scroll_position = window.scrollY;
    if(scroll_position > 250){
        header.style.backgroundColor='#29323c';
    }else{
        header.style.backgroundColor = 'transparent';
    }});

