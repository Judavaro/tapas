function cRequest($scope, $ionicSideMenuDelegate, $ionicPopup, sRequests, $http, $state, $timeout){
	var me = this;

	me.detailRequestById = function(id){ 
		$state.go("detailRequestById",{idRequest:id});
	}

	me.toggleGroup = function(group) {
		$scope.shownGroupProducto = null;

		if (me.isGroupShown(group)) {
			me.shownGroup = null;
		}else{
			me.shownGroup = group;
		}    
  	};

    me.isGroupShown = function(group) {
        return me.shownGroup === group;
    };

	me.refreshDetailRequestById = function(){
		$http.get('#/requests').success(function(){ 
	     	me.init();
	    }).finally(function(){  
	      $scope.$broadcast('scroll.refreshComplete');
	    });
	};

	me.init = function(){ 
 		
		sRequests.searchRequests().then(function(data){ 
			
			me.requests = data;
		/*	me.requests =  [{
              id:"id",
              state:"state",
              createdAt: "date"
            },{
              id:"id_1",
              state:"state_1",
              createdAt: "date_1"
            } ];*/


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

cRequest.$inject = ['$scope','$ionicSideMenuDelegate', '$ionicPopup',"sRequests", "$http", "$state", "$timeout"];
angular.module("persons.cRequest", ["ionic","persons.sRequests"]).controller("cRequest",cRequest);
