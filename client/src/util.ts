export enum DIGITS {
    I = 1,
    V = 5,
    X = 10,
    L = 50,
    C = 100
}

type Numerals = 'I' | 'V' | 'X' | 'L' | 'C'

export function returnNumericValue (romanNumerals: string): { value?: number; isValid: boolean } {
    // validate
    const normalised = romanNumerals
    .replace(/I/g, "")
    .replace(/V/g, "")
    .replace(/X/g, "")
    .replace(/L/g, "")
    .replace(/C/g, "")
    .trim()

    if (romanNumerals?.length === 0 || normalised?.length > 0) {
        return {
            isValid: false
        }
    }

    let value: number = 0
    if (romanNumerals.length === 1) {
        value = DIGITS[romanNumerals]
    } else {
        const numeralsArray: Numerals[] = romanNumerals.split('')
        switch(numeralsArray[0]) {
            case 'I':
                // maximum digit length will be 3 (III)
                for (let i=0; i < 3; i++) {
                    const number = DIGITS[numeralsArray[i]]
                    if (!number) {
                        continue
                    }
                    if (i === 1 && numeralsArray[i] !== 'I') {
                        value = DIGITS[numeralsArray[i]] - DIGITS['I']   
                    } else {
                        value += number 
                    }
                }
               break
            case 'V':
                // maximum digit length will be 4 (VIII)
                for (let i=0; i < 4; i++) {
                    const number = DIGITS[numeralsArray[i]]
                    if (!number) {
                        continue
                    }
                    if (i === 2 && numeralsArray[i] !== 'I') {
                        value += DIGITS[numeralsArray[i]] - DIGITS['I']    
                    } else if (i === 1 && numeralsArray[i + 1] !== 'I' && numeralsArray[i] !== 'I') {
                        continue
                    } else {
                        value += number 
                    }
                }
               break
            case 'X':
                // maximum digit length will be 7 (XXXVIII)
                let is20s = romanNumerals.startsWith('XX') && romanNumerals[2] !== 'X'
                let is30s = romanNumerals.startsWith('XXX')
                for (let i=0; i < 7; i++) {
                    const number = DIGITS[numeralsArray[i]]
                    if (!number) {
                        continue
                    }

                    if (!is20s || !is30s) {
                        if (i === 2 && numeralsArray[i] !== 'I') {
                            value += DIGITS[numeralsArray[i]] - DIGITS['I']    
                        } else if (i === 1 && numeralsArray[i + 1] !== 'I') {
                            continue
                        } else {
                            value += number 
                        }
                    }

                    // check for 20s or 30s
                    if (is20s) {
                        if (i === 3 && numeralsArray[i] !== 'I') {
                            value += DIGITS[numeralsArray[i]] - DIGITS['I']    
                        } 
                        else if (i === 2 && numeralsArray[i] === 'I' && numeralsArray[i + 1] !== 'I') {
                            continue
                        } 
                        else {
                            value += number 
                        }
                    }
                    // if (is30s) {
                    //     if (i === 3 && numeralsArray[i] !== 'I') {
                    //         value += DIGITS[numeralsArray[i]] - DIGITS['I']    
                    //     } else if (i=== 1 && numeralsArray[i + 1] !== 'I') {
                    //         continue
                    //     } else {
                    //         value += number 
                    //     }
                    // }
                }
               break
            case 'L':
            case 'C':
                // only going up to 100
                return { isValid: false }
        }
    }
    console.log(value)
    return { value, isValid: true }
}