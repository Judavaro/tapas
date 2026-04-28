function sMenuRight($q){
	var me = this;   

	me.searchCategoriesProducts = function(){

		var deferred = $q.defer();	
		CB.CloudApp.init("yjsvgmyowven","3ba4ee4a-40a8-4472-b8f2-49579a22a25e");
		new CB.CloudQuery('Prices').equalTo("state",true).distinct("idProduct").then(function(productsAvailable){
			
			var categoriesList = [];
			productsAvailable.forEach(function(v,k){
				new CB.CloudQuery('Products').findById(v.get("idProduct").id).then(function(data){	
					
  					new CB.CloudQuery('Categories_Products').findById(data.get("idCategory").id,{
						success: function(dataCategories){  

							categoriesList.push({
								id:dataCategories.id,
								Name:dataCategories.get('name') 
							});  
						
						}, error: function(error){
							deferred.reject(error);  
						}
					});   
				});
			});

			deferred.resolve(categoriesList); 
			 
		},function(error){
			deferred.reject(error);
		});

		return deferred.promise;
	}
 
};

sMenuRight.$inject = ['$q'];
angular.module("persons.sMenuRight",[]).service("sMenuRight",sMenuRight);
