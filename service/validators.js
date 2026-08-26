const validateCreditCard = card => {
    const pattern = /^\d{8,16}$/;
    return pattern.test(card);
}

const validateDate1 = date => {
    const pattern = /^(0[1-9]|[1-9]|[1-2]\d|3[01])\.(0[1-9]|[1-9]|1[0-2])\.\d{4}$/;
return pattern.test(date);
}

const validateDate2 = date => {
    const pattern = /^\d{4}-(0[1-9]|[1-9]|1[0-2])-(0[1-9]|[1-9]|[1-2]\d|3[01])$/;
    return pattern.test(date);
}

const validatePhone = phone => {
    const pattern = /^\+\d{2}\(\d{2}\)\d{4}-\d{4}$/;
    return pattern.test(phone);
}

const validateNumber = number => {
    const pattern = /^(\d|\d\d|1\d\d|20\d|2[1-4]\d|25[0-5])$/;
    return pattern.test(number);
}

module.exports = {validateCreditCard, validateDate1, validateDate2, validatePhone, validateNumber};