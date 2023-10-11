module.exports = class Ready {
    constructor(client) {
      this.client = client;
    }
  
    async ON(oldMessage, newMessage) {

        require('../../functions/instabot/instaUpdate')(this.client, oldMessage, newMessage)

    }
}