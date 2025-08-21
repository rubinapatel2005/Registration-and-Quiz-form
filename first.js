//<--------- Event Type -------------------->
// 1. click
// 2. input
//3. change
//4. focus

//!--focus: Does not bubble, so it needs to be directly attached to individual input elements. 
// focusin: Bubble, so it can be attached to the form element for event delegation.

// 4. blur or focusout
// 5. dbclick

//submit and reset default error
// 6. submit
// 7. reset

// 8. FormData





const form = document.querySelector('form');

// form.addEventListener('click', (event)=>{
//     console.log(event.target.value);
// })


// form.addEventListener('input', (event)=>{
//     console.log(event.target.value);
// })


// form.addEventListener('change', (event)=>{
//     console.log(event.target.value);
// })


//focus does not follow the bubble

// form.addEventListener('focus', (event)=>{
//     console.log(event.target.value);
// })


//focusin follow the bubble

// form.addEventListener('focusin', (event)=>{
//     console.log(event.target.value);
// })


//blur or focusout
//blus behaves like focus which is applied for child element it means it is not follow bubble

// form.addEventListener('focusout', (event)=>{
//     console.log(event.target.value);
// })


/////////////////////////////////////////////////////////////////////////////

//dbclick
//Explain Later
// form.addEventListener('dbclick', (event)=>{
//     console.log(event.target.value);
// })

//////////////////////////////////////////////////////////////////////////////////////////////


// form.addEventListener('submit', (event)=>{
//     console.log("form Submitted");
// })


// form.addEventListener('reset', (event)=>{
//     console.log("form Reset");
// })



//<--------------- Project --------------------------------->

form.addEventListener('submit', (event)=>{

    event.preventDefault();

    // const first = document.getElementById('first');
    // console.log(first.value);

    // const second = document.getElementById('second');
    // console.log(second.value);

    // const third = document.getElementById('third');
    // console.log(third.value);

    // const result = document.getElementById('result');
    //     result.innerText = `${first.value} ${second.value} is a good boy`;

    // document.body.append(result);

    
//22222222222222222222222222222222222222222222222222222222222222222222222222222

    const data = new FormData(form);

    // for(let key of data.keys())
    //     console.log(key);


    // for(let key of data.entries())
    //     console.log(key);

    for(let [key,value] of data.entries())
        console.log(key,value);

//entries() -->> entries hame ek iterator return karta hai


    // console.log(Array.from(data.keys()));
    // console.log(Array.from(data.values()));

    //keys value pairs me submit hota jab bhi koi data submit karte hai



})
