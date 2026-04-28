//Funciones globales

//ciclos asincronos
Array.prototype.asyncForEach = function (each, done) {

    var i = -1, a = this;

    function iter() {

      if (++i === a.length) { done && done(); return; }

      each.call(a, a[i], iter);

    }

    iter();

 };