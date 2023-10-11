const { Schema, model } = require("mongoose")

const schama = new Schema({

    _id: { type: String, },

    job: { type: String, },
    Status: { type: String, },
    Bio: { type: String, },
    marry: { type: String, },
  
    money: { type: Number, default: 0 },
    bank: { type: Number, default: 0 },
    
    lastDaily: { type: Number, default: 0},
    lastWork: { type: Number, default: 0 }

  
})

module.exports = model("Economy", schama)