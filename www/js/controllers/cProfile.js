function cProfile($scope, $ionicSideMenuDelegate){
	var me = this; 

	me.init = function(){ 
  
	};

	me.toggleLeft = function() { 
		$ionicSideMenuDelegate.toggleLeft(); 
	};
   
};

cProfile.$inject = ['$scope',"$ionicSideMenuDelegate"];
angular.module("persons.cProfile", ["ionic"]).controller("cProfile",cProfile);