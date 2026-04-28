function cDetailOrderById($scope, $ionicSideMenuDelegate, $ionicPopup, sDetailOrderById, $http, $state, $stateParams){
	var me = this;

	var order = {
		id: $stateParams.idOrder,
		idRequest: $stateParams.idRequest,
		products: []
	};

	me.resolveProduct = function(idProduct){

		if (order.products.length == 0) {
			order.products.push({idProduct:idProduct});
		}else{ 

			var band = -1;
			order.products.forEach(function(v,k){
				
				if(v.idProduct.indexOf(idProduct) != -1){
					band = k;
				}
			});

			if (band == -1) {
				order.products.push({idProduct:idProduct});
			}else{
				order.products.splice(band, 1);
			}; 
		};

		console.clear(); 
			order.products.forEach(function(v,k){			
				console.log("idProduct: "+v.idProduct)
			}); 
			console.log("length: "+order.products.length)
			
		
	}

	me.resolveOrder = function(){

		if (order.products.length == 0) {

			$ionicPopup.alert({
		     title: 'Aprobar Orden',
		     cssClass: 'text-center',
		     template: 'Debe seleccionar un producto para la aprobación de su orden.',
		     okText: 'Continuar',
		     okType: 'button-assertive' 
		   }); 

		}else{

			sDetailOrderById.resolveDetailOrder(order).then(function(data){ 
				if (data) {

					$ionicPopup.confirm({
						title: 'Aprobación De Orden',
						cssClass: 'text-center',
						template: 'Su orden ha sido aprobada con éxito, continue su seguimiento en el menú de pedidos.',
						okText: 'Seguir comprando',
						okType: 'button-balanced',
						cancelText: 'Mis Pedidos',
	     				cancelType: 'button-light'
					}).then(function(data){
						if (data) {
							$state.go("productsListRequest");
						}else{
							$state.go("requests");
						};
					}); 
				};

			}).catch(function(error){

				$ionicPopup.alert({
			     title: 'Error del sistema',
			     cssClass: 'text-center',
			     template: 'Hubo un error al aprobar su orden, comuniquece con servicio al cliente puede ayudarle. <br><br><b>Error:<br></b>'+error,
			     okText: 'Servicio al cliente',
			     okType: 'button-assertive' 
			   }); 

			}); 
		};
	} 

	me.rejectOrder = function(){

		$ionicPopup.confirm({
	     title: 'Cancelación De La Orden',
	     cssClass: 'text-center',
	     template: '¿Estas seguro desea cancelar esta orden?',
	     okText: 'Si',
	     okType: 'button-assertive',
	     cancelText: 'No',
	     cancelType: 'button-light'
	   }).then(function(res) {
	     if(res) {

	     	sDetailOrderById.changeStateOrder($stateParams.idOrder, "Cancelado").then(function(data){

	     		if (data) {

	     			$ionicPopup.alert({
				     title: 'Cancelación De Orden',
				     cssClass: 'text-center',
				     template: 'Se ha cancelado su orden exitosamente!.',
				     okText: 'Continuar',
				     okType: 'button-balanced' 
				   }).then(function(){
						$state.go("orders");   	
				   }); 
	     		};

			 	
			}).catch(function(error){

				$ionicPopup.alert({
			     title: 'Error del sistema',
			     cssClass: 'text-center',
			     template: 'Hubo un error al cancelar la orden, comuniquece con servicio al cliente puede ayudarle. <br><br><b>Error:<br></b>'+error,
			     okText: 'Servicio al cliente',
			     okType: 'button-assertive' 
			   }); 

			});  
	     }
	   });
	} 

	

	me.init = function(){   
	
		sDetailOrderById.searchOrdersById($stateParams.idOrder).then(function(data){
		 	me.detailOrder = data; 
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

cDetailOrderById.$inject = ['$scope','$ionicSideMenuDelegate', '$ionicPopup',"sDetailOrderById", "$http", "$state","$stateParams"];
angular.module("persons.cDetailOrderById", ["ionic","persons.sDetailOrderById"]).controller("cDetailOrderById",cDetailOrderById);