function sDetailOrderById($q, sOrders, sRequests){
  var me = this;  

  me.getStateOrder = function(nameState){
    
    var deferred = $q.defer(); 
    CB.CloudApp.init("yjsvgmyowven","3ba4ee4a-40a8-4472-b8f2-49579a22a25e"); 
    
    new CB.CloudQuery('States_Orders')
    .equalTo("name", nameState).find({
      success: function(data){
        deferred.resolve(data[0].id); 
      },error: function(error){
        deferred.reject(error); 
      }
    });

    return deferred.promise;  
  }

  me.resolveDetailOrder = function(order){
    var deferred = $q.defer();    
    
    CB.CloudApp.init("yjsvgmyowven","3ba4ee4a-40a8-4472-b8f2-49579a22a25e"); 

   /* new CB.CloudQuery('Detail_Orders')
    .equalTo("idOrder", new CB.CloudObject("Orders",order.id))
    .find().then(function(data){           

      data.forEach(function(value,key){
        order.products.forEach(function(v,k){
          
          if (value.get("idProduct").id == v.idProduct) {
            value.set("selected",true);
            value.save();
          };

        });   
      });
    }).then(function(){

      new CB.CloudQuery('Orders').findById(order.id,{
        success: function(data){

          sOrders.getStateOrder("Aprobado").then(function(idState){

            data.set("idStateOrder",new CB.CloudObject("States_Orders",idState));
            data.save();
            //deferred.resolve(true); 
          });

        },error: function(error){
          deferred.reject(error); 
        }
      });

    }).then(function(){*/

      sRequests.inspectorRequestState(order.idRequest).then(function(stateRequestText){

        sRequests.getStateRequest(stateRequestText).then(function(stateRequest){

          new CB.CloudQuery('Requests').findById(order.idRequest,{
            success: function(data){ 

              data.set("idStateRequest",new CB.CloudObject("States_Requests",stateRequest));
              data.save();
              deferred.resolve(true); 

            }, error: function(error){
              deferred.reject(error); 
            }
          });

            
        });
      });

  //  });  

    return deferred.promise;  
  }

  me.changeStateOrder = function(idOrder, nameState){

    var deferred = $q.defer(); 

    CB.CloudApp.init("yjsvgmyowven","3ba4ee4a-40a8-4472-b8f2-49579a22a25e"); 

    new CB.CloudQuery('States_Orders').equalTo("name", nameState)
    .findOne().then(function(data){

      return data.id;

    }).then(function(idStateOrder){

      new CB.CloudQuery('Orders').findById(idOrder,{
        success: function(data){

          data.set("idStateOrder",new CB.CloudObject("States_Orders",idStateOrder));
          data.save();
          
          deferred.resolve(true); 

        },error: function(error){
          deferred.reject(error); 
        }
      });
    });
   
    return deferred.promise;  
  }
  
  me.searchOrdersById = function(idOrder){
    var deferred = $q.defer();  

    CB.CloudApp.init("yjsvgmyowven","3ba4ee4a-40a8-4472-b8f2-49579a22a25e"); 

    new CB.CloudQuery('Detail_Orders')
    .equalTo("idOrder",new CB.CloudObject("Orders",idOrder))
    .find().then(function(data){

      return data;  

    }).then(function(data){
   
      var obj = [];
      data.forEach(function(v, k){ 
        new CB.CloudQuery('Products').findById(v.get("idProduct").id,{
          success: function(data){
              
            obj.push({
              id:v.id,
              idProduct:data.id,
              name:data.get("name"),
              quantity: v.get("quantity"),
              price: v.get("price"),
              selected:v.get("selected")
            }); 

          }, error: function(error){
            deferred.reject(error); 
          }
        }); 
      });  

       deferred.resolve(obj); 

    },function(error){
      deferred.reject(error);  
    });

    return deferred.promise;  
  }

  me.searchProductsOrder = function(objOrder){

    var deferred = $q.defer(); 

    objOrder.forEach(function(v,k){

            new CB.CloudQuery('Detail_Orders')
            .equalTo("idOrder",new CB.CloudObject("Orders",v.id))
            .find().then(function(data){ 

              return data;

            }).then(function(data){
         
                
                data.forEach(function(v, k){ 

                  new CB.CloudQuery('Products').findById(v.get("idProduct").id,{
                    success: function(dataProduct){ 
                     
                      v.products.push({ 
                        name:dataProduct.get("name"),
                        quantity:v.get("quantity"),
                        price:v.get("price"),
                        selected:v.get("selected")
                      });

                    }, error: function(error){
                      deferred.reject(error); 
                    }
                  }); 
                  
                  

                });  
                

                deferred.resolve(data);  



            },function(error){
               deferred.reject(error);  
            });  

    });




    return deferred.promise; 
  }






};

sDetailOrderById.$inject = ["$q","sOrders","sRequests"];
angular.module("persons.sDetailOrderById",["persons.sOrders","persons.sRequests"]).service("sDetailOrderById",sDetailOrderById);
