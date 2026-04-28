var usuarioenlinea = "2323";

app = angular.module("persons.controllers", ["ionic"])


////////////////////////////////////////////////////////////////////////////////////////////
//******************************************************************************************
//
// CONTROLADOR BUSCAR PEDIDO
//
//******************************************************************************************
////////////////////////////////////////////////////////////////////////////////////////////
app.controller('buscarpedido', function(
	$scope,
	$interval,
	ServicioPedido,
	$ionicPopup,
	$state,
	$ionicSideMenuDelegate
){
  	
	////////////////////////////////////////////////////////////////////////////////////////////
	//******************************************************************************************
	//
	// CLICK HACIA LA DERECHA PARA ABRIR EL MENÚ DESPLEGABLE
	//
	//******************************************************************************************
	////////////////////////////////////////////////////////////////////////////////////////////
	$scope.toggleLeft = function() {
	    $ionicSideMenuDelegate.toggleLeft();
	} 
	

	function init(){
 
		  	var objPedido = ServicioPedido.ObtenerPedido();
		 

		  	$scope.cantidadproductoorden = 332;
		  	$scope.buscarpedido = true;

			var cont = 0;
			var cantidadProductos = 0; 

			//Intervalo de busquda de ordenes para el usuario
			//$interval(function() {
				
				$scope.ordenes = [];

				/*
					consultamos pedidosempresa segun la sesión del usuario y el estado de los pedidos
					consultamos con el pedido en la tabla de ordenes

				*/
				CB.CloudApp.init("ghqownkwocqa","13e44b87-4845-4f42-a9c9-bcc3435cde98"); 

				new CB.CloudQuery('Ordenes')
				.equalTo("Estado", 5)
				//.equalTo("IdPedido", {"__type":"Pointer","className":"PedidosEmpresa","id":"txEBdfaeYN"})
				//.equalTo("IdPedido", {"__type":"Pointer","className":"PedidosEmpresa","id":"txEBdfaeYN"})
				.find({
				 	success: function(data) {
						
								//if (data.length > 0) {
							var aux = false;
							var posicion = 0;
							for (var i=0; i<data.length; i++) {

								if ($scope.ordenes.length > 0){
									for (var k=0; k< $scope.ordenes.length; k++) { 
										
										if ($scope.ordenes[k].IdOrden == data[i].id){
											posicion = k;
											aux = true;
								   		}						
									}
								}

								if(aux == false){
									posicion = i;
							   		$scope.ordenes[i] = {
								      IdOrden: data[i].id,
								      TiempoEstimado: data[i].get("TiempoEstimado"),
								      DetalleOrden: []
								    }					    					    
							    }

							    for (var j = 0;j < data[i].get("Productos").length;j++) {
							 		
							 		$scope.ordenes[posicion].DetalleOrden.push({
								    	id:data[i].get("Productos")[j].id,
								    	NombreProducto : data[i].get("Productos")[j].NombreProducto,
								      	Cantidad:parseInt(data[i].get("Productos")[j].Cantidad),
								      	Precio: data[i].get("Productos")[j].Precio,
								      	idPedido:data[i].get("Productos")[j].idPedido,
								      	Seleccionado: true
								    });    	


							    }
							}

							/*//Gestionamos los totales de las ordenes
							var Cantidades = 0;
							var Precios = 0;
							for (var m=0; m< $scope.ordenes.length; m++) { 

								Cantidades = 0;
								Precios = 0;
								$scope.ordenes[m].DetalleOrden.forEach(function(v,k){

						   			Cantidades = Cantidades + v.Cantidad;
									Precios = Precios + parseFloat(v.Precio);
								});

								$scope.ordenes[m].DetalleOrden.push({
							    	NombreProducto : "Total",
							      	Cantidad:Cantidades,
							      	Precio: Precios
							    }); 
							}*/
							$scope.$apply();
					//}else{
					//	$state.go("ppal");
					//	ServicioPedido.CancelarPedido();
					//}
				},
				  error: function(error) {
				  	alert("Error: "+error.message);
				  }
				});

				

				if (cont == 2){

					var contCantidad = 0;
					
					new CB.CloudQuery('Pedidos')
					//.equalTo("idPedido", 525)
					//.equalTo("IdUsuario", 2323)
					.find({
					 	success: function(data) {

					 		for (var i=0; i < data.length; i++) {
					 			contCantidad=contCantidad+data[i].get("Cantidad");
					 		}
					 		
					 		console.log("Cantidad Productos: "+contCantidad);

					 		var cantOrdenesProducto = 0;

							for (var i=0; i < $scope.ordenes.length; i++) {
								
								for (var u=0; u < $scope.ordenes[i].DetalleOrden.length; u++) {
									cantOrdenesProducto = cantOrdenesProducto + $scope.ordenes[i].DetalleOrden[u].Cantidad;
								}
								
							}

							console.log(cantOrdenesProducto + "-" + contCantidad);
							if (cantOrdenesProducto < contCantidad) {
								$scope.mensaje = true;
								$scope.texto = "No se ha resuelto completamente su pedido deslice hacia abajo para buscar de nuevo!";
								$scope.$apply();
							}
							

					 	},
					 	error: function(error){
					 		console.log("Error: "+error.message);
					 	}
				 	});
					
					$scope.buscarpedido = false;	
				}         
		         cont++;
		   // }, 10000, 3);
			
			
			//Registro del pedido elaborado por el usuario
			/*$scope.init = function(){

				var Pedidos = Parse.Object.extend("Pedidos");
				var IdPedido = Math.floor(Math.random()*1000);
				var objPedido = ServicioPedido.ConsultarPedido();
				var usuarioenlinea = 2323;
				console.log("logn objPedido"+objPedido.length);


		    	objPedido.forEach(function(v,k){

		        	var pedido = new Pedidos();
		        	pedido.set("IdPedido", IdPedido);
		        	pedido.set("IdUsuario", usuarioenlinea);
		        	pedido.set("id", v.id);
		        	pedido.set("Cantidad", v.cantidad);
		        	pedido.save(null, {
					  success: function(data) {
					  },
					  error: function(data, error) {
					  	alert("Error al enviar su orden: "+data+". Esto fue causado por: "+error.toString());
					  }
					}); 
				}); 
		    }*/	
	}

	init();
  
	
  	
	$scope.toggleGroup = function(group) {
		if ($scope.isGroupShown(group)) {
		  $scope.shownGroup = null;
		} else {
		  $scope.shownGroup = group;
		}
	};
	$scope.isGroupShown = function(group) {
		return $scope.shownGroup === group;
	};






	////////////////////////////////////////////////////////////////////////////////////////////
	//******************************************************************************************
	//  CREAR ORDEN
	//******************************************************************************************
	////////////////////////////////////////////////////////////////////////////////////////////
	var ArrayOrdenConfirmada = [];

	var pos = 0;
	var bandera = false;
	var OrdenBandera = "";

	$scope.CrearOrden = function(Orden, Producto){
		console.clear();

		if (bandera == false) {
			
			OrdenBandera = Orden.IdOrden;

			//inserto la orden con el producto
			ArrayOrdenConfirmada.push({
				IdOrden:Orden.IdOrden,
				Productos:[{
					id:Producto.id,
					NombreProducto : Producto.NombreProducto,
					Cantidad:parseInt(Producto.Cantidad),
					Precio: Producto.Precio,
					idPedido:Producto.idPedido,
					Seleccionado:Producto.Seleccionado
				}]
			});
			bandera = true;
		}else{
			
			console.log(OrdenBandera)

			//busco si existe la orden
			if(Orden.IdOrden == OrdenBandera){

				//busco el producto
				var aux1 = false;
				var pos1 = 0;
				ArrayOrdenConfirmada[pos].Productos.forEach(function(elemento,  k){ 
					
					if (elemento.id == Producto.id) {
						aux1 = true;
						pos1 = k;
					};
				}); 						

				if (aux1 == true) {

					//elimino el producto
					ArrayOrdenConfirmada[pos].Productos.splice(pos1, 1);	

					if (ArrayOrdenConfirmada[pos].Productos.length == 0) {
						ArrayOrdenConfirmada.splice(pos, 1);
						bandera = false;
					}	

				}else{				

					//inserto el producto
					ArrayOrdenConfirmada[pos].Productos.push({
						id:Producto.id,
					  	NombreProducto : Producto.NombreProducto,
					    Cantidad:parseInt(Producto.Cantidad),
					    Precio: Producto.Precio,
						idPedido:Producto.idPedido,
						Seleccionado:Producto.Seleccionado
					});
				};				

				aux1 = false;
				pos1 = 0;		

			}else{		

				$ionicPopup.alert({
				     title: 'Error: Ordenes Seleccionadas Al Mismo Tiempo',
				     cssClass: 'text-center',
				     template: 'No se puede aprobar dos ordenes al mismo tiempo, por favor gestione una orden a la vez.',
				     okText: 'Salir',
				     okType: 'button-assertive'
				}).then(function(res) {
				     if(res) {
				     	Producto.checked = false;
				     }
				});
			};
		};
		pos = 0;
		
		/*ArrayOrdenConfirmada.forEach(function(x,k){

			ArrayOrdenConfirmada[k].Productos.forEach(function(xx,kx){
				console.log("id: "+xx.id+" NombreProducto: "+xx.NombreProducto)
			});
			console.log("Total: "+ArrayOrdenConfirmada[k].Productos.length)
		}); */

		console.clear();
	    console.log("ArrayOrdenConfirmada:");
		ArrayOrdenConfirmada.forEach(function(x,k){

			ArrayOrdenConfirmada[k].Productos.forEach(function(xx,kx){
	      		console.log("{\n id:"+xx.id+",\n NombreProducto: "+xx.NombreProducto+",\n Cantidad: "+xx.Cantidad+",\n Seleccionado: "+xx.Seleccionado+"\n Precio: "+xx.Precio+" \n idPedido: "+xx.idPedido+"\n }")
			});		
	    	console.log("ArrayOrdenConfirmada Longitud: "+ArrayOrdenConfirmada[k].Productos.length);
	    }); 
	}




	////////////////////////////////////////////////////////////////////////////////////////////
	//******************************************************************************************
	//  CONFIRMARCIÓN ORDEN
	//******************************************************************************************
	////////////////////////////////////////////////////////////////////////////////////////////
	
	$scope.confirmarorden = function(){

		if(ArrayOrdenConfirmada.length == 0) {

			$ionicPopup.alert({
			    title: 'Seleccionar Producto',
			    cssClass: 'text-center',
			    template: 'Por favor seleccione un producto para luego generar su orden.',
			    okText: 'Cerrar',
			   	okType: 'button-assertive',
			});

	    }else{

			$ionicPopup.confirm({
		     title: 'Confirmación De La Orden',
		     cssClass: 'text-center',
		     template: '¿Estas seguro de confirmar esta orden?',
		     okText: 'Si',
		     okType: 'button-balanced',
		     cancelText: 'No',
		     cancelType: 'button-light'
		   }).then(function(res) {
				if(res) {				
			
					//limpiamos 
					bandera = false;
					OrdenBandera = "";

					var orden = new CB.CloudQuery('Ordenes'); 
					orden.equalTo("id",ArrayOrdenConfirmada[0].IdOrden);
					orden.find({
						success: function(data){
						
                    ////////////////////////////////////////////////////////////////////////////////////////////
                    //******************************************************************************************
                    //SE ARREGLA LA LISTA DE PRODUCTOS CON BASE A LOS SELECCIONADOS
                    //******************************************************************************************
                    ////////////////////////////////////////////////////////////////////////////////////////////                  
					
					if (ArrayOrdenConfirmada[0].Productos.length < data[0].get("Productos").length) {

						data[0].get("Productos").forEach(function(x,y){
							ArrayOrdenConfirmada[0].Productos.forEach(function(xx,yy){
								
								//console.log("xx.id: "+xx.id+" x.id: "+x.id)
								if (xx.id != x.id 
									&& ArrayOrdenConfirmada[0].Productos.length < data[0].get("Productos").length){

									ArrayOrdenConfirmada[0].Productos.push({
										id:x.id,
									  	NombreProducto : x.NombreProducto,
									    Cantidad:parseInt(x.Cantidad),
									    Precio: x.Precio,
										idPedido:x.idPedido,
										Seleccionado:x.Seleccionado
									});
								};							

							});
						});
					};


                    ////////////////////////////////////////////////////////////////////////////////////////////
                    //******************************************************************************************
                    // ACTUALIZAMOS Y DESCONTAMOS LA CANTIDAD DE PRODUCTOS DEL PEDIDO ORIGINAL SEGUN LA ORDEN
                    //******************************************************************************************
                    ////////////////////////////////////////////////////////////////////////////////////////////                  
					
					new CB.CloudQuery('PedidosEmpresa') 
		            .equalTo("IdPedido", new CB.CloudObject("Pedidos",ArrayOrdenConfirmada[0].Productos[0].idPedido)) 
		            .find().then( function(datico){

		              if(datico){

		                  //cuando son iguales y es primera vez mete actualizado
		                  //cuando son iguales y es mas de una vez, solo actualizo
		                  //cuando son desiguales y es primera vez meto orginal
		                  //cuando son desiguales y es mas de una vez no meto.
		                var objPedidoProductos = [];

		                //Recorrido de la Orden
		                var aux = false;
		                ArrayOrdenConfirmada[0].Productos.forEach(function(v,k){  

		                  var obj =  JSON.parse(datico[0].get("Productos"));

		                  //Descargar el objeto Productos Pedido
		                  obj.forEach(function(val,key){
		                    
		                    var can = 0 ;
		                    if (val.id == v.id && v.Seleccionado == true) {
		                      
		                      	if (aux == false) {

		                          objPedidoProductos.push({
		                             Cantidad:val.Cantidad - v.Cantidad,
		                             IdCategoria:val.IdCategoria,
		                             NombreProducto:val.NombreProducto,
		                             Popularidad:val.Popularidad,
		                             imagen:val.imagen,
		                             id :val.id,
		                             Precio:val.Precio
		                          }); 

		                        }else{

		                          //buscarlos y modificarlo

		                          objPedidoProductos.forEach(function(va,k){
		                            if (va.id == v.id) {
		                              va.Cantidad  = val.Cantidad - v.Cantidad;
		                            };
		                          });
		                        }

		                      }else{
		                            
		                            if (aux == false) {

		                              objPedidoProductos.push({
		                                 Cantidad:val.Cantidad,
		                                 IdCategoria:val.IdCategoria,
		                                 NombreProducto:val.NombreProducto,
		                                 Popularidad:val.Popularidad,
		                                 imagen:val.imagen,
		                                 id :val.id,
		                                 Precio:val.Precio
		                              }); 
		                            }
		                          };
		                  });
		                  
		                  aux = true;
		                });

						var cont = 0;
						objPedidoProductos.forEach(function(va,ke){
						cont = cont + va.Cantidad;
						});

						if(cont == 0 ) {
						datico[0].set("Estado",2);
						}else{
						datico[0].set("Estado",3);
						};   
						
						datico[0].set("Productos",objPedidoProductos); 
						datico[0].save({
							success: function(data){
								console.log("data: "+data);
							}, error: function(error){
								console.log("error: "+error);
							}
						});

						/*
						datico[0].set("Productos",[]); 
						var objpedidosempresa = new CB.CloudObject('PedidosEmpresa'); 
						objpedidosempresa.id = datico[0].id;
						objpedidosempresa.idPedido = new CB.CloudObject("Pedidos",ArrayOrdenConfirmada[0].Productos[0].idPedido);
						objpedidosempresa.set("Productos", objPedidoProductos);
						

						objpedidosempresa.save({
							success: function(data){
								console.log("data: "+data);
							}, error: function(error){
								console.log("error: "+error);
							}
		              	});*/


		              }              
		            });

					////////////////////////////////////////////////////////////////////////////////////////////
                    //******************************************************************************************
                    // SELECCIONAMOS Y ASIGNAMOS EL DISTRIBUIDOR 
                    //******************************************************************************************
                    ////////////////////////////////////////////////////////////////////////////////////////////                  
        
                    ////////////////////////////////////////////////////////////////////////////////////////////
                    //******************************************************************************************
                    //SE ACTUALIZAN LOS PRODUCTOS DE LA ORDEN
                    //******************************************************************************************
                    ////////////////////////////////////////////////////////////////////////////////////////////                  
                     //	var or = new CB.CloudObject('Ordenes'); 
					//	or.id = new CB.CloudObject('Ordenes', ArrayOrdenConfirmada[0].IdOrden); 
					//	or.set("IdEmpresa", new CB.CloudObject('User', data[0].get("IdEmpresa").id));
						data[0].set("Productos", ArrayOrdenConfirmada[0].Productos);
						data[0].set("Estado", 6);
						data[0].save({
							success: function() {

								$ionicPopup.alert({
								     title: 'Orden Aprobada Con Exito',
								     cssClass: 'text-center',
								     template: 'Se ha creado una nueva orden de forma exitosa. Ahora puedes verla en el menú Mis Ordenes.',
								     okText: 'Cerrar',
								     okType: 'button-balanced'
								}).then(function(res) {

									ArrayOrdenConfirmada = [];
									init();	
								});
							},error: function(error){

								console.log("error: "+error)
									$ionicPopup.alert({
								     title: 'Error al generar la orden',
								     cssClass: 'text-center',
								     template: 'Hubo un error al generar su orden. Por favor comuniquese a la linea de atención al cliente. <br><br><b>Error:</b><br>'+error,
								     okText: 'Cerrar',
								     okType: 'button-assertive'
								});
							}
						});

						
					    console.log("ArrayOrdenConfirmada:");
						ArrayOrdenConfirmada.forEach(function(x,k){

							ArrayOrdenConfirmada[k].Productos.forEach(function(xx,kx){
					      		console.log("{\n id:"+xx.id+",\n NombreProducto: "+xx.NombreProducto+",\n Cantidad: "+xx.Cantidad+",\n Seleccionado: "+xx.Seleccionado+"\n Precio: "+xx.Precio+" \n idPedido: "+xx.idPedido+"\n }")
							});		
					    	console.log("ArrayOrdenConfirmada Longitud: "+ArrayOrdenConfirmada[k].Productos.length);
					    });

					},error: function(error){
						console.log("error al consultar las ordenes: "+error);
					}

					});

				}

			});
	    };
	}


	$scope.cancelarorden = function(){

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
	     	ServicioPedido.InsertarPedido();
	     	$state.go("buscarpedido");
	     }
	   });

	}






});



























