const { Schema, model } = require("mongoose")

const schama = new Schema({

    _id: String,

    creatCall: {
        status: { type: Boolean, default: false },
        category: { type: String, default: "null" },
        channel: { type: String, default: "null"},
        users: { type: Array, default: [] }
    },

    whInsta: { type: String }

})
module.exports = model("Guilds", schama)