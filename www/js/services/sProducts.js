function sProducts($q){
	var me = this; 

	me.id = null;
	me.name = null;
	me.idCategory = null;
	me.popularity = null; 
	me.idMeasures = null;  
	me.image = null ; 
	me.quantity = null;

	me.add = function(id, name, category, popularity, measures, image){
		me.id = id;
		me.name = name;
		me.idCategory = category;
		me.popularity = popularity; 
		me.idMeasures = measures;  
		me.image = image;
		me.quantity = 1;
	}

	me.searchProducts = function(){  

		var deferred = $q.defer();	
		CB.CloudApp.init("yjsvgmyowven","3ba4ee4a-40a8-4472-b8f2-49579a22a25e");
		new CB.CloudQuery('Prices').equalTo("state",true).distinct("idProduct").then(function(productsAvailable){
			
			var objProducts = [];
			productsAvailable.forEach(function(v,k){
				new CB.CloudQuery('Products').findById(v.get("idProduct").id).then(function(data){	
					objProducts.push(data);
				});
			});

			deferred.resolve(objProducts);
		},function(error){
			deferred.reject(error);
		});

		return deferred.promise;
	}

	me.searchProductId = function(id){

	 	var deferred = $q.defer();
	 	var qP = new CB.CloudQuery('Products');
		qP.findById(id,{
			success: function(p){ 

			  deferred.resolve(p);

			},error: function(error){
			  deferred.reject(error);
			}
        });
        return deferred.promise;
    }

};
sProducts.$inject = ['$q'];
angular.module("persons.sProducts",[]).service("sProducts",sProducts);
