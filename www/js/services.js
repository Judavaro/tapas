
s.$inject = ["$q"];
angular.module("persons.s",[]).service("s",s);

////////////////////////////////////////////////////////////////////////////////////////////
//******************************************************************************************
//
// SERVICIO PEDIDOS
//
//******************************************************************************************
////////////////////////////////////////////////////////////////////////////////////////////

app.service("ServicioPedido",function(
	$rootScope, 
	$ionicPopup,
	$state,
	$interval
	){ 
	var yo = this;

	////////////////////////////////////////////////////////////////////////////////////////////
  //******************************************************************************************
  //
  // CONSULTAR LAS ORDENES ACTUALES DEL USUARIO
  //
  //******************************************************************************************
  ////////////////////////////////////////////////////////////////////////////////////////////
  yo.ConsultarOrdenesXEmpresa = function(){
  	
  	$rootScope.Ordenes = [];
  	new CB.CloudQuery('Ordenes')
  	.equalTo("IdEmpresa", new CB.CloudObject("User", "6dp7vwpV"))
  	.orderByDesc("createdAt")
  	.find({
  		success: function(data) { 
  			
  			for (var i=0; i < data.length; i++) {
  				$rootScope.$apply(function(){

  					var cantidad = 0;
  					var precio = 0;
  					data[i].get("Productos").forEach(function(v,k){
  						cantidad += parseInt(v.Cantidad);
  						precio += parseInt(v.Precio*v.Cantidad);
  					});

  					var Botonescanearcodigo;
  					var img;
  					if (data[i].get("ImgDistribuidor") == null) {
  						img = "img/photo-32.png";
  						Botonescanearcodigo = false;
  					}else{
  						img = data[i].get("ImgDistribuidor");
  						Botonescanearcodigo = true;
  					};

            //si el estado de la orden esta despachada 
            //no mostrar el scanner 
            if (data[i].get("Estado") == 9) {
            	Botonescanearcodigo = false;
            };

            $rootScope.Ordenes.push({
            	id:data[i].id,
            	IdPedido:data[i].get("IdPedido").id,
            	TiempoEstimado:data[i].get("TiempoEstimado"),
            	Estado:CambioEstado(data[i].get("Estado")),
            	createdAt:data[i].get("createdAt"),
            	Productos:data[i].get("Productos"),
                //Productos:data[i].get("ProductosCliente"),
                TotalCantidad:cantidad,
                TotalPrecio: precio,
                NombreDistribuidor:data[i].get("NombreDistribuidor"),
                ImgDistribuidor:img,
                Botonescanearcodigo: Botonescanearcodigo
            }); 
        });    




}
}, error: function(error){
	alert("error: "+error);        
}

});
}

yo.ValidarPedidoUsuario = function(){
	
	CB.CloudApp.init("ghqownkwocqa","13e44b87-4845-4f42-a9c9-bcc3435cde98");
	new CB.CloudQuery('Pedidos')
	.equalTo("IdPersona",new CB.CloudObject("User","LbI89ox9"))
	.equalTo("Estado",1)
	.find({
		success : function(lista){ 

	       /*
	      	if (lista.length > 0 ) { 

	      		$interval(function(){

	      			$ionicPopup.confirm({
				     title: 'Pedido Pendiente',
				     cssClass: 'text-center',
				     template: 'Usted tiene un pedido pendiente<br><br>¿Desea resolverlo?',
				     okText: 'Si',
				     okType: 'button-positive',
				     cancelText: 'No',
				     cancelType: 'button-light'
				   }).then(function(res) {
				     if(res) {
				     	$state.go("buscarpedido"); 
				     }else{
				     	yo.Listar();
				     }
				   });	
	      		},50000,144); 

	      	}else{
	      		yo.Listar();
	      	}; */
	      	yo.Listar();
	      	
	      }, error : function(error){
	      	
	      	$ionicPopup.show({
	      		title: 'Oops! Error Al Cargar Los Productos',
	      		scope: $scope,
	      		buttons: [{ text: 'Servicio Al ghqownkwocqa' }]
	      	});

	      }
	  }); 
}

	////////////////////////////////////////////////////////////////////////////////////////////
	//******************************************************************************************
	//
	// LISTA LOS PRODUCTOS EN LA PANTALLA PRINCIPAL
	//
	//******************************************************************************************
	////////////////////////////////////////////////////////////////////////////////////////////
	yo.Listar =  function(){
		
		CB.CloudApp.init("ghqownkwocqa","13e44b87-4845-4f42-a9c9-bcc3435cde98");
		var query = new CB.CloudQuery('Productos');
		query.orderByDesc('Popularidad');
		query.find({
			success : function(lista){
				
				$rootScope.Productos = [];
				lista.forEach(function(v,k){ 

					$rootScope.$apply(function(){
						$rootScope.Productos.push({
							id:v.id,
							NombreProducto:v.get("Nombre"),
							IdCategoria:v.get("IdCategoria"),
							Popularidad:v.get("Popularidad"),
							Cantidad:0,
							Imagen: v.get("Imagen")
						});
					});
				});  

			}, error : function(error){
				
				$ionicPopup.show({
					title: 'Oops! Error Al Cargar Los Productos',
					scope: $scope,
					buttons: [
					{ text: 'Servicio Al ghqownkwocqa' }
					]
				});

			}
		});
	}


	////////////////////////////////////////////////////////////////////////////////////////////
	//******************************************************************************************
	//
	// AUMENTA LA CANTIDAD DE UNIDADES POR PRODUCTO
	//
	//******************************************************************************************
	////////////////////////////////////////////////////////////////////////////////////////////
	
	var objPedido = [];
	yo.AumentarCantidad =  function(producto){

		if(objPedido.length == 0){
			InsertarProducto(producto);
		}else{

			var indice = -1;
			objPedido.forEach(function(v,k){
				if (v.id == producto.id) {
					indice = k;
				}
			});

			if (indice == -1){
				InsertarProducto(producto);				
			}else{
				objPedido[indice].Cantidad = objPedido[indice].Cantidad + 1;
			}
		}

		console.clear();
		console.log("objPedido:");
		objPedido.forEach(function(v,k){ 
			console.log("{\n id:"+v.id+",\nNombreProducto: "+v.NombreProducto+",\nIdCategoria: "+v.IdCategoria+",\nPopularidad: "+v.Popularidad+",\nCantidad: "+v.Cantidad+",\nimagen: "+v.imagen+" \n}\n")
		})		
		console.log("objPedido Longitud: "+objPedido.length);
	}

	////////////////////////////////////////////////////////////////////////////////////////////
	//******************************************************************************************
	//
	// INSERTA UN PRODUCTO AL CARRITO DE COMPRAS
	//
	//******************************************************************************************
	////////////////////////////////////////////////////////////////////////////////////////////
	function InsertarProducto(producto){

		var objProducto = {};
		objProducto = {
			id:producto.id,
			NombreProducto:producto.NombreProducto,
			IdCategoria:producto.IdCategoria.id,
			Popularidad:producto.Popularidad,
			Cantidad:1,
			imagen:producto.Imagen
		}
		objPedido.push(objProducto);
	}

	////////////////////////////////////////////////////////////////////////////////////////////
	//******************************************************************************************
	//
	// DEVUELVE LA CANTIDAD DE PRODUCTOS QUE SE ENCUENTRAN EN EL CARRITO DE COMPRAS
	//
	//******************************************************************************************
	////////////////////////////////////////////////////////////////////////////////////////////
	yo.CantidadProductos = function(){
		var cont = 0;
		objPedido.forEach(function(v,k){
			cont = cont + objPedido[k].Cantidad
		})	
		return cont;
	}

	////////////////////////////////////////////////////////////////////////////////////////////
	//******************************************************************************************
	//
	// DISMINUYE LA CANTIDAD DE UNIDADES POR PRODUCTO
	//
	//******************************************************************************************
	////////////////////////////////////////////////////////////////////////////////////////////
	yo.DisminuirCantidad =  function(producto){

		var indice = -1;
		objPedido.forEach(function(v,k){
			if (v. id == producto. id) {
				indice = k;
			}
		});

		

		if (indice > -1 ){
			objPedido[indice].Cantidad = parseInt(producto.Cantidad) - 1;

			if(objPedido[indice].Cantidad == 0){
				objPedido.splice(indice, 1); 
			}
		}

		console.clear();
		console.log("objPedido:");
		objPedido.forEach(function(v,k){
			console.log("{\n id:"+v. id+",\nNombreProducto: "+v.NombreProducto+",\nIdCategoria: "+v.IdCategoria+",\nPopularidad: "+v.Popularidad+",\nCantidad: "+v.Cantidad+",\nimagen: "+v.imagen+" \n}\n")
		})		
		console.log("objPedido Longitud: "+objPedido.length);
	}

	////////////////////////////////////////////////////////////////////////////////////////////
	//******************************************************************************************
	//
	// ENVIAR EL EL CARRITO DE COMPRAS PARA EL DETALLE DEL PEDIDO
	//
	//******************************************************************************************
	////////////////////////////////////////////////////////////////////////////////////////////
	yo.ObtenerPedido =  function(){
		return objPedido;
	}

	////////////////////////////////////////////////////////////////////////////////////////////
	//******************************************************************************************
	//
	// INSERTAR PEDIDO EN LA CLASE PEDIDO EN PARSE.COM
	//

	//******************************************************************************************
	////////////////////////////////////////////////////////////////////////////////////////////
	yo.InsertarPedido = function(){

	/*	var user = new Parse.Object.extend("_User");
		var consultauser = new Parse.Query(user);
		consultauser.equalTo(" id","XIMruFZZ4l");
		consultauser.first().then(function(data){
			return data; 
		}).then(function(data){

			var obj = new CB.CloudObject('TableName');
			obj.set('ColumnName', data);
			obj.save({
			    success : function(obj){
			        //obj saved. 
			    },error : fucntion(error){
			        //error
			    }
			});*/

 			 //faltan validaciones

 			 var newobj = new CB.CloudObject('Pedidos');
 			 newobj.set("IdPersona", new CB.CloudObject("User", "LbI89ox9"));
 			 newobj.set("Productos",yo.ObtenerPedido());
 			 newobj.set("Estado",1);
 			 newobj.save().then(

 			 	function(data){

				//Inserta en tabla espejo para que pueda trabajar bien la empresa
				var a = new CB.CloudObject('PedidosEmpresa');
				a.set("IdPedido", new CB.CloudObject("Pedidos", data.id));
				a.set("IdPersona", new CB.CloudObject("User", data.get("IdPersona").id));
				a.set("Productos",data.get("Productos"));
				a.set("Estado",data.get("Estado"));
				a.save().then(

					function(data){

						$ionicPopup.alert({
							title: 'Pedido Guardado Con Exito!',
							cssClass: 'text-center',
							template: 'Su pedido ha sido generado con exito, espera un poco para que elijas el tiempo y el precio que deseas tener.',
							okText: 'Cerrar',
							okType: 'button-positive'
						}).then(function(res) {
							if(res != null) { 
								$state.go("buscarpedido");
							}
						});
						
					}, function(error){
						$ionicPopup.alert({
							title: 'Error guardando el pedido duplicado.',
							cssClass: 'text-center',
							template: '<b>Error: </b>'+error,
							okText: 'Cerrar',
							okType: 'button-assertive'
						});
						
					});



			}, function( error){
				$ionicPopup.alert({
					title: 'Error guardando el pedido.',
					cssClass: 'text-center',
					template: '<b>Error: </b>'+error,
					okText: 'Cerrar',
					okType: 'button-assertive'
				});
			});




		//})
}

	////////////////////////////////////////////////////////////////////////////////////////////
	//******************************************************************************************
	//
	// AUMENTA EL NÚMERO DE SEGUIDORES/ME GUSTA POR CADA PRODUCTO
	//
	//******************************************************************************************
	////////////////////////////////////////////////////////////////////////////////////////////
	yo.AumentarPopularidad =  function(){

	}

	////////////////////////////////////////////////////////////////////////////////////////////
	//******************************************************************************************
	//
	// CANCELA EL PEDIDO COMPLETAMENTE
	//
	//******************************************************************************************
	////////////////////////////////////////////////////////////////////////////////////////////
	yo.CancelarPedido = function(){
		objPedido = [];
		$rootScope.Productos.forEach(function(v,k){
			v.Cantidad = 0;
		});
		$rootScope.misordenes = false;
		console.clear();
		console.log("cancelado");
	}
});