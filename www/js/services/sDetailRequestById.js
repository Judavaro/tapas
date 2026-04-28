function sDetailRequestById($q, sProducts){
  var me = this;    

  me.searchDetailRequestById = function(idRequest){  
    
    var deferred = $q.defer(); 

    CB.CloudApp.init("yjsvgmyowven","3ba4ee4a-40a8-4472-b8f2-49579a22a25e"); 
    new CB.CloudQuery('Details_Requests').equalTo("idRequest",new CB.CloudObject("Requests", idRequest))
    .find({
      success: function(data){
        
        var arrayProducts = [];
        data.forEach(function(v,k){

          sProducts.searchProductId(v.get("idProduct").id).then(function(product){
            return product;
          }).then(function(product){

            arrayProducts.push({
              id: product.id,
              name:product.get("name"),
              quantity:v.get("quantity")
            });


          }); 
        }); 
        deferred.resolve(arrayProducts); 
      }, error: function(error){
        deferred.reject(error); 
      }
    });

    return deferred.promise; 
  }
};

sDetailRequestById.$inject = ["$q", "sProducts"];
angular.module("persons.sDetailRequestById",["persons.sProducts"]).service("sDetailRequestById",sDetailRequestById);
