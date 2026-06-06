sap.ui.define([
  "sap/ui/core/UIComponent",
  "sap/ui/model/json/JSONModel"
], function (UIComponent, JSONModel) {
  "use strict";

  return UIComponent.extend("com.myorg.myapp.Component", {

    metadata: {
      manifest: "json"
    },

    init: function () {

      UIComponent.prototype.init.apply(this, arguments);

      // MODEL
      var oModel = new JSONModel({

       invoices: [
  {
    id: "F1000",
    client: "Restaurant Pasta Cosi",
    amount: 500,
    dueDate: "2026-06-02",
    date: "2026-05-25",
    deliveryDate: "2026-05-25",
    location: "Tunis,LAC1",
    paymentMethod: "Espèce"
  },
  {
    id: "F2000",
    client: "Restaurant Big Hause",
    amount: 1200,
    dueDate: "2026-06-10",
    date: "2026-05-27",
    deliveryDate: "2026-05-27",
    location: "Tunis,el Manzah",
    paymentMethod: "Virement bancaire"
  },
  {
    id: "F3000",
    client: "Restaurant Chez am Adel",
    amount: 800,
    dueDate: "2026-06-07",
    date: "2026-06-01",
    deliveryDate: "2026-06-01",
    location: "Sousse,Zone touristique",
    paymentMethod: "Virement bancaire"
  },
  {
    id: "F4000",
    client: "Fast Food Lab station",
    amount: 1500,
    dueDate: "2026-06-01",
    date: "2026-05-20",
    deliveryDate: "2026-05-20",
    location: "Ariana",
    paymentMethod: "Chèque"
  },
  {
    id: "F5000",
    client: " Mlewi Chez Am kamel",
    amount: 300,
    dueDate: "2026-06-15",
    date: "2026-06-07",
    deliveryDate: "2026-06-07",
    location: "Marsa",
    paymentMethod: "Espèce"
  }
],
        user: {
          name: "Admin",
          password: "admin123"
        }
      });

      this.setModel(oModel);

      // ROUTER
      this.getRouter().initialize();
    }

  });
});