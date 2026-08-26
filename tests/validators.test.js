const {describe, test, expect} = require('@jest/globals')
const {validateCreditCard, validateDate1, validateDate2, validatePhone, validateNumber} = require('../service/validators')

describe('checkCreditCardNumber', () => {
    test('should return true if the credit card number is valid', () => {
        expect(validateCreditCard('12345678')).toBe(true);
        expect(validateCreditCard('1234567812345678')).toBe(true);
        expect(validateCreditCard('12345678910')).toBe(true);
        expect(validateCreditCard('1234567')).toBe(false);
        expect(validateCreditCard('1234567812345678910')).toBe(false);
        expect(validateCreditCard('12345678910AB')).toBe(false);
    })
    test('should return false if the credit card number is not valid', () => {
        expect(validateCreditCard('1234567')).toBe(false);
        expect(validateCreditCard('1234567812345678910')).toBe(false);
        expect(validateCreditCard('12345678910AB')).toBe(false);
    })
})

describe('validateDate1', () => {
    test('should return true if the date is valid', () => {
        expect(validateDate1('25.01.2018')).toBe(true);
        expect(validateDate1('30.02.2018')).toBeTruthy();
        expect(validateDate1('31.06.2018')).toBeTruthy();
    })
    test('should return false if the date is not valid', () => {
        expect(validateDate1('32.01.2018')).toBeFalsy();
        expect(validateDate1('12.15.2018')).toBeFalsy();
        expect(validateDate1('12/12/2018')).toBeFalsy();
        expect(validateDate1('25.01.18')).toBeFalsy();
        expect(validateDate1('2018.12.01')).toBeFalsy();
    })
})

describe('validateDate2', () => {
    test('should return true if the date is valid', () => {
        expect(validateDate2('2018-12-08')).toBeTruthy();
        expect(validateDate2('2018-08-12')).toBeTruthy();
    })
    test('should return false if the date is not valid', () => {
        expect(validateDate2('2018-08-32')).toBeFalsy();
        expect(validateDate2('2018-15-12')).toBeFalsy();
        expect(validateDate2('2018-121-12')).toBeFalsy();
        expect(validateDate2('2018.12.12')).toBeFalsy();

    })
})

describe('validatePhone', () => {
    test('should return true if the date is valid', () => {
        expect(validatePhone('+99(01)1234-5678')).toBeTruthy();
    })
    test('should return false if the date is not valid', () => {
        expect(validatePhone('99(01)1234-5678')).toBeFalsy();
        expect(validatePhone('+099(01)1234-5678')).toBeFalsy();
        expect(validatePhone('+99(1)1234-5678')).toBeFalsy();
        expect(validatePhone('+99(01)234-5678')).toBeFalsy();
        expect(validatePhone('+99(01)1234-56781')).toBeFalsy();

    })
})

describe('validateNumber', () => {
    test('should return true if the date is valid', () => {
        expect(validateNumber('0')).toBeTruthy();
        expect(validateNumber('5')).toBeTruthy();
        expect(validateNumber('58')).toBeTruthy();
        expect(validateNumber('199')).toBeTruthy();
        expect(validateNumber('255')).toBeTruthy();
    })
    test('should return false if the date is not valid', () => {
        expect(validateNumber('256')).toBeFalsy();
        expect(validateNumber('1000')).toBeFalsy();
        expect(validateNumber('-2')).toBeFalsy();
        expect(validateNumber('25b')).toBeFalsy();
    })
})

