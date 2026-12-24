let itemList = JSON.parse(localStorage.getItem("itemList")) || [];
let customerList = JSON.parse(localStorage.getItem("customerList")) || [];
let orderList = JSON.parse(localStorage.getItem("orderList")) || [];

// item finctions--------------------------------------------------------

function addItem() {
    let item = {
        id: document.getElementById("txtItemId").value,
        name: document.getElementById("txtItemName").value,
        category: document.getElementById("category").value,
        price: document.getElementById("txtItemPrice").value
    }
    itemList.push(item);
    localStorage.setItem("itemList", JSON.stringify(itemList))
    loadItemTable();
}

function loadItemTable() {

    let tblbodyBurger = `<tr>
            <th>ItemId</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
        </tr>`;
    let tblbodyFry = `<tr>
            <th>ItemId</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
        </tr>`;
    let tblbodyDrink = `<tr>
            <th>ItemId</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
        </tr>`;

    itemList.forEach(item => {

        if (item.category == "burger") {
            tblbodyBurger += `
        
        <tr>
            <td>${item.id}</td>
            <td>${item.name}</td>
            <td>${item.category}</td>
            <td>Rs.${item.price}</td>
        </tr>
        
        
        `
        } else if (item.category == "fry") {
            tblbodyFry += `
        
        <tr>
            <td>${item.id}</td>
            <td>${item.name}</td>
            <td>${item.category}</td>
            <td>Rs.${item.price}</td>
        </tr>
        
        
        `

        } else if (item.category == "drink") {
            tblbodyDrink += `
        
        <tr>
            <td>${item.id}</td>
            <td>${item.name}</td>
            <td>${item.category}</td>
            <td>Rs.${item.price}</td>
        </tr>
        
        
        `


        }



    });
    document.getElementById("tblItemsBurger").innerHTML = tblbodyBurger;
    document.getElementById("tblItemsFry").innerHTML = tblbodyFry;
    document.getElementById("tblItemsDrink").innerHTML = tblbodyDrink;


}

function clearItems() {
    localStorage.clear();
    itemList = [];
    document.getElementById("tblItemsBurger").innerHTML = "";
    document.getElementById("tblItemsFry").innerHTML = "";
    document.getElementById("tblItemsDrink").innerHTML = "";
}

function searchItem() {
    let itemid = document.getElementById("txtItemId").value;

    let item = itemList.find(fitem => fitem.id == itemid);

    if (item) {
        document.getElementById("txtItemName").value = item.name;
        document.getElementById("category").value = item.category;
        document.getElementById("txtItemPrice").value = item.price;
    } else {
        alert("item not found...");
    }

}

function updateItem() {
    let itemid = document.getElementById("txtItemId").value;

    let item = itemList.find(fitem => fitem.id == itemid);

    if (item) {
        item.name = document.getElementById("txtItemName").value;
        item.category = document.getElementById("category").value;
        item.price = document.getElementById("txtItemPrice").value;
        localStorage.setItem("itemList", JSON.stringify(itemList));
        loadItemTable();;
    } else {
        alert("item not found...");
    }



}

function deleteItem() {
    let itemid = document.getElementById("txtItemId").value;
    let index = itemList.findIndex(i => i.id == itemid);

    if (index !== -1) {
        itemList.splice(index, 1);
        localStorage.setItem("itemList", JSON.stringify(itemList));
        loadItemTable();;
    } else {
        alert("item not found");
    }
}

// customer functions -------------------------------------

function addCustomer() {
    let customer = {
        id: document.getElementById("txtCusId").value,
        name: document.getElementById("txtCusName").value,
        phone: document.getElementById("txtCusPhone").value,
        address: document.getElementById("txtCusAddress").value
    }
    customerList.push(customer);
    localStorage.setItem("customerList", JSON.stringify(customerList));

}

function hideCusTable() {
    document.getElementById("tblCustomer").innerHTML = "";
}

function loadCusTable() {
    let tblbodCus = `<tr>
            <th>CustomerId</th>
            <th>Name</th>
            <th>Phone</th>
            <th>Address</th>
        </tr>`;
    customerList.forEach(cus => {
        tblbodCus += `
        
        <tr>
            <td>${cus.id}</td>
            <td>${cus.name}</td>
            <td>${cus.phone}</td>
            <td>${cus.address}</td>
        </tr>
        `
    });
    document.getElementById("tblCustomer").innerHTML = tblbodCus;

}

function clearCus() {
    localStorage.clear();
    customerList = [];
    document.getElementById("tblCustomer").innerHTML = "";
}

