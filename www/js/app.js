angular.module("persons", ["ionic", "persons.cProfile","persons.cDetailOrderById","persons.cOrders","persons.cRequest","persons.cProductListRequest","persons.cDetailRequest","persons.cDetailRequestById"])
.run(function(){ 

}).config(function($stateProvider, $urlRouterProvider) {
  	$urlRouterProvider.otherwise('/')


	$stateProvider.state('profile', {
	  	url: '/profile',
	  	templateUrl: 'views/profile.html',
	  	cache:false
	})

	$stateProvider.state('productsListRequest', {
	  	url: '/',
	  	templateUrl: 'views/productsListRequest.html',
	  	controlller:'cProductListRequest',
	  	controllerAs: 'me',
	  	cache:false
	})

	$stateProvider.state('detailRequestById', {
	  url: '/detailRequestById?idRequest',
	  templateUrl: 'views/detailRequestById.html',
	  controlller:'cDetailRequestById',
	  cache:false
	})


	$stateProvider.state('detailRequest', {
	  url: '/detailRequest',
	  templateUrl: 'views/detailRequest.html',
	  controlller:'cDetailRequest',
	  cache:false,
	  params: {request:null}
	})

	$stateProvider.state('informationProductById', {
	  url: '/informationProductById',
	  templateUrl: 'views/informationProductById.html',
	  cache:false
	})

	$stateProvider.state('buscarpedido', {
	  url: '/buscarpedido',
	  templateUrl: 'views/buscarpedido.html',
	  controlller:'buscarpedido',
	  cache:false
	})



	$stateProvider.state('orders', {
		url: '/orders',
		templateUrl: 'views/orders.html', 
	 	cache:false
	})

	$stateProvider.state('detailOrder', {
		url: '/detailOrder?idOrder?idRequest',
		templateUrl: 'views/detailOrderById.html', 
	 	cache:false
	})

  	$stateProvider.state('requests', {
	  url: '/requests',
	  templateUrl: 'views/requests.html',
	  controlller:'requests',
	  cache:false
	})


});