////////////////////////////////////////////////////////////////////////////////////////////
//******************************************************************************************
//
// CONTROLADOR LADO IZQUIERDO
//
//******************************************************************************************
////////////////////////////////////////////////////////////////////////////////////////////
app.controller("lizq", function($scope){});


////////////////////////////////////////////////////////////////////////////////////////////
//******************************************************************************************
//
// CONTROLADOR LADO DERECHO
//
//******************************************************************************************
////////////////////////////////////////////////////////////////////////////////////////////
app.controller("right", function($scope, $ionicPopup, $rootScope, $ionicSideMenuDelegate){

	CB.CloudApp.init("ghqownkwocqa","13e44b87-4845-4f42-a9c9-bcc3435cde98"); 

	$scope.init = function(){

		new CB.CloudQuery('Productos')  
		.distinct("IdCategoria", { 
			success: function(data1){ 

				var obj = [];
				data1.forEach(function(v,k){
					obj.push(v.get("IdCategoria").id);
				});  
		   
				new CB.CloudQuery('Catagorias') 
				.find({
					success: function(data2){ 

						var ListaCategoria = [];
						for (var i = 0; i < obj.length; i++) { 
							data2.forEach(function(v,k){

								if (obj[i] == v.id) {

									ListaCategoria.push({
										Id:v.id,
										Nombre:v.get('Nombre') 
									});
								}  
							});
						}; 
						
						$scope.$apply(function(){
							$scope.Categorias = ListaCategoria; 
						});

					}, error: function(error){

						$ionicPopup.alert({
							title: 'Error al consultar las categorías',
							cssClass: 'text-center',
							template: 'Se ha producido un error al cargar las categorías. <br>Error: '+error,
							okText: 'Cerrar',
							okType: 'button-assertive',
						});
					}
				}); 

			}, error: function(error){

				$ionicPopup.alert({
					title: 'Error cargando consultando los productos x categoria',
					cssClass: 'text-center',
					template: 'Se ha presentado un error consultando los productos x categoria <br>Error: '+error,
					okText: 'Cerrar',
					okType: 'button-assertive',
				});
			}
		});
	}

	





		 
	 

	$scope.BuscarCategoria = function(Id){

		CB.CloudApp.init("ghqownkwocqa","13e44b87-4845-4f42-a9c9-bcc3435cde98");
		if (Id == null) {

			new CB.CloudQuery('Productos')
			.find({
				success: function(data){
	 
					$rootScope.Productos = [];
		 			data.forEach(function(v,k){ 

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

		    		$ionicSideMenuDelegate.toggleRight(false);
		 
				}, error: function(error){

					$ionicPopup.alert({
				     title: 'Error cargando los productos según la categoría',
				     cssClass: 'text-center',
				     template: 'Se ha producido un error consultando los productos según la categoría. <br>Error: '+error,
				     okText: 'Cerrar',
				     okType: 'button-assertive'
				   });
				}
			});

		}else{
			
			new CB.CloudQuery('Productos')
			.equalTo("IdCategoria",new CB.CloudObject("Catagorias",Id))
			.find({
				success: function(data){
	 
					$rootScope.Productos = [];
		 			data.forEach(function(v,k){ 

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

		    		$ionicSideMenuDelegate.toggleRight(false);
		 
				}, error: function(error){

					$ionicPopup.alert({
				     title: 'Error cargando los productos según la categoría',
				     cssClass: 'text-center',
				     template: 'Se ha producido un error consultando los productos según la categoría. <br>Error: '+error,
				     okText: 'Cerrar',
				     okType: 'button-assertive'
				   });
				}
			});
		}
	}
























});
	

app.controller("misordenes", function(
  $scope,
  $rootScope,
  ServicioPedido,
  $cordovaBarcodeScanner,
  $cordovaVibration,
  $ionicPopup
){

	 ServicioPedido.ConsultarOrdenesXEmpresa();

    ////////////////////////////////////////////////////////////////////////////////////////////
    //******************************************************************************************
    //
    // ACTUALIZAR MIS ORDNES
    //
    //******************************************************************************************
    ////////////////////////////////////////////////////////////////////////////////////////////
    $scope.ActualizarMisOrdenes = function(){
      ServicioPedido.ConsultarOrdenesXEmpresa();
    }


  ////////////////////////////////////////////////////////////////////////////////////////////
  //******************************************************************************************
  //
  //  ESCANEAR CODIGO QR
  //
  //******************************************************************************************
  ////////////////////////////////////////////////////////////////////////////////////////////
  $scope.EscanearCodigoQR = function(){
    
      
    
      $cordovaBarcodeScanner.scan().then(function(data){
        
        if(data != null){

          $cordovaVibration.vibrate(600);

          var codigos = data.text.split("-");

          var IdOrden = codigos[0];
          var CodigoDistribuidor = codigos[2];
          var IdEmpresa = codigos[1];

          //los datos codigodistribuidor y idempresa estan 
          //sin utilizar para futuras validaciones
    
    //OJOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO      
    new new CB.CloudQuery('Ordenes')
    .equalTo("id", IdOrden)
    .find().then( 
      function(data){

        data[0].set("Estado", 9);
        data[0].save(null, {
              success: function() {

                  $ionicPopup.alert({
                       title: 'Orden Validada Con Exito',
                       cssClass: 'text-center',
                       template: 'La orden ha sido despahada con exito.',
                       okText: 'Cerrar',
                       okType: 'button-balanced'
                  }).then(function(res) {

                    ServicioPedido.ConsultarOrdenesXEmpresa();
                    $scope.Ordenes = {
                      Botonescanearcodigo: false
                    };

                  }); 

              },error: function(obj, error){

                console.log("error: "+error.message)
                  $ionicPopup.alert({
                     title: 'Orden con error!',
                     cssClass: 'text-center',
                     template: 'Se ha presentado un error o la orden no es la correcta, por favor comuniquese con servicio al cliente. MENSAJE DE ERROR:'+error.message,
                     okText: 'Cerrar',
                     okType: 'button-assertive'
                });  
              }
          }); 
    //OJOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO


          







 

        		}); 
			}

          

        },function(data,error){
          alert("Error al escanear código QR >_ "+error.message);
        });
    
  

  };  











    ////////////////////////////////////////////////////////////////////////////////////////////
    //******************************************************************************************
    //
    // ACULTAR EL ITEM ANIDADO
    //
    //******************************************************************************************
    ////////////////////////////////////////////////////////////////////////////////////////////
    $scope.toggleGroup = function(group) {
      $scope.shownGroupProducto = null;
      
      if ($scope.isGroupShown(group)) {
        $scope.shownGroup = null;
      } else {
        $scope.shownGroup = group;
      }
    };

    ////////////////////////////////////////////////////////////////////////////////////////////
    //******************************************************************************************
    //
    // MOSTRAR EL ITEM ANIDADO
    //
    //******************************************************************************************
    ////////////////////////////////////////////////////////////////////////////////////////////
    $scope.isGroupShown = function(group) {
      return $scope.shownGroup === group;
    };

 });





//Condicion para los productos aprovados y rechazados
app.filter('EstadoProductos', function () {
   return function(input, trueValue, falseValue) {
        return input ? trueValue : falseValue;
   };
});

////////////////////////////////////////////////////////////////////////////////////////////
  //******************************************************************************************
  //
  // CAMBIA LOS NOMBRES DE LOS ESTADOS DE LOS PEDIDOS
  //
  //******************************************************************************************
  ////////////////////////////////////////////////////////////////////////////////////////////
  function CambioEstado(estado){
    //1,2,3,4 estados pedido -  5,6,7,8 estados ordenes
    switch(estado) {
    case 1:
        return "Abierto"
        break;

    case 2:
        return "Completo"
        break;

    case 3:
        return "Incompleto"
        break;
     
    case 4:
        return "Cerrado"
        break;
    
    case 5:
        return "Abierto"
        break;
     
    case 6:
        return "Aprobado"
        break;
    case 7:
        return "Tomado"
        break;        
     
    case 8:
        return "Cancelado"
        break;

    case 9:
        return "Despachado"
        break;

    case 10:
        return "Entregado"
        break;

    case 11:
        return "No Entregado"
        break;
     
    case 12:
        return "Cerrado"
        break;
    }
  }







