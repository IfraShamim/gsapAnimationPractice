gsap.to("#box1", {
    x: 500,
    // y: 500,
    duration: 2,
    delay: 1,
    rotate: 360,
    backgroundColor: "yellow",
    borderRadius: "50%",
    scale: 2,
    // repeat: 2,
    repeat: -1, // repeat multiple times
    yoyo : true, // direction start to end / end to start
});
gsap.from("#box2", {
    x: 500,
    // y: 500,
    duration: 2,
    delay: 1,
    rotate: 360,
    backgroundColor: "pink",
    borderRadius: "50%",
    scale: 0.5
});
// gsap.from("h1", {
//     color: "red",
// });
// gsap.to("h1", {
//     color: "red",
//     duration: 2,
//     delay: 1,
//     opacity: 0,
//     stagger: 1 // Run one by one
// });
gsap.from("h1", {
    duration: 1,
    delay: 1,
    opacity: 0,
    y: 30,
    stagger: 0.3 // Run one by one
});

// It's a har way to animate after one by one.
// gsap.to("#box3", {
//     x: 500,
//     rotate: 360,
//     duration: 1.5,
//     delay: 1,
// });
// gsap.to("#box4", {
//     x: 500,
//     scale: 0.8,
//     borderRadius: "50%",
//     backgroundColor: 'brown',
//     duration: 1.5,
//     delay: 2.5,
// });
// gsap.to("#box5", {
//     x: 500,
//     borderRadius: "50%",
//     backgroundColor: 'white',
//     duration: 1.5,
//     delay: 4,
// });

// Timeline is a easier way..

var tl = gsap.timeline()

tl.to('#box3',{
    x: 500,
    rotate: 360,
    borderRadius: "50%",
    backgroundColor: 'white',
    duration: 1.5,
    delay: 1,
})
tl.to('#box4',{
    x: 500,
    borderRadius: "50%",
    backgroundColor: 'brown',
    duration: 1.5,
})
tl.to('#box5',{
    x: 500,
    duration: 1.5,
})
var tlnav = gsap.timeline()
tlnav.from('h2',{
    y: -5,
    opacity: 0,
    duration: 1,
    delay: 0.5
});
tlnav.from('h4',{
    y: -5,
    opacity: 0,
    duration: 1,
    delay: 0.5,
    stagger: 0.3
});
tlnav.from('p',{
    y: 5,
    opacity: 0,
    duration: 0.5,
    scale: 0.2
});