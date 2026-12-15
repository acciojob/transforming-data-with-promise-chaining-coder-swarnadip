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
		op.innerText=`Result: ${res}`;
		let f= res*2;
		return new Promise(function (resolve, rejected) {
			setTimeout(function(){
				resolve(f);
			},2000)
		}).then (function(res){
			op.innerText=`Result: ${res}`;
			let f=res-3;

			return new Promise(function (resolve, rejected) {
			setTimeout(function(){
				resolve(f);
			},1000)
		}).then (function(res){
				
				op.innerText=`Result: ${res}`;
				let f= res/2;
				return new Promise(function (resolve, rejected) {
			setTimeout(function(){
				resolve(f);
			},1000)
		}).then(function(res){
					op.innerText=`Result: ${res}`;
					let f=res+10;
					return new Promise(function (resolve, rejected) {
			setTimeout(function(){
				resolve(f);
			},1000)
		}).then (function(res){
						op.innerText=`Final Result: ${res}`;
		})
		})
				
		})
			
		})
	})

	


});