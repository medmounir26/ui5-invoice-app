sap.ui.define([
  "sap/ui/core/mvc/Controller"
], function (Controller) {
  "use strict";

  return Controller.extend("com.myorg.myapp.controller.Detail", {

    onInit: function () {

      this.getOwnerComponent().getRouter()
        .getRoute("detail")
        .attachPatternMatched(this._onMatched, this);
    },

    _onMatched: function (oEvent) {

      var sId = oEvent.getParameter("arguments").id;

      var oModel = this.getOwnerComponent().getModel();
      var data = oModel.getProperty("/invoices");

      var today = new Date();

      var index = data.findIndex(function (item) {
        return item.id === sId;
      });

      if (index !== -1) {

        var item = data[index];
        var due = new Date(item.dueDate);

        if (due < today) {
          item.status = "En retard";
          item.state = "Error";
        } else {
          item.status = "Valide";
          item.state = "Success";
        }


        this.getView().bindElement({
          path: "/invoices/" + index
        });

      }
    },

    onBack: function () {
      window.history.go(-1);
    }

  });
});