function searchCustomer() {
    let cusid = document.getElementById("txtCusId").value;

    let customer = customerList.find(fcus => fcus.id == cusid);

    if (customer) {
        document.getElementById("txtCusName").value = customer.name;
        document.getElementById("txtCusPhone").value = customer.phone;
        document.getElementById("txtCusAddress").value = customer.address;
    } else {
        alert("Customer not found...");
    }

}

function updateCustomer() {
    let cusid = document.getElementById("txtCusId").value;

    let customer = customerList.find(fcus => fcus.id == cusid);

    if (customer) {
        customer.name = document.getElementById("txtCusName").value;
        customer.phone = document.getElementById("txtCusPhone").value;
        customer.address = document.getElementById("txtCusAddress").value;

        localStorage.setItem("customerList", JSON.stringify(customerList));
        loadCusTable();;
    } else {
        alert("Customer not found...");
    }



}

function deleteCustomer() {
    let cusid = document.getElementById("txtCusId").value;
    let index = customerList.findIndex(i => i.id == cusid);

    if (index !== -1) {
        customerList.splice(index, 1);
        localStorage.setItem("customerList", JSON.stringify(customerList));
        loadCusTable();;
    } else {
        alert("customer not found");
    }
}

// order functions -------------------------------------

function addOrder() {
    let order = {
        id: document.getElementById("txtOrderId").value,
        cusid: document.getElementById("txtCId").value,
        itemid: document.getElementById("txtIId").value,
        qty: document.getElementById("txtOrderqty").value
    }
    orderList.push(order);
    localStorage.setItem("orderList", JSON.stringify(orderList));
    loadOrderTable();

}


function loadOrderTable() {
    let tblbodyOrder = `<tr>
            <th>OrderId</th>
            <th>CustomerId</th>
            <th>ItemId</th>
            <th>ItemName</th>
            <th>Price</th>
            <th>qty</th>
        </tr>`;
    orderList.forEach(order => {

        let item = itemList.find(fitem => fitem.id == order.itemid);

        tblbodyOrder += `
        
        <tr>
            <td>${order.id}</td>
            <td>${order.cusid}</td>
            <td>${order.itemid}</td>
            <td>${item.name}</td>
            <td>Rs.${item.price}</td>
            <td>${order.qty}</td>

        </tr>
        `
    });
    document.getElementById("tblOrder").innerHTML = tblbodyOrder;

}

function clearOrder() {
    localStorage.clear();
    orderList = [];
    document.getElementById("tblOrder").innerHTML = "";
}

function searchOrder() {
    let orderid = document.getElementById("txtOrderId").value;

    let order = orderList.find(forder => forder.id == orderid);

    if (order) {
        document.getElementById("txtCId").value = order.cusid;
        document.getElementById("txtIId").value = order.itemid;
        document.getElementById("txtOrderqty").value = order.qty;
    } else {
        alert("order not found...");
    }

}

function updateOrder() {
    let orderid = document.getElementById("txtOrderId").value;

    let order = orderList.find(forder => forder.id == orderid);

    if (order) {
        order.cusid = document.getElementById("txtCId").value;
        order.itemid = document.getElementById("txtIId").value;
        order.qty = document.getElementById("txtOrderqty").value;

        localStorage.setItem("orderList", JSON.stringify(orderList));
        loadOrderTable();
    } else {
        alert("Order not found...");
    }



}

function deleteOrder() {
    let orderid = document.getElementById("txtOrderId").value;
    let index = orderList.findIndex(i => i.id == orderid);

    if (index !== -1) {
        orderList.splice(index, 1);
        localStorage.setItem("orderList", JSON.stringify(orderList));
        loadOrderTable();
    } else {
        alert("order not found");
    }
}

// Bill--------------------

function generateBill() {

    let customerid = document.getElementById("txtCId4bill").value;
    let cust = customerList.find(fcus => fcus.id == customerid);

    document.getElementById("cusName").innerHTML = `<h2 id="cusName" class="cusName">Customer Name: ${cust.name}</h2>`;


    let tblbodyBill = `<tr>
            <th>ItemId</th>
            <th>ItemName</th>
            <th>UnitPrice</th>
            <th>qty</th>
            <th>Price</th>
        </tr>`;
    let total = 0;
    orderList.forEach(order => {

        let item = itemList.find(fitem => fitem.id == order.itemid);

        if (order.cusid == customerid) {
            tblbodyBill += `
        
        <tr>
            <td>${order.itemid}</td>
            <td>${item.name}</td>
            <td>Rs.${item.price}</td>
            <td>Rs.${order.qty}</td>
            <td>Rs.${item.price * order.qty}</td>

        </tr>
        `
            total += item.price * order.qty;


        }
    });

    tblbodyBill += `
        <tr>
            <td colspan="4">total</td>
            <td>Rs.${total}</td>
        </tr>
    `;
    document.getElementById("tblbill").innerHTML = tblbodyBill;

}