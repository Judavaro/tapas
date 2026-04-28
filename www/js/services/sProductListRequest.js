function sProductListRequest(sProducts){
	var me = this;   

	me.searchProducts = function(){
		return sProducts.searchProducts();  
	};  
};

angular.module("persons.sProductListRequest",["persons.sProducts"]).service("sProductListRequest",sProductListRequest);