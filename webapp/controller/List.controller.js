sap.ui.define([
  "sap/ui/core/mvc/Controller"
], function(Controller){
  "use strict";

  return Controller.extend("com.myorg.myapp.controller.List", {

    onInit: function () {

      var oModel = this.getOwnerComponent().getModel(); 

      var data = oModel.getProperty("/invoices");

      var today = new Date();

      data.forEach(function(item) {

        var due = new Date(item.dueDate);

        if (due < today) {
          item.status = "En retard";
          item.state = "Error";
        } else {
          item.status = "Payée";
          item.state = "Success";
        }

      });

      oModel.setProperty("/invoices", data);
    },

    onPress: function(oEvent){

      var oContext = oEvent.getSource().getBindingContext();
      var sId = oContext.getProperty("id");

      this.getOwnerComponent().getRouter().navTo("detail", {
        id: sId
      });

    }

  });
});
