const cl = console.log;

const expenseForm = document.getElementById("expenseForm");

const expenseNameControl = document.getElementById("expenseNameControl");
const amountControl = document.getElementById("amountControl");
const categoryControl = document.getElementById("categoryControl");
const dateControl = document.getElementById("dateControl");
const paymentModeControl = document.getElementById("paymentModeControl");

const expenseList = document.getElementById("expenseList");
const submitBtn = document.getElementById("submitBtn");


let expensesArr = [];

if (localStorage.getItem("expensesArr")) {
    expensesArr = JSON.parse(localStorage.getItem("expensesArr"));
}


function saveToLocalStorage() {
    localStorage.setItem("expensesArr", JSON.stringify(expensesArr));
}


function createList(arr) {

    let result = "";

    arr.forEach(ele => {

        result += `
        <li class="list-group-item mb-2" id="${ele.expenseId}">

            <div class="d-flex justify-content-between">

                <div>
                    <h5>${ele.expenseName}</h5>

                    <p class="mb-1"><strong>Amount:</strong> ₹${ele.amount}
                    </p>

                    <p class="mb-1"><strong>Category:</strong> ${ele.category}
                    </p>

                    <p class="mb-1"> <strong>Date:</strong> ${ele.date}
                    </p>

                    <p class="mb-1"><strong>Payment Mode:</strong> ${ele.paymentMode}
                    </p>
                </div>

                <div>
                    <button class="btn btn-sm btn-outline-info" onclick="onEdit(this)"> Edit </button>

                    <button class="btn btn-sm btn-outline-danger" onclick="onDelete(this)"> Delete </button>
                </div>

            </div>

        </li>
        `;

    });

    expenseList.innerHTML = result;
}


createList(expensesArr);

function onExpenseAdd(eve) {

    eve.preventDefault();

    let expenseName = expenseNameControl.value.trim();
    let amount = amountControl.value;
    let category = categoryControl.value;
    let date = dateControl.value;
    let paymentMode = paymentModeControl.value;


    if (!expenseName || !amount || !category || !date || !paymentMode) {

        Swal.fire("Please fill all fields!");

        return;
    }

    if (Number(amount) <= 0) {

        Swal.fire("Amount must be greater than zero!");

        return;
    }


    let expenseObj = {

        expenseName: expenseName,
        amount: Number(amount),
        category: category,
        date: date,
        paymentMode: paymentMode,

        expenseId: crypto.randomUUID()

    };

    expensesArr.push(expenseObj);
    saveToLocalStorage();
    createList(expensesArr);
    expenseForm.reset();


    Swal.fire({
        position: "top",
        icon: "success",
        title: "New Expense Added Successfully!",
        showConfirmButton: false,
        timer: 1500
    });

}


function onEdit(ele) {
    let editId = ele.closest("li").id;

    let editObj = expensesArr.find(expense => {
        return expense.expenseId === editId;
    });

    expenseNameControl.value = editObj.expenseName;
    amountControl.value = editObj.amount;
    categoryControl.value = editObj.category;
    dateControl.value = editObj.date;
    paymentModeControl.value = editObj.paymentMode;


    expensesArr = expensesArr.filter(expense => {
        return expense.expenseId !== editId;
    });


    saveToLocalStorage();
    createList(expensesArr);


    submitBtn.innerHTML = "Add Expense";

    expenseNameControl.focus();

}


function onDelete(ele) {

    let removeId = ele.closest("li").id;


    Swal.fire({
        title: "Are you sure?",
        text: "You want to delete this expense?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {

        if (result.isConfirmed) {
            expensesArr = expensesArr.filter(expense => {
                return expense.expenseId !== removeId;
            });


            saveToLocalStorage();
            createList(expensesArr);


            Swal.fire(
                "Deleted!",
                "Expense has been deleted.",
                "success"
            );

        }

    });

}


expenseForm.addEventListener("submit", onExpenseAdd);