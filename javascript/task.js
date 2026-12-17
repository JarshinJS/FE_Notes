let a = 200, b = 300, c = 100;

let Total = a + b + c;

let gst = Total * 0.15;

let final = Total + gst;

let bill_amount = (final > 50000)? (final - final * 0.10):final;

console.log("Total:", Total);
console.log("GST:", gst);
console.log("Bill Amount:", bill_amount);