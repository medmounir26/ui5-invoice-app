sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast"
], function(Controller, MessageToast){
  "use strict";

  return Controller.extend("app.controller.Login", {

    onLogin: function(){
      var name = this.getView().getModel().getProperty("/user/name");

      if(name){
        this.getOwnerComponent().getRouter().navTo("list");
      } else {
        MessageToast.show("Entrer votre nom");
      }
    }

  });
});
