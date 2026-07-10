// gsap.from('#page1 #box', {
//     scale: 0,
//     delay: 1,
//     duration: 2,
//     rotate: 360
// })
// // gsap.from('#page2 #box', {
// //     scale: 0,
// //     delay: 1,
// //     duration: 2,
// //     rotate: 360,
// //     // scrollTrigger: '#page2 #box'
// //     scrolltrigger: {
// //         trigger: '#page2 #box',
// //         scroller: 'body',
// //         markers: true
// //     },
// // })
// gsap.from("#page2 h1",{
//     opacity: 0,
//     duration: 2,
//     x: 500,
//     scrollTrigger:{
//         trigger: "#page2,h1",
//         scroller:"body",
//         markers: true,
//         start: "top 50%",
//         scrub: true // move on the basis of scrolling
//     }
// })
// gsap.from('#page3 #box', {
//     scale: 0,
//     delay: 1,
//     duration: 2,
//     rotate: 360,
//     scrollTrigger: '#page3 #box'
// })

gsap.to('#page2 h1',{
    transform: "translateX(-100%)",
    scrollTrigger:{
        trigger: "#page2",
        scroller: "body",
        markers: true,
        start: "top -0%",
        end: "top -100%",
        scrub: 2,
        pin: true
    }
})