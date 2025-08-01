// alert("hiiiiiiiiiii")   // مربوط صح js  علشان اتاكد ان 
var productNameInput = document.getElementById("productName");
var productCategroyInput = document.getElementById("productCategroy");
var productDescInput = document.getElementById("productDesc");
var productImgInput = document.getElementById("productImg");
var productPriceInput = document.getElementById("productPrice"); //tag وهيرجعلي ال  productPriceInput علشان اتاكد من دي اطبع 
var searchInput = document.getElementById("searchInput");
var addButton = document.getElementById("addBtn");
var UpdateButton = document.getElementById("upDateBtn");
var inputs = document.querySelectorAll(".product-form .form-control")
var formAlert = document.querySelector(".formAlert")
var updatedIndex = 0;
/*console.log(productPriceInput);
console.log(productCategroyInput);
console.log(productDescInput);
console.log(productImgInput);
console.log(productNameInput);*/
var productList = [];

if (localStorage.getItem("productList") != null) {
    productList = JSON.parse(localStorage.getItem("productList"));
    displayData(productList);
}

function addProduct() { //button add product مربوط في 

    if (valideteProduct(productNameInput) && valideteProduct(productCategroyInput) && valideteProduct(productDescInput) && valideteProduct(productPriceInput)) {

        var product = { //product علشان اتاكد من دي اطبع 
            name: productNameInput.value,
            Categroy: productCategroyInput.value,
            img: `image/product-images/${productImgInput.files[0]?.name}`,//وكسرت الشروط باستفهام علشان لو مش موجود يكمل عادي// لازم اكتب مكان الصورة بايدي
            dec: productDescInput.value,
            price: productPriceInput.value
        }
        // console.log(product)
        console.log(productImgInput.value);

        if (formAlert.classList.contains("d-block")) {
            formAlert.classList.replace("d-block", ("d-none"))
        }

        productList.push(product);    //array علشان اتاكد من دي اطبع 
        // console.log(productList);
        displayData(productList);//array بعد ما اضيف في 
        clearForm(); //array بعد ما اضيف في 
        localStorage.setItem("productList", JSON.stringify(productList)); //اضيف داتا في لوكال واحولها لجيسون
        removeValitedInputs()
    }
    else {

        formAlert.classList.replace("d-none", ("d-block"))
    }

}
function removeValitedInputs() {
    for(var i =0;i<inputs.length;i++){
        inputs[i].classList.remove("is-valid")

    }
}




function clearForm() { // function addproduct هستدعيها في 
    productCategroyInput.value = null; //input هفضي 
    productDescInput.value = null;
    productNameInput.value = null;
    productImgInput.value = null;
    productPriceInput.value = null;
}
function displayData(list, term) { //او بعد اي تغيير  function add productهستدعيها في           
    var container = "";
    for (var i = 0; i < list.length; i++) {
        container += `<tr>
        <td>${i + 1}</td>
        <td>${term ? list[i].name.replaceAll(`${term.toLowerCase()}`, `<span class="bg-danger text-warning fw-bolder">${term.toLowerCase()}</span> `) : list[i].name}</td>
        <td>${list[i].price}</td>
        <td>${list[i].Categroy}</td>
        <td><img  src="${list[i].img}" alt=""></td>
        <td>${list[i].dec}</td>
        <td>
           <button onclick="setFormUpdate(${i});" class="btn btn-warning btn-sm">Update</button>
           <button onclick="deleteProduct(${i})" class="btn btn-danger btn-sm">delete</button>
        </td>
  
      </tr>`  ;
    }
    // <td>${list[i].name}</td> هكتبه فوق    ده لو مش محتاج اعمل هايليت
    document.getElementById("tbody").innerHTML = container;
}
function displayLastindex() {  // هستخدم واحده بس دي احسن  displayData دي بدل 
    var container = "";

    container +=
        `<tr>
        <td>${productList.length}</td>
        <td>${productList[productList.length - 1].name}</td>
        <td>${productList[productList.length - 1].price}</td>
        <td>${productList[productList.length - 1].Categroy}</td>
        <td><img  src="${productList[i].name}" alt=""></td>
        <td>${productList[productList.length - 1].dec}</td>
        <td>
           <button onclick="setFormUpdate(productList.length-1);"  class="btn btn-warning btn-sm">Update</button>
           <button onclick="deleteProduct()" class="btn btn-danger btn-sm">delete</button>
        </td>
  
      </tr>`  ;


    document.getElementById("tbody").innerHTML += container;
}
function searchProductByName() {
    var searchList = [];

    for (var i = 0; i < productList.length; i++) {
        if (productList[i].name.toLowerCase().includes(searchInput.value.toLowerCase())) {
            searchList.push(productList[i])
        }
    }
    displayData(searchList, searchInput.value);
    // console.log(searchList);//علشان اتاكد 


}
function deleteProduct(index) {
    //delete from array
    //console.log(index); للتاكيد هيظهر رقم انديكس
    //delete from local storge
    //display data
    productList.splice(index, 1);
    //console.log(productList);//للتاكيد انه اتمسح
    localStorage.setItem("productList", JSON.stringify(productList));
    displayData(productList);

}
function setFormUpdate(index) {
    productNameInput.value = productList[index].name
    productCategroyInput.value = productList[index].Categroy
    // productImgInput.value = productList[index].img
    productDescInput.value = productList[index].dec
    productPriceInput.value = productList[index].price
    addButton.classList.replace("d-block", "d-none");
    UpdateButton.classList.replace("d-none", "d-block");
    updatedIndex = index;


}
function Updateproduct() {
    productList[updatedIndex].name = productNameInput.value;
    productList[updatedIndex].Categroy = productCategroyInput.value;
    productList[updatedIndex].price = productPriceInput.value;
    productList[updatedIndex].dec = productDescInput.value;
    //  console.log( productList[updatedIndex]);//علشان اتاكد 



}
UpdateButton.addEventListener("click", Updateproduct())



function valideteProduct(element) {
    var regex = {
        productName: /^[A-Z][a-z0-9]{3,7}$/,
        productPrice: /^[3-9][0-9]{3}$/,
        productCategroy: /^(TVS|Screens|Laptops|Mobiles)$/i,
        productDesc: /^.{4,}$/

    }
    console.log(regex[element.id]);


    if (regex[element.id].test(element.value)) {



        if (element.nextElementSibling.classList.contains("d-block")) {
            element.nextElementSibling.classList.replace("d-block", "d-none")
        }
        if (element.classList.contains("is-invalid")) {
            element.classList.remove("is-invalid")
        }

        element.classList.add("is-valid")
        return true;

    } else {

        if (element.nextElementSibling.classList.contains("d-none")) {
            element.nextElementSibling.classList.replace("d-none", "d-block")
        }
        if (element.classList.contains("is-valid")) {
            element.classList.remove("is-valid")
        }

        element.classList.add("is-invalid")
        return false;
    }
}
// productNameInput.addEventListener("blur", function () {
//     valideteProduct(productNameInput, /^[A-Z][a-z0-9]{3,7}$/)
// })
// productPriceInput.addEventListener("blur", function () {
//     valideteProduct(productPriceInput,/^[3-9][0-9]{3}$/)
// })
for (var i = 0; i < inputs.length; i++) {
    inputs[i].addEventListener("blur", function () {

        valideteProduct(this)
    })

}