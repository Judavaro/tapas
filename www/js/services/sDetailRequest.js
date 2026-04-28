function sDetailRequest($q){
  
  var me = this;   

  me.id = null;
  me.idRequest = null;
  me.idProduct = null;
  me.quantity = null; 

  me.searchDetailRequest  = function(id){
 
    var d = $q.defer();   
    var query = new CB.CloudQuery("Details_Requests");
    query.equalTo("idRequest", new CB.CloudObject("Requests",id));
    query.find().then(function(data){
        d.resolve(data);
    }, function(error){
        d.reject(error);
    });
    return d.promise;
  }

  me.insertRequest = function(objRequest){ 

    var deferred = $q.defer();

    var r = new CB.CloudObject('Requests');
    r.set("idPeople", new CB.CloudObject("People", "KTy5J0pm"));
    r.set("idStateRequest",new CB.CloudObject("States_Requests","JXCIvJlh"));
    r.save().then(function(request){

      objRequest.forEach(function(v,k){

          var dr = new CB.CloudObject('Details_Requests');
          dr.set("idRequest",new CB.CloudObject("Requests",request.id));
          dr.set("idProduct",new CB.CloudObject("Products",v.id));
          dr.set("quantity", v.quantity);
          dr.save({
            success: function(data){
              if(data){
                deferred.resolve(data);
              }
            },error: function(error){
                deferred.reject(error);
            } 
          }); 
      });
    },function(error){
      deferred.reject(error);
    });
    return deferred.promise; 
  }

 
  




};

sDetailRequest.$inject = ["$q"];
angular.module("persons.sDetailRequest",[]).service("sDetailRequest",sDetailRequest);
