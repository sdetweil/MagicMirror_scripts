const path = require('path');
const Module = require('module');
const fs=require('fs')
// config.js can contain ${VARIABLES} since 2.35.0. Their values don't matter here, so use 0
const file = path.resolve(__dirname, '../config/config.js');
const source = fs.readFileSync(file, 'utf8').replace(/\$\{[A-Za-z_]\w*\}/g, '0');
const loaded = new Module(file);
loaded.filename = file;
loaded.paths = Module._nodeModulePaths(path.dirname(file));
loaded._compile(source, file);
const config = loaded.exports;

var hash = {}
for(let m of config.modules){
	if(!(m.disabled || false)){
	 try {	
		 let f=fs.statSync(m.module); 
		 if(f.isDirectory()){ 
			 f1=fs.statSync(m.module+'/package.json');
			 if (f1.isFile()){
			 	if(hash[m.module]==undefined){
			 		hash[m.module]=true;
					console.log(m.module);
				}
			 }
		 }
	 }
	 catch (ex) { }
  } 
}