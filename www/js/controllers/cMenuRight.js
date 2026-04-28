function cMenuRight($scope, $ionicPopup, sMenuRight, $state ){
	var me = this;
	
	me.init = function(){  
 /*
		sMenuRight.searchCategoriesProducts().then(function(data){
			//me.categoriesProducts = data; 
		}).catch(function(error){

			$ionicPopup.alert({
				title: 'Error al consultar las categorías',
				cssClass: 'text-center',
				template: 'Se ha producido un error al cargar las categorías. <br>Error: '+error,
				okText: 'Cerrar',
				okType: 'button-assertive',
			});
		}); */
	}

	me.deleteFilterCategory = function(){
		$state.go("productsListRequest");	 	
	}

	me.searchProductsCategoty = function(idCategory){
		
	}
};
cMenuRight.$inject = ['$scope', '$ionicPopup', 'sMenuRight','$state'];
angular.module("persons.cMenuRight", ["ionic","persons.sMenuRight", "persons.cProductListRequest"]).controller("cMenuRight",cMenuRight);