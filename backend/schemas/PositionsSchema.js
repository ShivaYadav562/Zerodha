const {Schema} = require ("mongoose");

const PositionsSchema  =  new Schema({
    Product : String,
    name    : String,
    qty     : Number,
    avg     : Number,
    price   : Number,
    net     : String,
    day     : String,
    lsLoss  :Boolean,

})

module.exports = {PositionsSchema}