function cDetailRequest($scope, $ionicPopup, $state, $interval, $ionicSideMenuDelegate, $stateParams, $rootScope, sDetailRequest){
	var me = this;
	var request = $stateParams.request; 

	me.toggleLeft = function() {
	    $ionicSideMenuDelegate.toggleLeft();
	};

	me.rejectRequest = function(){

		$ionicPopup.confirm({
	     title: 'Cancelación Del Pedido',
	     cssClass: 'text-center',
	     template: '¿Estas seguro de deshacer este pedido?',
	     okText: 'Si',
	     okType: 'button-assertive',
	     cancelText: 'No',
	     cancelType: 'button-light'
	   }).then(function(res) {
	     if(res){
	     	
	     	request = null; 
			$rootScope.misordenes = false; 
	     	$state.go("productsListRequest"); 
	     }
	   });
		
		//producto.Cantidad = 0;
	}

	me.resolveRequest = function(){
		
		$ionicPopup.confirm({
	     title: 'Confirmación Del Pedido',
	     cssClass: 'text-center',
	     template: '¿Estas seguro de hacer este pedido?',
	     okText: 'Si',
	     okType: 'button-balanced',
	     cancelText: 'No',
	     cancelType: 'button-light'
	   }).then(function(res) {
	     if(res) {

	     	sDetailRequest.insertRequest(request).then(function(data){
	     		if(data){

	     			$ionicPopup.alert({
				     title: 'Registro de pedido',
				     cssClass: 'text-center',
				     template: 'Su pedido ha sido registrado exitosamente, espera unos minutos estamos gestionando tu pedido',
				     okText: 'Continuar',
				     okType: 'button-positive',
				   	}).then(function(res) {
				     if(res){ 
				     	$state.go("requests"); 
				     }
				   	});  
	     		};
	     	}).catch(function(error){

	     		$ionicPopup.alert({
			     title: 'Error de registro',
			     cssClass: 'text-center',
			     template: 'Hubo un error registrando su pedido vuelva a intentarlo. <br><br><b>Error: </b><br><br>'+error,
			     okText: 'Cerrar',
			     okType: 'button-assertive' 
			   });
	     	});	     	
	     }
	   });
	}

	
 

	me.init = function(){
		
		var objProducts = [];

		request.forEach(function(v,k){		 
			objProducts.push({
				id:v.id,
				name:v.name,
				idCategory:v.idCategory,
				populity:v.populity,
				quantity:v.quantity,
				idMeasures:v.idMeasures 
			});	
		});
		me.detailProducts = objProducts;	
	}
};
cDetailRequest.$inject = ['$scope', '$ionicPopup','$state','$interval','$ionicSideMenuDelegate','$stateParams','$rootScope','sDetailRequest'];
angular.module("persons.cDetailRequest", ["ionic", "persons.sDetailRequest"]).controller("cDetailRequest",cDetailRequest);