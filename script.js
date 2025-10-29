let imgBox = document.getElementById("imgBox");
let qrIamge = document.getElementById("qrImage");
let qrText = document.getElementById("qrText");

function genereteQR(){
    if(qrText.value.length > 0){
        qrIamge.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + qrText.value ;
        imgBox.classList.add("show-img")
    }else{
        qrText.classList.add("error");
        setTimeout(()=>{
            qrText.classList.remove("error");
            
        },1000)
    }


}