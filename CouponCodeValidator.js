
const isValid = (str) => {
    const pattern = /^[A-Za-z0-9_]+$/;
    return pattern.test(str)
} 

const isValidBuisness = (str) =>{
    const validbuisness = ["electronics", "grocery", "pharmacy", "restaurant"];
    for(let item of validbuisness){
        if(item === str){
            return true;
        }
    }
    return false;
}

const validateCoupons = function(code, businessLine, isActive) {
    const n = code.length;
    if(n !== businessLine.length || n !== isActive.length) return;
    const result = [];
    for(let i = 0 ; i<n ; i++){
        if(isValid(code[i])){
            if(isValidBuisness(businessLine[i])){
                if(isActive[i] === "true"){
                    console.log("Valid coupon code:", code[i]);
                    result.push(code[i]);
                }else{
                    continue;
                }
            }else{
                continue;
            }
        }else{
            continue;
        }
    }
    return result;
};

const codes = ["SAVE10", "WELCOME_2021", "INVALID CODE!", "DISCOUNT50"];
const businessLines = ["invalid", "grocery", "invalid_business", "pharmacy"];
const isActiveStatuses = ["true", "false", "true", "true"];
const validCoupons = validateCoupons(codes, businessLines, isActiveStatuses);
console.log("All valid coupons:", validCoupons);