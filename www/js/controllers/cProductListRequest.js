function cProductListRequest( $scope, $ionicSideMenuDelegate,  $ionicPopup, $state, $rootScope, $interval, $http, sProductListRequest){
	var me = this;
	me.quantity = 0;

	me.informationProduct = function(product){
		$state.go("informationProductById",{productName:product.name,productPopularity:product.popularity,productDescription:product.description});
	}

	//ServicioPedido.ValidarPedidoUsuario();
	/*if(ServicioPedido.CantidadProductos() == 0){
		$rootScope.misordenes = false;	
	}else{
		$rootScope.misordenes = true;	
		$scope.cantidadproductoorden = ServicioPedido.CantidadProductos();
	}
	$scope.AumentarPopularidad = function(product){
		//ServicioPedido.AumentarPopularidad();	
		//SProductListRequest.IncreasePopularity();
	}*/
/*
	
	me.crearProducto = function(){
		
		CB.CloudApp.init("yjsvgmyowven","3ba4ee4a-40a8-4472-b8f2-49579a22a25e"); 

	    var asdf = new CB.CloudObject('Products');
	    asdf.set("name","Whisky 12 Años Botella X 750ml");
	    asdf.set("image","nVQVf7380r.jpg");
	    asdf.set("popularity",0);
	    asdf.set("idCategory", new CB.CloudObject("Categories_Products","goCfd4Rn"));
	    asdf.set("idMeasures", new CB.CloudObject("Measures","SGx1mD28"));
	    asdf.set("quantity",0);
	    asdf.save({
	    	success: function(data){
	    		if (data) {alert("Ok")};
	    	},error: function(error){
	    		alert(error);
	    	}
	    });
	}*/


	    		/*id:v.id,
		  			name:v.get("name"),
		  			category:v.get("idcategory"),
		  			popularity:v.get("popularity"),
		  			idMeasures:v.get("idMeasures"), 
		  			image: v.get("imagen"),
		  			quantity: 0 
	}*/

	me.init = function(){   	

	/*	sProductListRequest.searchProducts().then(function(data){	
			me.products = data;
		}).catch(function(error){
			$ionicPopup.alert({
		     title: 'Error del sistema',
		     cssClass: 'text-center',
		     template: 'Hubo un error al cargar los productos, servicio al cliente puede ayudarle. <br><br><b>Error:<br></b>'+error,
		     okText: 'Servicio al cliente',
		     okType: 'button-assertive' 
		   });
		}); */
	};
	
	me.toggleLeft = function() {
		$ionicSideMenuDelegate.toggleLeft();  
	};

	me.toggleRight = function() { 
		$ionicSideMenuDelegate.toggleRight(); 
	};  
	
	var productListRequest = []; 
	me.increaseAmount = function(product){

		if(productListRequest.length == 0){
			me.insertProduct(product);
		}else{  
			var i = me.searchProductIndexCache(product); 
			if (i == -1){
				me.insertProduct(product);				
			}else{ 
				productListRequest[i].quantity = productListRequest[i].quantity + 1;
			}
		}

		console.clear();
		console.log("productListRequest:");
		productListRequest.forEach(function(v,k){ 
			console.log("{\n id:"+v. id+",\nNombreProducto: "+v.name+",\nIdCategoria: "+v.idCategory+",\nPopularidad: "+v.popularity+",\nCantidad: "+v.quantity+",\nimagen: "+v.image+",\n Medidas: "+v.idMeasures+" \n}\n")
		})		
		console.log("productListRequest Longitud: "+productListRequest.length);
		
		me.totalAmountRequest = me.quantityProducts();
		me.totalAmountRequestBar = true; 
		//me.quantity = parseInt(me.quantity)  + 1;
		product.set("quantity", product.get("quantity") + 1);
	};

	me.quantityProducts = function(){
		
		var cont = 0;
		productListRequest.forEach(function(v,k){
			cont = cont + productListRequest[k].quantity;
		})	
		return cont;
	}

	me.decreaseAmount = function(product){
		
		var i = me.searchProductIndexCache(product); 
		if (i > -1 ){
			productListRequest[i].quantity = parseInt(product.get("quantity")) - 1;

			if(productListRequest[i].quantity == 0){
				productListRequest.splice(i, 1); 
			}
		} 

		console.clear();
		console.log("productListRequest:");
		productListRequest.forEach(function(v,k){ 
			console.log("{\n id:"+v. id+",\nNombreProducto: "+v.name+",\nIdCategoria: "+v.idCategory+",\nPopularidad: "+v.popularity+",\nCantidad: "+v.quantity+",\nimagen: "+v.image+",\n Medidas: "+v.idMeasures+" \n}\n")
		})		
		console.log("productListRequest Longitud: "+productListRequest.length);

		me.totalAmountRequest = me.quantityProducts();	
		if (me.totalAmountRequest == 0) {me.totalAmountRequestBar = false; };
		if (product.get("quantity") > 0) {product.set("quantity", product.get("quantity") - 1)} 
	};

	me.searchProductIndexCache = function(product){  
		var i = -1;
		productListRequest.forEach(function(v,k){
			if (v.id == product.id) {
				i = k;
			}
		});  
		return  i;
	}

	me.viewDetailRequest = function(){

		if (me.quantityProducts() == 0) {
			$ionicPopup.alert({
				title: 'Pedido Vacío!',
				cssClass: 'text-center',
				template: '¡Señor usuario debe seleccionar uno de nuestros productos!',
				okText: 'Cerrar',
				okType: 'button-assertive'
			});
		}else{
			$state.go("detailRequest",{request:productListRequest});
		}
	}

	me.insertProduct = function(product){
		
		var objProduct = new sProducts();
		objProduct.add(
			product.id,
			product.get("name"),
			product.get("idCategory").id,
			product.get("popularity"),
			product.get("idMeasures").id, 
			product.get("image")
		);
		productListRequest.push(objProduct);
	}
 

	me.ObtenerProductos5 = function(){

		$http.get('#/ppal').success(function() { 
			
			$interval(function(){
				console.log("Consultamos por 5");
				$scope.$broadcast('scroll.infiniteScrollComplete');
			},5000,1)
			
		}); 
	}




};

cProductListRequest.$inject = ['$scope','$ionicSideMenuDelegate','$ionicPopup','$state','$rootScope','$interval','$http','sProductListRequest'];
angular.module("persons.cProductListRequest", ['ionic','persons.sProductListRequest','persons.cMenuRight']).controller("cProductListRequest",cProductListRequest);

