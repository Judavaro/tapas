function cDetailRequestById($scope, $ionicSideMenuDelegate, $ionicPopup, sDetailRequestById, $http, $state, $stateParams){
	var me = this; 

	me.init = function(){ 
 
		sDetailRequestById.searchDetailRequestById($stateParams.idRequest).then(function(data){
		 	me.detailRequests = data;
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

	me.goToOrders = function(){ 
		$state.go("orders",{idRequest:$stateParams.idRequest});
	}  
};

cDetailRequestById.$inject = ['$scope','$ionicSideMenuDelegate', '$ionicPopup',"sDetailRequestById", "$http", "$state","$stateParams"];
angular.module("persons.cDetailRequestById", ["ionic","persons.sDetailRequestById"]).controller("cDetailRequestById",cDetailRequestById);