function sOrders($q){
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

  me.searchOrders = function(idRequest){

    var deferred = $q.defer(); 
    CB.CloudApp.init("yjsvgmyowven","3ba4ee4a-40a8-4472-b8f2-49579a22a25e"); 

 //   me.getStateOrder("Aprobado", "Cancelado").then(function(idState){

      new CB.CloudQuery('Orders')
      .equalTo("idRequest",new CB.CloudObject("Requests",idRequest))
      .orderByDesc("createdAt")
      //.notEqualTo("idStateOrder",new CB.CloudObject("States_Orders",idState))
       
      .find().then(function(data){

        return data;

      }).then(function(data){
     
        var arrayOrders = [];
        data.forEach(function(v, k){ 
          new CB.CloudQuery('States_Orders').findById(v.get("idStateOrder").id,{
            success: function(dataState){
                
              arrayOrders.push({
                id:v.id,
                idRequest: v.get("idRequest").id,
                state:dataState.get("name"),
                createdAt: v.createdAt 
              }); 

            }, error: function(error){
              deferred.reject(error); 
            }
          }); 
        });  

        deferred.resolve(arrayOrders); console.log("obj: "+arrayOrders.length)

      },function(error){
        deferred.reject(error);  
      });

    //});



    return deferred.promise;  
  } 
};

sOrders.$inject = ["$q"];
angular.module("persons.sOrders",[]).service("sOrders",sOrders);
