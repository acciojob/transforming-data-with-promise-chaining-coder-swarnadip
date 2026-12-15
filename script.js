//your JS code here. If required.
let ip = document.getElementById("ip");
let btn = document.getElementById("btn");
let op = document.getElementById("output");

btn.addEventListener("click", function() {

	 let promise = new Promise(function(resolve, reject) {

    setTimeout(function() {

        resolve(ip.value);

    }, 2000);

});

	promise.then(function(res){
		op.innerText=res;
	})

	


});