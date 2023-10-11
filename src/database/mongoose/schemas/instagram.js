const { Schema, model } = require("mongoose")

const schama = new Schema({

    _id: { type: String },
    autorFoto: { type: String, default: null },
    likesFoto: { type: Number, default: 0 },
    curtidoresFoto: { type: Array, default: [] },
    comentariosFoto: { type: Array, default: [] },

})

module.exports = model("instagram", schama)