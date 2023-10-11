const { Schema, model } = require("mongoose")

const schama = new Schema({

    
    _id: String,

            Canal: {
                Power: { type: Object, default: false},
                buttonsStyle: { type: Number, default: 4},
                buttonsLabel: { type: String, default: "DESATIVADO" },
                buttonsEmoji: { type: String, default: "<:desligado:900586179659960371>" },
                canalId: { type: Array, default: [] },
            },
            Tempo: {
                Power: { type: Object, default: false},
                buttonsStyle: { type: Number, default: 4},
                buttonsLabel: { type: String, default: "DESATIVADO" },
                buttonsEmoji: { type: String, default: "<:desligado:900586179659960371>" },
                Time: { type: String, default: "" }, 
            },
            Mensagem: {
                Power: { type: Object, default: false },
                buttonsStyle: { type: Number, default: 4},
                buttonsLabel: { type: String, default: "DESATIVADO" },
                buttonsEmoji: { type: String, default: "<:desligado:900586179659960371>" },
                Mensagem: { type: String, },
                MensagemEmbed: { type: String, },
                MensagemDm: { type: String, },
            },
            AutoRole: {
                Power: { type: Object, default: false },
                buttonsStyle: { type: Number, default: 4},
                buttonsLabel: { type: String, default: "DESATIVADO" },
                buttonsEmoji: { type: String, default: "<:desligado:900586179659960371>" },
                Roles: { type: Array, default: [] },
            }

})

module.exports = model("Welcome", schama)

