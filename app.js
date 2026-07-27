// Create AngularJS Module
var app = angular.module("myApp", []);

// Create Controller
app.controller("myController", function ($scope) {

    $scope.message = "Welcome to AngularJS";

    $scope.name = "";

    $scope.showMessage = function () {
        alert("Hello " + $scope.name);
    };

});