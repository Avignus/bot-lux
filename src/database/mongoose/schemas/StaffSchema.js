const { Schema, model } = require("mongoose")

const schama = new Schema({

    _id: String,

    //Buttons power
    buttonsPowerMovCall: { type: Boolean, default: true },
    buttonsPowerMovChat: { type: Boolean, default: true },
    buttonsPowerRecrutamento: { type: Boolean, default: true },
    buttonsPowerSuporte: { type: Boolean, default: true },
    buttonsPowerCdc: { type: Boolean, default: true },
    buttonsPowerEntretenimento: { type: Boolean, default: true },
    buttonsPowerEventos: { type: Boolean, default: true },
    //

    //staff
    areas: { type: Array, default: [] },
    //

    //registrador
    memberMention: { type: String, default: "" },
    userNameRegistrador: { type: String, default: "" },
    registrados: { type: Number, default: 0 },
    //------------------------------------
    

})

module.exports = model("Staff", schama)


