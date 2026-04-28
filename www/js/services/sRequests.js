function sRequests($q, sDetailRequest, sProducts){
  var me = this;  

  me.id = null;
  me.idPerson = null;
  me.state = null;
  me.products = [];  

  me.getStateRequest = function(nameState){
    
    var deferred = $q.defer(); 
    CB.CloudApp.init("yjsvgmyowven","3ba4ee4a-40a8-4472-b8f2-49579a22a25e"); 
    
    new CB.CloudQuery('States_Requests')
    .equalTo("name", nameState).find({
      success: function(data){
        deferred.resolve(data[0].id); 
      },error: function(error){
        deferred.reject(error); 
      }
    });

    return deferred.promise;  
  }

  me.inspectorRequestState = function(idRequest){

    var deferred = $q.defer(); 
    CB.CloudApp.init("yjsvgmyowven","3ba4ee4a-40a8-4472-b8f2-49579a22a25e"); 
    //consultar en el detalle del request los productos del request
    //consultar los productos registrados en el detalle de las ordenes

    var objRequest = [];

    new CB.CloudQuery('Details_Requests')
    .equalTo("idRequest", new CB.CloudObject("idRequest", idRequest))
    .find().then(function(requests){

      requests.forEach(function(v,k){

        objRequest.push({
          idProduct: v.get("idProduct").id,
          quantity: v.get("quantity")
        }); 
      }); 

    }).then(function(){
        

        new CB.CloudQuery('Orders')
        .equalTo("idRequest", new CB.CloudObject("idRequest", idRequest))
        .find().then(function(data){

            return data;
           
        }).then(function(ordersOfRequest){ 

            var objOrder = [];  

            ordersOfRequest.forEach(function(v,k){

              new CB.CloudQuery('Detail_Orders')
              .equalTo("idOrder", new CB.CloudObject("Orders", v.id))
              .find().then(function(detailOrdersOfRequest){   

                detailOrdersOfRequest.forEach(function(va,ke){

                        if (objOrder.length == 0) {

                          objOrder.push({
                            idProduct: va.get("idProduct").id,
                            quantity: va.get("quantity")
                          }); 

                        }else{

                          var exist = -1; 
                          objOrder.forEach(function(value, key){

                            if (value.idProduct == va.get("idProduct").id) {
                              exist = key;
                            };
                          }); 

                          if (exist != -1) {
                              objOrder[exist].quantity = objOrder[exist].quantity + va.quantity;
                          }else{

                            objOrder.push({
                              idProduct: va.get("idProduct").id,
                              quantity: va.get("quantity")
                            }); 
                          };

                        };

                });

 
        
            });
          });

          /* -- */
          
          if (objRequest.length == objOrder.length) {

              var cont = 0;
              objRequest.forEach(function(vRequest,k){

                objOrder.forEach(function(vOrder, key){

                  if (vRequest.idProduct == vOrder.idProduct && 
                      vRequest.quantity == vOrder.quantity) {

                      cont++;
                  };

                }); 

              });

              if (cont == objRequest.length) {
                deferred.resolve("Completo");
              }else{
                deferred.resolve("Incompleto");
              };
          }else{
              deferred.resolve("Incompleto");
          };

          
          













          

        });

    });




































    return deferred.promise; 







  }

  me.searchRequests = function(){  
    
    var deferred = $q.defer(); 

    CB.CloudApp.init("yjsvgmyowven","3ba4ee4a-40a8-4472-b8f2-49579a22a25e"); 
    new CB.CloudQuery('Requests').equalTo("idPeople",new CB.CloudObject("People", "KTy5J0pm")).orderByDesc('createdAt')
    .find().then(function(data){

      return data;

    }).then(function(data){
      
      var obj = [];
      data.forEach(function(v, k){ 
        new CB.CloudQuery('States_Requests').findById(v.get("idStateRequest").id,{
          success: function(dataState){
            
            obj.push({
              id:v.id,
              state:dataState.get("name"),
              createdAt: dataState.createdAt
            });

          }, error: function(error){
            deferred.reject(error); 
          }
        }); 
      }); 

      obj = JSON.parse(obj);

      deferred.resolve(obj);
  

      /*var obj = [];
      data.asyncForEach(function(v){

          new CB.CloudQuery('States_Requests').findById(v.get("idStateRequest").id,{
            success: function(dataState){
              
              obj.push({
                id:v.id,
                state:dataState.get("name"),
                createdAt: dataState.createdAt
              });

            }, error: function(error){
              deferred.reject(error); 
            }
          });

      }, function done(){
        
         deferred.resolve(obj);

      }); */
       

    },function(error){
      deferred.reject(error);  
    });

    return deferred.promise; 
  }
};

sRequests.$inject = ["$q", "sDetailRequest","sProducts"];
angular.module("persons.sRequests",["persons.sDetailRequest","persons.sProducts"]).service("sRequests",sRequests);
