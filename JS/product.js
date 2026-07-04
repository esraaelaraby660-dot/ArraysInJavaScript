var products=[];
var prices=[];

//Display
function showProducts(){
    if(products.length===0 && prices.length===0)
    {
        alert("No Data In Submit Yet");
    }
    else
    {
        console.clear();
        products.forEach(function(el , i){
                console.log( (i+1) + " => "+ "Product Name"+ ": " + el +","+ "Product Price"+ ":" + prices[i]);
        });
    
    }

}

//Add Product
function addProductAndPrice(){
    var addNewProduct= prompt("Please Enter New Product");
    var addNewPrice= +prompt("Please Enter Price Of New Product");
    products.push(addNewProduct);
    prices.push(addNewPrice);
    console.clear();
    alert("Product Added Successfully");

}

//Update Product
function updateProductAndPrice(){
    if (products.length === 0 && prices.length === 0) {
        alert("No Data In Arrays");
    } else {
        var indexProduct = +prompt("Please Enter index Want To Update Value");
        if((indexProduct - 1) >= 0 && (indexProduct - 1) < products.length)
        {
                var addNewProduct = prompt("Please Enter New Product");
                var addNewPrice = +prompt("Please Enter Price Of New Product");
                products.splice(indexProduct - 1, 1, addNewProduct);
                prices.splice(indexProduct - 1, 1, addNewPrice);
                console.clear();
                alert("Product Updated Successfully");
        }
        else {
            alert("This Index Product Not Found In Array");

        }

    }
}

//Delete Product
function deleteProductAndPrice(){
    if (products.length === 0 && prices.length === 0) {
        alert("No Data In Arrays");
    } else {
        var indexProduct = +prompt("Please Enter index Want To Delete");
        if (indexProduct - 1 >= 0 && indexProduct - 1 < products.length) {
            products.splice(indexProduct - 1, 1);
            prices.splice(indexProduct - 1, 1);
            console.clear();
            alert("Product Deleted Sucessfully");
        } else {
            alert("This Index Product Not Found In Array");
        }
    }


}

//Reset(Delete All Products)
function resetProductsAndPrices() {
    if(products.length===0 && prices.length===0)
    {
        alert("No Data In Arrays");
    }
    else
    {
    products.splice(0, products.length);
    prices.splice(0, prices.length);
    console.clear();
    alert("You Deleted All Items In Arrays");
    }
}
