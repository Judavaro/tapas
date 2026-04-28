function cOrders($scope, $ionicSideMenuDelegate, $ionicPopup, sOrders, $http, $state, $stateParams){
	var me = this; 

	me.refreshOrders = function(){
		$http.get('#/orders').success(function() { 
	     	me.init();
	    }).finally(function() {  
	      $scope.$broadcast('scroll.refreshComplete');
	    });
	}
 

/*	me.productsOrderById = function(idOrder){

		sOrders.searchProductsOrderById(idOrder).then(function(data){
		 	me.productsOrder = data;   
		}).catch(function(error){

			$ionicPopup.alert({
		     title: 'Error del sistema',
		     cssClass: 'text-center',
		     template: 'Hubo un error al cargar los productos, servicio al cliente puede ayudarle. <br><br><b>Error:<br></b>'+error,
		     okText: 'Servicio al cliente',
		     okType: 'button-assertive' 
		   });

		}); 


	} */

	me.detailOrder = function(idRequest, idOrder){ 
		$state.go("detailOrder",{idOrder:idOrder,idRequest:idRequest});
	}

	me.init = function(){ 
 
		sOrders.searchOrders($stateParams.idRequest).then(function(data){
		 	me.orders = data; 
		}).catch(function(error){

			$ionicPopup.alert({
		     title: 'Error del sistema',
		     cssClass: 'text-center',
		     template: 'Hubo un error al cargar los productos, servicio al cliente puede ayudarle. <br><br><b>Error:<br></b>'+error,
		     okText: 'Servicio al cliente',
		     okType: 'button-assertive' 
		   }); 
		}); 
	};

	me.toggleLeft = function() { 
		$ionicSideMenuDelegate.toggleLeft(); 
	};
	
};

cOrders.$inject = ['$scope','$ionicSideMenuDelegate', '$ionicPopup',"sOrders", "$http", "$state","$stateParams"];
angular.module("persons.cOrders", ["ionic","persons.sOrders"]).controller("cOrders",cOrders);