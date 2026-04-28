$scope.ConfirmacionOrden = function(Orden, Producto){
		console.clear();

		if (bandera == false) {
			
			OrdenBandera = Orden.IdOrden;

			//inserto la orden con el producto
			ArrayOrdenConfirmada.push({
				IdOrden:Orden.IdOrden,
				Productos:[{
					IdProducto:Producto.IdProducto,
					NombreProducto : Producto.NombreProducto,
					Cantidad:parseInt(Producto.Cantidad),
					Precio: Producto.Precio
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
					
					if (elemento.IdProducto == Producto.IdProducto) {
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
						IdProducto:Producto.IdProducto,
					  	NombreProducto : Producto.NombreProducto,
					    Cantidad:parseInt(Producto.Cantidad),
					    Precio: Producto.Precio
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
				console.log("IdProducto: "+xx.IdProducto+" NombreProducto: "+xx.NombreProducto)
			});
			console.log("Total: "+ArrayOrdenConfirmada[k].Productos.length)
		}); */

		console.clear();
	    console.log("ArrayOrdenConfirmada:");
		ArrayOrdenConfirmada.forEach(function(x,k){

			ArrayOrdenConfirmada[k].Productos.forEach(function(xx,kx){
	      		console.log("{\n objectId:"+xx.IdProducto+",\n NombreProducto: "+xx.NombreProducto+",\n Cantidad: "+xx.Cantidad+",\n seleccionado: "+xx.seleccionado+"\n Precio: "+xx.Precio+" \n}")
			});		
	    	console.log("ArrayOrdenConfirmada Longitud: "+ArrayOrdenConfirmada[k].Productos.length);
	    }); 
	}