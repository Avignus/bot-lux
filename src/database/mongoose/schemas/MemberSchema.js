const { Schema, model } = require("mongoose")

const schama = new Schema({

    _id: String,
    
        usuários: {
            userId: { type: String, default: "" },  
            xp: { type: Number, default: 0 },
            xpRequired: { type: Number, default: 200 },
            Nivel: { type: Number, default: 0 },   
        },
        migração: {
            modalTexto: { type: String, default: "" },
          },

})

module.exports = model("members", schama)