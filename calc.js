// Calculation Javascript file
// Get general form items
const calcButton = document.querySelector("form button[type='submit']");
const resetButton = document.querySelector("button[type='reset'")
const inputs = document.querySelectorAll("input[type='number']");
const radio = document.querySelectorAll('fieldset input');
const form = document.querySelector('form');


// Get return elements
const monthlyOutp = document.querySelector('.monthly-repayments');
const totalOutp = document.querySelector('.total-repayments');

// Get sections
const noResult = document.getElementById('no-result');
const result = document.getElementById('result');

// Event listener - Clear form button click
resetButton.addEventListener('click', () => {
    // Reset form
    form.reset();

    // Return to default section
    noResult.classList.remove('hidden');
    result.classList.add('hidden');
})

// Event listener - Calculate button click
calcButton.addEventListener('click', (btn) => {
    btn.preventDefault();
    // Define the passthrough variable
    isValid = true;

    // For each input, evaluate if the input is correct.
    inputs.forEach((input) => {
        if (false === input.validity.valid) {
            input.parentElement.parentElement.classList.add('error');
            input.parentElement.nextElementSibling.classList.remove('hidden');
            isValid = false;
        } else {
            input.parentElement.parentElement.classList.remove('error');
            input.parentElement.nextElementSibling.classList.add('hidden');
        }
    })

    // Check the radio button
    radio.forEach((input) => {
        if (false === input.validity.valid) {
            input.parentElement.parentElement.nextElementSibling.classList.remove('hidden');
            isValid = false;
        } else {
            input.parentElement.parentElement.nextElementSibling.classList.add('hidden');
        }
    })


    // If all fields are valid calculate and show result
    if (true === isValid){
        // Show + hide forms
        noResult.classList.add('hidden');
        result.classList.remove('hidden');

        // Calculate repayments
        output = calcRepayments(inputs[0].value, inputs[1].value, inputs[2].value);
        // Display repayments + include euro sign + round numbers to 2 digits after comma.
        monthlyOutp.textContent = "€" + output.monthlyPayment.toFixed(2);
        totalOutp.textContent = "€" + output.totalAmount.toFixed(2);

    } else {
        form.querySelector(':invalid').focus()
    }

});

function calcRepayments(mortgage, term, rate) {

    // Formula:
    // Monthly payment = Mortage amount * ( monthly intrest * ( 1 + monthly interest )^ total number of payments )
    //                   ------------------------------------------------------------------------------------------
    //                                   ( 1 + monthly interest )^ total number of payments - 1

    const IntMonthly = ( parseFloat(rate) / 100 ) / 12;
    const totPaymentAmount = ( parseFloat(term) * 12 );

    let monthlyPayment = ( parseFloat(mortgage) * ( IntMonthly * ( 1 + IntMonthly )**totPaymentAmount ) );
    monthlyPayment = monthlyPayment / ( ( 1 + IntMonthly )**totPaymentAmount - 1 );

    const totalAmount = monthlyPayment * totPaymentAmount;

    return {
        totalAmount: totalAmount,
        monthlyPayment: monthlyPayment,
    }
}