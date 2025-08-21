//first section display
const cart={};
const totalprice=document.getElementById('totalprice');
const firstSection=document.getElementById('first-section')
const btn1=document.getElementById('btn-1')
const cartcount=document.getElementById('cartcount');

let ordercount=0;
const section2=document.getElementById('second-section')
let cartdisplay=document.getElementById('order');
// loading animation
window.addEventListener('load',function(){
    setTimeout(()=>{
        const loader=document.getElementById('loader')
    const content=document.getElementById('all');
    loader.style.display='none'
    content.style.display='block'
    },3000)
})
btn1.onclick=function(){
    firstSection.style.display='none'
    section2.style.display='block'
    const removebg=document.getElementById('firstlayer')
    removebg.classList.remove("firstlayer")
}
// search function
document.getElementById('input-field').addEventListener('input', function(){
    const inputvalue=this.value.toLowerCase();
    const allfood=document.querySelectorAll("#food");
allfood.forEach(function(hidden){
    const itemName=hidden.getAttribute('data-name').toLowerCase();
     const itemprice=hidden.getAttribute('data-price').toLowerCase();
      const match=itemName.includes(inputvalue)|| itemprice.includes(inputvalue);
        if(match){
            hidden.style.display="block";
           }
           else{
            hidden.style.display='none'
           }
    
})
})

// order display
const fooddisplay=document.getElementById("orderdisplay")
const your_cart=document.getElementById('cart')
your_cart.addEventListener('click',function(){
    firstSection.style.display='none'
    if(ordercount===0){
        section2.style.display='block'
        alert("Your cart is empty add to cart before going to cart")
    }
    else{
        section2.style.display='none'
         cartdisplay.style.display='block'
    }
    
})
// backbutton
const backbutton=document.getElementById('backbutton');
backbutton.onclick=function(){
    cartdisplay.style.display='none'
    section2.style.display='block'
}
// confirm button
const confirm=document.getElementById('confirm');
const overlay=document.getElementById('overlay');
confirm.addEventListener('click',function(){
    let condiction=false;
            for(let me in cart){
                if(cart[me].quantity>0){
                    condiction=true;
                     overlay.style.display='flex'
                    break
                }
            }
            if(!condiction){        
                alert('Please select at least one food item before confirming');
                overlay.style.display='none'
            }
})
// function call
function updatecart(){
    fooddisplay.innerHTML="";
    let add =0;
    for(const itemname in cart){
       var item=cart[itemname];
        const total=item.price * item.quantity;
            add+=total
           
         var listitem= document.createElement('div');
         listitem.classList.add('col-lg-4','col-md-6','col-sm-12')
         listitem.innerHTML=`<div class="d-flex border rounded-3 border-dark">
            <div class=" p-4">
            <img src="${cart[itemname].image}" class="image-fluid rounded" width="120px" height="90px">
            </div>
            <div class="foodpara py-3">
                <p class="font-1 ">Name:<strong class="font-2 color-1 text-break">${itemname}</strong></p>
                <p class="font-1"> Price :<span><strong>&#8358 ${cart[itemname].price}</strong></span></P>
                <p class="font-1 ">Quantity:<strong class="font-2 ">${cart[itemname].quantity}</strong></p>
                <p class="font-1 ">Total Price:<strong class="font-2 ">&#8358 ${total}</strong></p>
                <div>
                    <button class="border fs-4 me-2 rounded-3 px-1 py-1 color-2 decrease">-</button><span class="" >Amount:<span class="fs-5 quantity">${item.quantity}</span></span><button class="border rounded-4 fs-4 ms-2 color-2 px-1 py-2 increase" id="incre">+</button>
                </div>
            </div>
         </div>`
        
        fooddisplay.appendChild(listitem);
        
        const increase = listitem.querySelectorAll('.increase');
        increase.forEach(function(btn){
            btn.addEventListener('click',plus)
        })
             function plus(){
            cart[itemname].quantity++;
            updatecart()
        }  
       
        const decrease =listitem.querySelectorAll('.decrease');
        decrease.forEach(function(dec){
            dec.addEventListener('click',minus)
        })
         function minus(){
                cart[itemname].quantity--;
                if(cart[itemname].quantity<=0){
                    delete cart[itemname];
                       ordercount--;
                     cartcount.textContent=ordercount
                     const redisplay= document.querySelectorAll('#button');
                     redisplay.forEach(addtocart=>{
                    if(addtocart.getAttribute('data-name')===itemname){
                             addtocart.style.display='block';
                const sibling=addtocart.nextElementSibling;
                if(sibling){
                    sibling.style.display='none'
                }
            }
        })
                }
                updatecart()
                
            }
    }
     totalprice.innerHTML=`<p class="fw-bolder text-center mb-4 color-1 fs-3">Total Price : <span class="">&#8358 ${add}</span></p>`
}

// button control
const firstButton=document.querySelectorAll('#button');
firstButton.forEach(function(allbutton){
    allbutton.addEventListener('click',function(){
        let name=this.getAttribute('data-name');
        let price=parseFloat(this.getAttribute('data-price'));
        const image=this.getAttribute('data-image');
        cart[name] = {price:price, quantity:1,name:name,image:image};
        
        const next=allbutton.nextElementSibling;
        if(next){
            next.style.display='block'
        }
        allbutton.style.display='none'
        updatecart()
        ordercount++;
      cartcount.textContent=ordercount
     
    })
})
    //remove button control
   const removeButton=document.querySelectorAll('#remove-btn');
        removeButton.forEach(function(remove){
        remove.addEventListener('click',function(){
            let previous=remove.previousElementSibling;
           let name=previous.getAttribute('data-name')
           if(cart[name]){
            delete cart[name]
            
           }
           updatecart()
        ordercount--;
      cartcount.textContent=ordercount
        if(previous){
            previous.style.display='block'
        }
        remove.style.display='none'
    })
    
})    
// payment display none
const overlayremove=document.getElementById('overlayremove')
overlayremove.addEventListener('click',function(){
     overlay.style.display='none'
})

 // pay button
 const paybutton=document.getElementById('userform')
 paybutton.addEventListener('submit',function(e){
    e.preventDefault()
   const input=document.querySelectorAll('.input-1')
   let isvalid=true;
   for(let i=0; i<input.length; i++){
    if(input[i].value.trim()===""){
        input[i].style.border='1px solid red';
        isvalid=false
    }
    else{
        input[i].style.border='1px solid #ccc'
    }
   }
   if(isvalid){
     overlay.style.display='none'
     document.getElementById('loader').style.display='none'
     alert('order received you can start new one')
    this.submit()
   }
   else{
    alert('Please fill all require fields')
   }
 })
 const goto=document.getElementById('goto');
 goto.addEventListener('click',()=>{
    window.scrollTo({
        top:0,
        behavior:"smooth"
    })
 })
 window.addEventListener('scroll', ()=>{
    if(window.scrollY > 500){
        document.getElementById('goto').style.display='block'
    }
    else{
       document.getElementById('goto').style.display='none'
    }
 })
// cart count and display

